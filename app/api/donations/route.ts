import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { donations, payments, people } from "@/db/schema";

const schema = z.object({
  amountKobo: z.number().int().min(10000).max(100000000),
  fullName: z.string().trim().min(2).max(160).optional(),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(32).optional(),
  isAnonymous: z.boolean().default(false),
  message: z.string().trim().max(500).optional(),
}).refine((v) => v.isAnonymous || Boolean(v.fullName), { message: "Please provide your name or choose anonymous donation." });

export async function POST(request: Request) {
  try {
    const input = schema.parse(await request.json());
    const result = await db.transaction(async (tx) => {
      let personId: string | null = null;
      if (input.email) {
        const [person] = await tx.insert(people).values({ fullName: input.fullName || "Anonymous donor", email: input.email.toLowerCase(), phone: input.phone }).returning();
        personId = person.id;
      }
      const [donation] = await tx.insert(donations).values({ personId, amountKobo: input.amountKobo, isAnonymous: input.isAnonymous, message: input.message }).returning();
      const reference = "HSN-DON-" + crypto.randomUUID().replaceAll("-", "");
      const [payment] = await tx.insert(payments).values({ reference, purpose: "donation", resourceId: donation.id, amountKobo: input.amountKobo }).returning();
      return { donationId: donation.id, paymentId: payment.id, amountKobo: input.amountKobo };
    });
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: "Invalid donation details.", details: error.flatten() }, { status: 400 });
    console.error("Donation error:", error);
    return NextResponse.json({ error: "Unable to create donation." }, { status: 500 });
  }
}
