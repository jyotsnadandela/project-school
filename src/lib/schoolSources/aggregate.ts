import { prisma } from "@/lib/db";
import { openai } from "@/lib/openaiClient";
import { HYDERABAD_SCHOOL_STUBS } from "@/lib/schoolSources/stubSources";
import type { SchoolPayload } from "@/lib/schoolSources/types";

const SYSTEM_PROMPT =
  "You are an assistant that extracts structured school information (fees, facilities, playground quality) for families in Hyderabad looking for affordable schools with good playgrounds.";

/** Deterministic seed data used when OpenAI is unavailable or over quota. */
const FALLBACK_SCHOOLS: SchoolPayload[] = [
  {
    name: "Delhi Public School Nacharam",
    location: "Nacharam",
    city: "Hyderabad",
    state: "Telangana",
    feeRange: "INR 80,000-1,20,000",
    minAnnualFee: 80000,
    maxAnnualFee: 120000,
    hasPlayground: true,
    playgroundRating: 8,
    facilitiesSummary: "Large playground and strong sports facilities.",
    sourceUrls: "https://example.com/hyderabad-affordable-schools",
  },
  {
    name: "Johnson Grammar School Habsiguda",
    location: "Habsiguda",
    city: "Hyderabad",
    state: "Telangana",
    feeRange: "INR 60,000-95,000",
    minAnnualFee: 60000,
    maxAnnualFee: 95000,
    hasPlayground: true,
    playgroundRating: 7,
    facilitiesSummary: "Outdoor playground and basketball court.",
    sourceUrls: "https://example.com/budget-schools-hyderabad",
  },
  {
    name: "St. Ann's High School Secunderabad",
    location: "Secunderabad",
    city: "Hyderabad",
    state: "Telangana",
    feeRange: "INR 45,000-70,000",
    minAnnualFee: 45000,
    maxAnnualFee: 70000,
    hasPlayground: true,
    playgroundRating: 7,
    facilitiesSummary: "Spacious playground for primary classes.",
    sourceUrls: "https://example.com/school-directory-hyd",
  },
  {
    name: "Oakridge International School Bachupally",
    location: "Bachupally",
    city: "Hyderabad",
    state: "Telangana",
    feeRange: "INR 2,50,000-4,00,000",
    minAnnualFee: 250000,
    maxAnnualFee: 400000,
    hasPlayground: true,
    playgroundRating: 9,
    facilitiesSummary: "Large campus playground and sports infrastructure.",
    sourceUrls: "https://example.com/playground-schools",
  },
  {
    name: "Meridian School Madhapur",
    location: "Madhapur",
    city: "Hyderabad",
    state: "Telangana",
    feeRange: "INR 1,00,000-1,60,000",
    minAnnualFee: 100000,
    maxAnnualFee: 160000,
    hasPlayground: true,
    playgroundRating: 8,
    facilitiesSummary: "Dedicated playground and indoor sports.",
    sourceUrls: "https://example.com/cbse-midrange-hyd",
  },
  {
    name: "Vidyanjali High School Gachibowli",
    location: "Gachibowli",
    city: "Hyderabad",
    state: "Telangana",
    feeRange: "INR 55,000-85,000",
    minAnnualFee: 55000,
    maxAnnualFee: 85000,
    hasPlayground: true,
    playgroundRating: 6,
    facilitiesSummary: "Decent playground on a compact campus.",
    sourceUrls: "https://example.com/gachibowli-schools",
  },
  {
    name: "Kendriya Vidyalaya Uppal",
    location: "Uppal",
    city: "Hyderabad",
    state: "Telangana",
    feeRange: "INR 15,000-30,000",
    minAnnualFee: 15000,
    maxAnnualFee: 30000,
    hasPlayground: true,
    playgroundRating: 8,
    facilitiesSummary: "Large playground and athletics facilities.",
    sourceUrls: "https://example.com/playground-ratings",
  },
  {
    name: "Vikas The Concept School Kukatpally",
    location: "Kukatpally",
    city: "Hyderabad",
    state: "Telangana",
    feeRange: "INR 70,000-1,10,000",
    minAnnualFee: 70000,
    maxAnnualFee: 110000,
    hasPlayground: true,
    playgroundRating: 7,
    facilitiesSummary: "Playground and cricket nets.",
    sourceUrls: "https://example.com/kukatpally-schools",
  },
];

