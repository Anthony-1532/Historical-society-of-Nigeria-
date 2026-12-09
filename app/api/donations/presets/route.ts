import { NextResponse } from "next/server";
import { asc, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { adminAuditLogs, donationPresets } from "@/db/schema";
import { isAdminRequest } from "@/lib/admin-auth";

export async function GET() {
  const presets = await db.select({ id: donationPresets.id, label: donationPresets.label, amountKobo: donationPresets.amountKobo })
    .from(donationPresets).where(eq(donationPresets.isActive, true)).orderBy(asc(donationPresets.displayOrder));
  return NextResponse.json({ presets });
}

export async function POST(request: Request) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  try {
    const input = z.object({ label: z.string().trim().min(2).max(80), amountKobo: z.number().int().min(10000).max(100000000), displayOrder: z.number().int().min(0).default(0) }).parse(await request.json());
    const [preset] = await db.insert(donationPresets).values(input).returning();
    await db.insert(adminAuditLogs).values({ adminId: "admin-api-key", action: "donation_preset_created", entityType: "donation_preset", entityId: preset.id });
    return NextResponse.json({ preset }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid donation preset." }, { status: 400 });
  }
}
