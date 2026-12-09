import { NextResponse } from "next/server";
import { z } from "zod";
import { verifyPaystack } from "@/lib/paystack";
import { fulfilVerifiedPayment } from "@/lib/payment-fulfilment";

const schema = z.object({ reference: z.string().min(8).max(100) });

export async function POST(request: Request) {
  try {
    const { reference } = schema.parse(await request.json());
    const data = await verifyPaystack(reference);
    if (data.status !== "success") return NextResponse.json({ status: "pending" }, { status: 202 });
    await fulfilVerifiedPayment({ reference: data.reference, amount: data.amount, currency: data.currency, transactionId: data.id, paidAt: data.paid_at });
    return NextResponse.json({ status: "successful", reference });
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: "Invalid reference." }, { status: 400 });
    console.error("Payment verification error:", error);
    return NextResponse.json({ error: "Payment could not be verified." }, { status: 502 });
  }
}
