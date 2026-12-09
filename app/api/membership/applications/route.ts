import { NextResponse } from "next/server";
import { and, desc, eq, gte, isNull, lte, or } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { membershipApplications, membershipCategories, membershipFeeVersions, people } from "@/db/schema";

const inputSchema = z.object({
  categoryId: z.string().uuid(),
  fullName: z.string().trim().min(2).max(160),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(32).optional(),
});

export async function POST(request: Request) {
  try {
    const input = inputSchema.parse(await request.json());
    const now = new Date();
    const [category] = await db.select().from(membershipCategories).where(and(eq(membershipCategories.id, input.categoryId), eq(membershipCategories.isActive, true))).limit(1);
    if (!category) return NextResponse.json({ error: "Membership category is unavailable." }, { status: 404 });
    const [fee] = await db.select().from(membershipFeeVersions)
      .where(and(eq(membershipFeeVersions.categoryId, category.id), lte(membershipFeeVersions.effectiveFrom, now), or(isNull(membershipFeeVersions.effectiveTo), gte(membershipFeeVersions.effectiveTo, now))))
      .orderBy(desc(membershipFeeVersions.effectiveFrom)).limit(1);
    if (!fee || fee.amountKobo < 0) return NextResponse.json({ error: "Membership pricing has not been configured. Please contact the Society." }, { status: 503 });

    const result = await db.transaction(async (tx) => {
      const [person] = await tx.insert(people).values({ fullName: input.fullName, email: input.email.toLowerCase(), phone: input.phone }).returning();
      const [application] = await tx.insert(membershipApplications).values({
        personId: person.id, categoryId: category.id, feeVersionId: fee.id, amountKobo: fee.amountKobo,
        status: "pending",
      }).returning();
      return { applicationId: application.id, amountKobo: fee.amountKobo, status: "pending_admin_review" };
    });
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: "Please check the application details.", details: error.flatten() }, { status: 400 });
    console.error("Membership application error:", error);
    return NextResponse.json({ error: "Unable to submit application." }, { status: 500 });
  }
}
