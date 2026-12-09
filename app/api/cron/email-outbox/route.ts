import { NextResponse } from "next/server";
import { and, asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { emailOutbox } from "@/db/schema";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== "Bearer " + secret) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const apiKey = process.env.BREVO_API_KEY;
  const sender = process.env.ENQUIRY_FROM_EMAIL;
  if (!apiKey || !sender) return NextResponse.json({ error: "Email service is not configured." }, { status: 503 });

  const [pending] = await db.select().from(emailOutbox).where(eq(emailOutbox.status, "pending")).orderBy(asc(emailOutbox.createdAt)).limit(20);
  if (!pending) return NextResponse.json({ processed: 0 });

  const [claimed] = await db.update(emailOutbox).set({ status: "processing", attempts: pending.attempts + 1, updatedAt: new Date() })
    .where(and(eq(emailOutbox.id, pending.id), eq(emailOutbox.status, "pending"))).returning();
  if (!claimed) return NextResponse.json({ processed: 0 });

  try {
    const payload = pending.payload as Record<string, unknown>;
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        sender: { name: process.env.ENQUIRY_FROM_NAME || "Historical Society of Nigeria", email: sender },
        to: [{ email: pending.recipient }],
        subject: "Historical Society of Nigeria — confirmation",
        textContent: "Thank you. Your transaction has been recorded. Reference: " + String(payload.reference || "See your payment confirmation."),
      }),
    });
    if (!response.ok) throw new Error("Brevo returned " + response.status);
    await db.update(emailOutbox).set({ status: "sent", sentAt: new Date(), updatedAt: new Date() }).where(eq(emailOutbox.id, pending.id));
    return NextResponse.json({ processed: 1, sent: 1 });
  } catch (error) {
    console.error("Outbox delivery error:", error);
    await db.update(emailOutbox).set({ status: "pending", updatedAt: new Date() }).where(eq(emailOutbox.id, pending.id));
    return NextResponse.json({ processed: 1, sent: 0 }, { status: 202 });
  }
}
