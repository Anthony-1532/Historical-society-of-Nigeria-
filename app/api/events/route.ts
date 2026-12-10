import { NextResponse } from "next/server";
import { and, eq, gt, inArray, isNull, or } from "drizzle-orm";
import { db } from "@/db";
import { eventTicketTypes, events } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function GET() {
  const now = new Date();
  const published = await db.select().from(events)
    .where(and(eq(events.status, "published"), or(isNull(events.endsAt), gt(events.endsAt, now))));
  if (published.length === 0) return NextResponse.json({ events: [] });
  const tickets = await db.select({
    id: eventTicketTypes.id, eventId: eventTicketTypes.eventId,
    name: eventTicketTypes.name, priceKobo: eventTicketTypes.priceKobo,
    capacity: eventTicketTypes.capacity,
  }).from(eventTicketTypes).where(and(inArray(eventTicketTypes.eventId, published.map((event) => event.id)), eq(eventTicketTypes.isActive, true)));
  return NextResponse.json({ events: published.map((event) => ({ ...event, tickets: tickets.filter((ticket) => ticket.eventId === event.id) })) });
}
