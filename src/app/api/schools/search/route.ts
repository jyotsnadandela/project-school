import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { aggregateSchoolData } from "@/lib/schoolSources/aggregate";
import type { Prisma } from "@prisma/client";

const searchSchema = z.object({
  minFee: z.number().nullable().optional().default(null),
  maxFee: z.number().nullable().optional().default(null),
  mustHavePlayground: z.boolean().optional().default(true),
  city: z.string().nullable().optional().default(null),
});

const MIN_RESULTS = 5;

function buildWhere(input: {
  minFee: number | null;
  maxFee: number | null;
  mustHavePlayground: boolean;
  city: string | null;
}): Prisma.SchoolWhereInput {
  const where: Prisma.SchoolWhereInput = {};

  if (input.mustHavePlayground) {
    where.hasPlayground = true;
  }

  if (input.city) {
    where.city = { contains: input.city, mode: "insensitive" };
  }

  if (input.minFee != null || input.maxFee != null) {
    where.AND = [];
    if (input.minFee != null) {
      where.AND.push({
        OR: [
          { maxAnnualFee: { gte: input.minFee } },
          { minAnnualFee: { gte: input.minFee } },
          { AND: [{ minAnnualFee: null }, { maxAnnualFee: null }] },
        ],
      });
    }
    if (input.maxFee != null) {
      where.AND.push({
        OR: [
          { minAnnualFee: { lte: input.maxFee } },
          { maxAnnualFee: { lte: input.maxFee } },
          { AND: [{ minAnnualFee: null }, { maxAnnualFee: null }] },
        ],
      });
    }
  }

  return where;
}

async function querySchools(where: Prisma.SchoolWhereInput) {
  return prisma.school.findMany({
    where,
    orderBy: [
      { minAnnualFee: "asc" },
      { playgroundRating: "desc" },
    ],
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = searchSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request body", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const { minFee, maxFee, mustHavePlayground, city } = parsed.data;

    const queryText = [
      city ? `city=${city}` : "city=any",
      minFee != null ? `minFee=${minFee}` : null,
      maxFee != null ? `maxFee=${maxFee}` : null,
      `playground=${mustHavePlayground}`,
    ]
      .filter(Boolean)
      .join(" ");

    await prisma.searchQuery.create({
      data: {
        queryText,
        minFee,
        maxFee,
        mustHavePlayground,
        city,
      },
    });

    const where = buildWhere({ minFee, maxFee, mustHavePlayground, city });
    let schools = await querySchools(where);

    if (schools.length < MIN_RESULTS) {
      await aggregateSchoolData({ city, limit: 5 });
      schools = await querySchools(where);
    }

    return NextResponse.json({
      schools,
      count: schools.length,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
