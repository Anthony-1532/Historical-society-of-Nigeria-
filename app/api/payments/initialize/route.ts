import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { payments, paymentAttempts, membershipApplications, people, eventRegistrations, donations } from "@/db/schema";
import { initializePaystack } from "@/lib/paystack";

const schema = z.object({ paymentId: z.string().uuid(), email: z.string().email().max(254) });

export async function POST(request: Request) {
  try {
    const input = schema.parse(await request.json());
    const [payment] = await db.select().from(payments).where(eq(payments.id, input.paymentId)).limit(1);
    if (!payment || payment.status !== "pending") return NextResponse.json({ error: "Payment is unavailable." }, { status: 404 });
    let expectedEmail = input.email.toLowerCase();
    if (payment.purpose === "membership") {
      const [app] = await db.select().from(membershipApplications).where(eq(membershipApplications.id, payment.resourceId)).limit(1);
      if (!app) return NextResponse.json({ error: "Application not found." }, { status: 404 });
      if (app.status !== "awaiting_payment") return NextResponse.json({ error: "This application has not been approved for payment yet." }, { status: 409 });
      const [person] = await db.select().from(people).where(eq(people.id, app.personId)).limit(1);
      if (!person || person.email.toLowerCase() !== expectedEmail) return NextResponse.json({ error: "Payment owner mismatch." }, { status: 403 });
    } else if (payment.purpose === "event") {
      const [registration] = await db.select().from(eventRegistrations).where(eq(eventRegistrations.id, payment.resourceId)).limit(1);
      const [person] = registration ? await db.select().from(people).where(eq(people.id, registration.personId)).limit(1) : [];
      if (!person || person.email.toLowerCase() !== expectedEmail) return NextResponse.json({ error: "Payment owner mismatch." }, { status: 403 });
    } else {
      const [donation] = await db.select().from(donations).where(eq(donations.id, payment.resourceId)).limit(1);
      if (!donation) return NextResponse.json({ error: "Donation not found." }, { status: 404 });
      if (donation.personId) {
        const [person] = await db.select().from(people).where(eq(people.id, donation.personId)).limit(1);
        if (!person || person.email.toLowerCase() !== expectedEmail) return NextResponse.json({ error: "Payment owner mismatch." }, { status: 403 });
      }
    }

    const reference = payment.reference;
    const checkout = await initializePaystack({ email: expectedEmail, amountKobo: payment.amountKobo, reference, metadata: { paymentId: payment.id, purpose: payment.purpose, resourceId: payment.resourceId } });
    await db.insert(paymentAttempts).values({ paymentId: payment.id, providerReference: reference, checkoutUrl: checkout.authorization_url, status: "pending" }).onConflictDoNothing();
    return NextResponse.json({ authorizationUrl: checkout.authorization_url, reference });
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: "Invalid payment request." }, { status: 400 });
    console.error("Payment initialization error:", error);
    return NextResponse.json({ error: "Unable to initialize payment." }, { status: 502 });
  }
}
