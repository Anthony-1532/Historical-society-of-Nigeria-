import { NextResponse } from "next/server";
import { and, asc, eq, lt } from "drizzle-orm";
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

  const pending = await db.select().from(emailOutbox)
    .where(and(eq(emailOutbox.status, "pending"), lt(emailOutbox.attempts, 5)))
    .orderBy(asc(emailOutbox.createdAt)).limit(20);
  let sent = 0;
  for (const item of pending) {
    const [claimed] = await db.update(emailOutbox)
      .set({ status: "processing", attempts: item.attempts + 1, updatedAt: new Date() })
      .where(and(eq(emailOutbox.id, item.id), eq(emailOutbox.status, "pending"))).returning();
    if (!claimed) continue;
    try {
      const payload = item.payload as Record<string, unknown>;
      const amount = typeof payload.amountKobo === "number" ? "NGN " + (payload.amountKobo / 100).toLocaleString("en-NG", { minimumFractionDigits: 2 }) : "";
      const response = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({
          sender: { name: process.env.ENQUIRY_FROM_NAME || "Historical Society of Nigeria", email: sender },
          to: [{ email: item.recipient }],
          subject: "Historical Society of Nigeria — payment confirmation",
          textContent: "Hello " + String(payload.name || "there") + ",\n\nThank you. Your payment has been recorded.\n" + amount + "\nReference: " + String(payload.reference || "") + "\n\nHistorical Society of Nigeria",
        }),
      });
      if (!response.ok) throw new Error("Brevo returned " + response.status);
      await db.update(emailOutbox).set({ status: "sent", sentAt: new Date(), updatedAt: new Date() }).where(eq(emailOutbox.id, item.id));
      sent++;
    } catch (error) {
      console.error("Outbox delivery error:", error);
      await db.update(emailOutbox).set({ status: item.attempts + 1 >= 5 ? "failed" : "pending", updatedAt: new Date() }).where(eq(emailOutbox.id, item.id));
    }
  }
  return NextResponse.json({ processed: pending.length, sent });
}
