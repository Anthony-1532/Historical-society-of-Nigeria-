import { NextResponse } from "next/server";
import { and, desc, eq, gte, inArray, isNull, lte, or } from "drizzle-orm";
import { db } from "@/db";
import { membershipCategories, membershipFeeVersions } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function GET() {
  const categories = await db.select({ id: membershipCategories.id, name: membershipCategories.name, description: membershipCategories.description })
    .from(membershipCategories).where(eq(membershipCategories.isActive, true));
  if (!categories.length) return NextResponse.json({ categories: [] });
  const now = new Date();
  const fees = await db.select().from(membershipFeeVersions)
    .where(and(inArray(membershipFeeVersions.categoryId, categories.map((item) => item.id)), lte(membershipFeeVersions.effectiveFrom, now), or(isNull(membershipFeeVersions.effectiveTo), gte(membershipFeeVersions.effectiveTo, now))))
    .orderBy(desc(membershipFeeVersions.effectiveFrom));
  return NextResponse.json({ categories: categories.map((category) => ({
    ...category,
    currentFeeKobo: fees.find((fee) => fee.categoryId === category.id)?.amountKobo ?? null,
  })) });
}
