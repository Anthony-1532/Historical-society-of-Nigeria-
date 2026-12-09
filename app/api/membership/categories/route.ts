import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { membershipCategories } from "@/db/schema";

export async function GET() {
  const categories = await db.select({ id: membershipCategories.id, name: membershipCategories.name, description: membershipCategories.description })
    .from(membershipCategories).where(eq(membershipCategories.isActive, true));
  return NextResponse.json({ categories });
}