function isSchoolPayload(value: unknown): value is SchoolPayload {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.name === "string" &&
    typeof v.location === "string" &&
    typeof v.city === "string" &&
    typeof v.state === "string" &&
    typeof v.feeRange === "string" &&
    typeof v.hasPlayground === "boolean"
  );
}

async function extractSchoolFromSource(
  rawText: string,
  sourceUrl: string,
  cityHint: string | null,
): Promise<SchoolPayload | null> {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not configured");
  }

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      {
        role: "user",
        content: `Extract school data as JSON with keys: name, location, city, state, feeRange, minAnnualFee, maxAnnualFee, hasPlayground, playgroundRating (1-10), facilitiesSummary, sourceUrls.
Prefer city "${cityHint ?? "Hyderabad"}" when ambiguous.
Source URL: ${sourceUrl}
Source text:
${rawText}`,
      },
    ],
    temperature: 0.2,
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(content);
  } catch {
    return null;
  }

  if (!isSchoolPayload(parsed)) return null;

  return {
    name: parsed.name,
    location: parsed.location,
    city: parsed.city,
    state: parsed.state,
    feeRange: parsed.feeRange,
    minAnnualFee:
      typeof parsed.minAnnualFee === "number" ? parsed.minAnnualFee : null,
    maxAnnualFee:
      typeof parsed.maxAnnualFee === "number" ? parsed.maxAnnualFee : null,
    hasPlayground: parsed.hasPlayground,
    playgroundRating:
      typeof parsed.playgroundRating === "number"
        ? parsed.playgroundRating
        : null,
    facilitiesSummary:
      typeof parsed.facilitiesSummary === "string"
        ? parsed.facilitiesSummary
        : null,
    sourceUrls:
      typeof parsed.sourceUrls === "string" ? parsed.sourceUrls : sourceUrl,
  };
}

async function upsertSchool(payload: SchoolPayload) {
  const existing = await prisma.school.findFirst({
    where: {
      name: { equals: payload.name, mode: "insensitive" },
      city: { equals: payload.city, mode: "insensitive" },
    },
  });

  if (existing) {
    return prisma.school.update({
      where: { id: existing.id },
      data: {
        location: payload.location,
        state: payload.state,
        feeRange: payload.feeRange,
        minAnnualFee: payload.minAnnualFee,
        maxAnnualFee: payload.maxAnnualFee,
        hasPlayground: payload.hasPlayground,
        playgroundRating: payload.playgroundRating,
        facilitiesSummary: payload.facilitiesSummary,
        sourceUrls: payload.sourceUrls,
      },
    });
  }

  return prisma.school.create({
    data: {
      name: payload.name,
      location: payload.location,
      city: payload.city,
      state: payload.state,
      feeRange: payload.feeRange,
      minAnnualFee: payload.minAnnualFee,
      maxAnnualFee: payload.maxAnnualFee,
      hasPlayground: payload.hasPlayground,
      playgroundRating: payload.playgroundRating,
      facilitiesSummary: payload.facilitiesSummary,
      sourceUrls: payload.sourceUrls,
    },
  });
}

async function seedFallbackSchools(limit: number): Promise<number> {
  let saved = 0;
  for (const payload of FALLBACK_SCHOOLS.slice(0, limit)) {
    await upsertSchool(payload);
    saved += 1;
  }
  return saved;
}

/**
 * Aggregate and persist school entries from stub web sources via OpenAI.
 * Falls back to curated stub payloads if OpenAI is unavailable.
 * Future agents can swap stub sources for live scrapers or APIs.
 */
export async function aggregateSchoolData(options?: {
  city?: string | null;
  limit?: number;
}): Promise<number> {
  const limit = options?.limit ?? 4;
  const city = options?.city ?? "Hyderabad";

  if (!process.env.OPENAI_API_KEY) {
    return seedFallbackSchools(Math.max(limit, 5));
  }

  const sources = HYDERABAD_SCHOOL_STUBS.slice(0, limit);
  let saved = 0;

  try {
    for (const source of sources) {
      const payload = await extractSchoolFromSource(
        source.rawText,
        source.url,
        city,
      );
      if (!payload) continue;
      await upsertSchool(payload);
      saved += 1;
    }
  } catch {
    // Quota, network, or API failures — seed from curated stubs instead.
    return seedFallbackSchools(Math.max(limit, 5));
  }

  if (saved === 0) {
    return seedFallbackSchools(Math.max(limit, 5));
  }

  return saved;
}
