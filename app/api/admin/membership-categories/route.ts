import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { adminAuditLogs, membershipCategories, membershipFeeVersions } from "@/db/schema";
import { isAdminRequest } from "@/lib/admin-auth";

const schema = z.object({ name: z.string().trim().min(2).max(100), description: z.string().max(1000).optional(), amountKobo: z.number().int().min(0).max(100000000) });

export async function GET() {
  const categories = await db.select().from(membershipCategories).where(eq(membershipCategories.isActive, true));
  return NextResponse.json({ categories });
}

export async function POST(request: Request) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  try {
    const input = schema.parse(await request.json());
    const result = await db.transaction(async (tx) => {
      const [category] = await tx.insert(membershipCategories).values({ name: input.name, description: input.description }).returning();
      const [fee] = await tx.insert(membershipFeeVersions).values({ categoryId: category.id, amountKobo: input.amountKobo, createdBy: "admin-api-key" }).returning();
      await tx.insert(adminAuditLogs).values({ adminId: "admin-api-key", action: "membership_category_created", entityType: "membership_category", entityId: category.id, metadata: { amountKobo: input.amountKobo } });
      return { category, fee };
    });
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: "Invalid category details." }, { status: 400 });
    return NextResponse.json({ error: "Unable to create category. Names must be unique." }, { status: 400 });
  }
}
