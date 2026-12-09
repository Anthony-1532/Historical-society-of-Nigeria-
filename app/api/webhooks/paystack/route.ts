import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { paymentWebhookEvents } from "@/db/schema";
import { fulfilVerifiedPayment } from "@/lib/payment-fulfilment";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return NextResponse.json({ error: "Webhook is not configured." }, { status: 503 });
  const rawBody = await request.text();
  const signature = request.headers.get("x-paystack-signature") || "";
  const expected = createHmac("sha512", secret).update(rawBody).digest("hex");
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return NextResponse.json({ error: "Invalid signature." }, { status: 401 });

  let event: any;
  try { event = JSON.parse(rawBody); } catch { return NextResponse.json({ error: "Invalid JSON." }, { status: 400 }); }
  const eventId = String(event.data?.id || event.data?.reference || "");
  if (!eventId) return NextResponse.json({ received: true });

  try {
    const [stored] = await db.insert(paymentWebhookEvents).values({
      providerEventId: eventId,
      eventType: String(event.event || "unknown"),
      payload: event,
    }).onConflictDoNothing().returning();

    if (!stored) {
      const [existing] = await db.select().from(paymentWebhookEvents).where(eq(paymentWebhookEvents.providerEventId, eventId)).limit(1);
      if (existing?.processedAt) return NextResponse.json({ received: true, duplicate: true });
    }

    if (event.event === "charge.success") {
      const data = event.data;
      await fulfilVerifiedPayment({
        reference: String(data.reference),
        amount: Number(data.amount),
        currency: String(data.currency),
        transactionId: Number(data.id),
        paidAt: data.paid_at,
      });
    }
    await db.update(paymentWebhookEvents).set({ processedAt: new Date(), updatedAt: new Date() }).where(eq(paymentWebhookEvents.providerEventId, eventId));
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Paystack webhook processing error:", error);
    return NextResponse.json({ error: "Webhook processing failed; provider may retry." }, { status: 500 });
  }
}
