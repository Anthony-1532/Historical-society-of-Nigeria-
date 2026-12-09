import { NextResponse } from "next/server";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { membershipApplications, membershipCategories, people } from "@/db/schema";
import { isAdminRequest } from "@/lib/admin-auth";

export async function GET(request: Request) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const applications = await db.select({
    id: membershipApplications.id,
    fullName: people.fullName,
    email: people.email,
    category: membershipCategories.name,
    amountKobo: membershipApplications.amountKobo,
    status: membershipApplications.status,
    createdAt: membershipApplications.createdAt,
  }).from(membershipApplications)
    .innerJoin(people, eq(people.id, membershipApplications.personId))
    .innerJoin(membershipCategories, eq(membershipCategories.id, membershipApplications.categoryId))
    .orderBy(asc(membershipApplications.createdAt));
  return NextResponse.json({ applications });
}
