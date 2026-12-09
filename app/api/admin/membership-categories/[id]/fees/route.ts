import { NextResponse } from "next/server";
import { and, eq, isNull } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { adminAuditLogs, membershipCategories, membershipFeeVersions } from "@/db/schema";
import { isAdminRequest } from "@/lib/admin-auth";

export async function POST(request: Request, context: { params: { id: string } }) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const categoryId = z.string().uuid().safeParse(context.params.id);
  const body = z.object({ amountKobo: z.number().int().min(0).max(100000000), effectiveFrom: z.string().datetime().optional() }).safeParse(await request.json());
  if (!categoryId.success || !body.success) return NextResponse.json({ error: "Invalid fee details." }, { status: 400 });
  try {
    const result = await db.transaction(async (tx) => {
      const [category] = await tx.select().from(membershipCategories).where(eq(membershipCategories.id, categoryId.data)).limit(1);
      if (!category) throw new Error("Membership category not found.");
      const startsAt = body.data.effectiveFrom ? new Date(body.data.effectiveFrom) : new Date();
      await tx.update(membershipFeeVersions).set({ effectiveTo: startsAt, updatedAt: new Date() })
        .where(and(eq(membershipFeeVersions.categoryId, category.id), isNull(membershipFeeVersions.effectiveTo)));
      const [fee] = await tx.insert(membershipFeeVersions).values({
        categoryId: category.id, amountKobo: body.data.amountKobo, effectiveFrom: startsAt, createdBy: "admin-api-key",
      }).returning();
      await tx.insert(adminAuditLogs).values({ adminId: "admin-api-key", action: "membership_fee_changed", entityType: "membership_category", entityId: category.id, metadata: { amountKobo: body.data.amountKobo } });
      return fee;
    });
    return NextResponse.json({ fee: result }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to update fee." }, { status: 400 });
  }
}
