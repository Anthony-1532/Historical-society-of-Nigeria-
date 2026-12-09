import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { adminAuditLogs, membershipApplications, memberships, payments } from "@/db/schema";
import { isAdminRequest } from "@/lib/admin-auth";

export async function POST(request: Request, context: { params: { id: string } }) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const parsed = z.string().uuid().safeParse(context.params.id);
  if (!parsed.success) return NextResponse.json({ error: "Invalid application ID." }, { status: 400 });
  try {
    const result = await db.transaction(async (tx) => {
      const [application] = await tx.select().from(membershipApplications).where(eq(membershipApplications.id, parsed.data)).limit(1);
      if (!application) throw new Error("Application not found.");
      if (application.status !== "pending") throw new Error("Application is not awaiting review.");
      if (application.amountKobo === 0) {
        await tx.update(membershipApplications).set({ status: "paid", updatedAt: new Date() }).where(eq(membershipApplications.id, application.id));
        await tx.insert(memberships).values({ personId: application.personId, applicationId: application.id, status: "active" }).onConflictDoNothing();
        return { applicationId: application.id, paymentId: null, amountKobo: 0 };
      }
      const reference = "HSN-MEM-" + crypto.randomUUID().replaceAll("-", "");
      const [payment] = await tx.insert(payments).values({ reference, purpose: "membership", resourceId: application.id, amountKobo: application.amountKobo }).returning();
      await tx.update(membershipApplications).set({ status: "awaiting_payment", updatedAt: new Date() }).where(eq(membershipApplications.id, application.id));
      await tx.insert(adminAuditLogs).values({ adminId: "admin-api-key", action: "membership_application_approved_for_payment", entityType: "membership_application", entityId: application.id });
      return { applicationId: application.id, paymentId: payment.id, amountKobo: payment.amountKobo };
    });
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to approve application." }, { status: 400 });
  }
}
