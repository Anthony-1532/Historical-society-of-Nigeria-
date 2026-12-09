import { NextResponse } from "next/server";
import { and, count, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { eventRegistrations, eventTicketTypes, events, payments, people } from "@/db/schema";

const schema = z.object({ ticketTypeId: z.string().uuid(), fullName: z.string().trim().min(2).max(160), email: z.string().trim().email().max(254), phone: z.string().trim().max(32).optional() });

export async function POST(request: Request, context: { params: { id: string } }) {
  try {
    const eventId = z.string().uuid().parse(context.params.id);
    const input = schema.parse(await request.json());
    const result = await db.transaction(async (tx) => {
      const [event] = await tx.select().from(events).where(and(eq(events.id, eventId), eq(events.status, "published"))).limit(1).for("update");
      if (!event || (event.registrationClosesAt && event.registrationClosesAt < new Date())) throw new Error("Registration is closed.");
      const [ticket] = await tx.select().from(eventTicketTypes).where(and(eq(eventTicketTypes.id, input.ticketTypeId), eq(eventTicketTypes.eventId, eventId), eq(eventTicketTypes.isActive, true))).limit(1);
      if (!ticket) throw new Error("Ticket type is unavailable.");
      const [eventCount] = await tx.select({ value: count() }).from(eventRegistrations).where(eq(eventRegistrations.eventId, eventId));
      if (event.capacity !== null && event.capacity !== undefined && eventCount.value >= event.capacity) throw new Error("This event is full.");
      const [ticketCount] = await tx.select({ value: count() }).from(eventRegistrations).where(eq(eventRegistrations.ticketTypeId, ticket.id));
      if (ticket.capacity !== null && ticket.capacity !== undefined && ticketCount.value >= ticket.capacity) throw new Error("This ticket type is sold out.");
      const [person] = await tx.insert(people).values({ fullName: input.fullName, email: input.email.toLowerCase(), phone: input.phone }).returning();
      const [registration] = await tx.insert(eventRegistrations).values({ eventId, ticketTypeId: ticket.id, personId: person.id, amountKobo: ticket.priceKobo, status: ticket.priceKobo === 0 ? "confirmed" : "pending" }).returning();
      if (ticket.priceKobo === 0) return { registrationId: registration.id, paymentId: null, amountKobo: 0 };
      const reference = "HSN-EVT-" + crypto.randomUUID().replaceAll("-", "");
      const [payment] = await tx.insert(payments).values({ reference, purpose: "event", resourceId: registration.id, amountKobo: ticket.priceKobo }).returning();
      return { registrationId: registration.id, paymentId: payment.id, amountKobo: ticket.priceKobo };
    });
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: "Invalid registration details." }, { status: 400 });
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to register." }, { status: 400 });
  }
}
