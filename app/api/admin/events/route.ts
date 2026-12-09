import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { adminAuditLogs, eventTicketTypes, events } from "@/db/schema";
import { isAdminRequest } from "@/lib/admin-auth";

const schema = z.object({
  title: z.string().trim().min(3).max(200),
  description: z.string().max(5000).optional(),
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime().optional(),
  registrationClosesAt: z.string().datetime().optional(),
  capacity: z.number().int().positive().optional(),
  status: z.enum(["draft", "published"]).default("draft"),
  tickets: z.array(z.object({ name: z.string().min(2).max(100), priceKobo: z.number().int().min(0), capacity: z.number().int().positive().optional() })).min(1),
});

export async function POST(request: Request) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  try {
    const input = schema.parse(await request.json());
    const result = await db.transaction(async (tx) => {
      const [event] = await tx.insert(events).values({
        title: input.title, description: input.description, startsAt: new Date(input.startsAt),
        endsAt: input.endsAt ? new Date(input.endsAt) : undefined,
        registrationClosesAt: input.registrationClosesAt ? new Date(input.registrationClosesAt) : undefined,
        capacity: input.capacity, status: input.status,
      }).returning();
      const tickets = await tx.insert(eventTicketTypes).values(input.tickets.map((ticket) => ({ ...ticket, eventId: event.id }))).returning();
      await tx.insert(adminAuditLogs).values({ adminId: "admin-api-key", action: "event_created", entityType: "event", entityId: event.id });
      return { event, tickets };
    });
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: "Invalid event details.", details: error.flatten() }, { status: 400 });
    return NextResponse.json({ error: "Unable to create event." }, { status: 400 });
  }
}
