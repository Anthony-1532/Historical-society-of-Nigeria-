"use client";

import { useEffect, useState } from "react";

type Ticket = { id: string; name: string; priceKobo: number; capacity: number | null };
type EventItem = { id: string; title: string; description: string | null; startsAt: string; tickets: Ticket[] };

export function EventList() {
  const [items, setItems] = useState<EventItem[]>([]);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState("");
  useEffect(() => { fetch("/api/events").then((r) => r.json()).then((d) => setItems(d.events || [])).catch(() => setStatus("Unable to load events right now.")); }, []);

  async function register(event: EventItem, ticket: Ticket, form: HTMLFormElement) {
    setBusy(ticket.id); setStatus("");
    const data = new FormData(form);
    try {
      const response = await fetch("/api/events/" + event.id + "/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ticketTypeId: ticket.id, fullName: data.get("fullName"), email: data.get("email"), phone: data.get("phone") }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Registration failed.");
      if (!result.paymentId) { setStatus("Your free registration is confirmed."); form.reset(); return; }
      const initResponse = await fetch("/api/payments/initialize", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ paymentId: result.paymentId, email: data.get("email") }) });
      const checkout = await initResponse.json();
      if (!initResponse.ok) throw new Error(checkout.error || "Unable to start checkout.");
      window.location.assign(checkout.authorizationUrl);
    } catch (error) { setStatus(error instanceof Error ? error.message : "Registration failed."); }
    finally { setBusy(""); }
  }

  if (!items.length) return <div className="callout"><p>{status || "No upcoming events are currently listed. Please check back or contact the Society."}</p></div>;
  return <div className="cards">{items.map((event) => <article className="feature" key={event.id}>
    <span className="eyebrow dark">{new Date(event.startsAt).toLocaleDateString("en-NG", { dateStyle: "long" })}</span>
    <h3>{event.title}</h3><p>{event.description}</p>
    {event.tickets.map((ticket) => <form className="form" key={ticket.id} onSubmit={(e) => { e.preventDefault(); void register(event, ticket, e.currentTarget); }}>
      <b>{ticket.name} · {ticket.priceKobo === 0 ? "Free" : "₦" + (ticket.priceKobo / 100).toLocaleString("en-NG")}</b>
      <label>Full name<input name="fullName" required minLength={2}/></label>
      <label>Email<input name="email" type="email" required/></label>
      <label>Phone (optional)<input name="phone" type="tel"/></label>
      <button className="button" disabled={busy === ticket.id}>{busy === ticket.id ? "Processing…" : ticket.priceKobo === 0 ? "Register" : "Register & pay"} ↗</button>
    </form>)}
  </article>)}</div>;
}
