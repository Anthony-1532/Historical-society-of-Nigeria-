import { eq } from "drizzle-orm";
import { db } from "@/db";
import { donations, emailOutbox, eventRegistrations, membershipApplications, memberships, payments, paymentAttempts, people } from "@/db/schema";

export async function fulfilVerifiedPayment(input: {
  reference: string;
  amount: number;
  currency: string;
  transactionId: number;
  paidAt?: string;
}) {
  if (input.currency !== "NGN") throw new Error("Unexpected payment currency.");

  const outboxId = await db.transaction(async (tx) => {
    let queuedEmailId: string | null = null;
    const [payment] = await tx.select().from(payments).where(eq(payments.reference, input.reference)).limit(1);
    if (!payment) throw new Error("Payment reference not found.");
    if (payment.amountKobo !== input.amount) throw new Error("Payment amount mismatch.");
    if (payment.currency !== input.currency) throw new Error("Payment currency mismatch.");
    if (payment.status === "successful") return;

    await tx.update(payments).set({ status: "successful", paidAt: input.paidAt ? new Date(input.paidAt) : new Date(), updatedAt: new Date() }).where(eq(payments.id, payment.id));
    await tx.update(paymentAttempts).set({ status: "successful", providerTransactionId: String(input.transactionId), updatedAt: new Date() }).where(eq(paymentAttempts.providerReference, input.reference));

    if (payment.purpose === "membership") {
      const [application] = await tx.select().from(membershipApplications).where(eq(membershipApplications.id, payment.resourceId)).limit(1);
      if (!application) throw new Error("Membership application not found.");
      await tx.update(membershipApplications).set({ status: "paid", updatedAt: new Date() }).where(eq(membershipApplications.id, application.id));
      await tx.insert(memberships).values({ personId: application.personId, applicationId: application.id, status: "active" }).onConflictDoNothing();
      const [person] = await tx.select().from(people).where(eq(people.id, application.personId)).limit(1);
      if (person) { const [queued] = await tx.insert(emailOutbox).values({ recipient: person.email, template: "membership-payment-confirmed", payload: { name: person.fullName, amountKobo: payment.amountKobo, reference: payment.reference } }).returning({ id: emailOutbox.id }); queuedEmailId = queued.id; }
    } else if (payment.purpose === "event") {
      const [registration] = await tx.select().from(eventRegistrations).where(eq(eventRegistrations.id, payment.resourceId)).limit(1);
      if (!registration) throw new Error("Event registration not found.");
      await tx.update(eventRegistrations).set({ status: "confirmed", updatedAt: new Date() }).where(eq(eventRegistrations.id, registration.id));
      const [person] = await tx.select().from(people).where(eq(people.id, registration.personId)).limit(1);
      if (person) { const [queued] = await tx.insert(emailOutbox).values({ recipient: person.email, template: "event-registration-confirmed", payload: { name: person.fullName, reference: payment.reference } }).returning({ id: emailOutbox.id }); queuedEmailId = queued.id; }
    } else {
      const [donation] = await tx.select().from(donations).where(eq(donations.id, payment.resourceId)).limit(1);
      if (!donation) throw new Error("Donation record not found.");
      await tx.update(donations).set({ status: "completed", updatedAt: new Date() }).where(eq(donations.id, donation.id));
      if (donation.personId) {
        const [person] = await tx.select().from(people).where(eq(people.id, donation.personId)).limit(1);
        if (person) { const [queued] = await tx.insert(emailOutbox).values({ recipient: person.email, template: "donation-confirmation", payload: { name: person.fullName, amountKobo: payment.amountKobo, reference: payment.reference } }).returning({ id: emailOutbox.id }); queuedEmailId = queued.id; }
      }
    }
    return queuedEmailId;
  });

  // Attempt immediate delivery after the payment transaction commits.
  // If Brevo is unavailable, the pending outbox row is retried by the scheduled worker.
  if (outboxId && process.env.BREVO_API_KEY && process.env.ENQUIRY_FROM_EMAIL) {
    try {
      const [item] = await db.select().from(emailOutbox).where(eq(emailOutbox.id, outboxId)).limit(1);
      if (item) {
        const payload = item.payload as Record<string, unknown>;
        const response = await fetch("https://api.brevo.com/v3/smtp/email", {
          method: "POST",
          headers: { "api-key": process.env.BREVO_API_KEY, "content-type": "application/json", accept: "application/json" },
          body: JSON.stringify({
            sender: { name: process.env.ENQUIRY_FROM_NAME || "Historical Society of Nigeria", email: process.env.ENQUIRY_FROM_EMAIL },
            to: [{ email: item.recipient }],
            subject: "Historical Society of Nigeria — payment confirmation",
            textContent: "Hello " + String(payload.name || "there") + ",\\n\\nThank you. Your payment has been recorded.\\nReference: " + String(payload.reference || "") + "\\n\\nHistorical Society of Nigeria",
          }),
        });
        if (response.ok) await db.update(emailOutbox).set({ status: "sent", sentAt: new Date(), updatedAt: new Date() }).where(eq(emailOutbox.id, outboxId));
      }
    } catch (error) {
      console.error("Immediate receipt delivery failed; outbox retry will handle it:", error);
    }
  }
}
