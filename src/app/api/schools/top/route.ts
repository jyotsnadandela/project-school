import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limitParam = searchParams.get("limit");
    const limit = Math.min(
      Math.max(Number.parseInt(limitParam ?? "10", 10) || 10, 1),
      50,
    );

    const schools = await prisma.school.findMany({
      where: {
        city: { contains: "Hyderabad", mode: "insensitive" },
        hasPlayground: true,
      },
      orderBy: [
        { minAnnualFee: "asc" },
        { playgroundRating: "desc" },
      ],
      take: limit,
    });

    return NextResponse.json({ schools });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
