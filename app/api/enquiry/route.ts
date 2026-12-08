import { NextResponse } from "next/server";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "Website enquiry";
    const kind = body.kind;

    if (
      name.length < 2 ||
      name.length > 120 ||
      !emailPattern.test(email) ||
      message.length < 10 ||
      message.length > 10000 ||
      !["contact", "membership"].includes(kind)
    ) {
      return NextResponse.json(
        { error: "Please provide a valid name, email address and message." },
        { status: 400 }
      );
    }

    const apiKey = process.env.BREVO_API_KEY;
    const recipient = process.env.ENQUIRY_TO_EMAIL;
    const senderEmail = process.env.ENQUIRY_FROM_EMAIL;
    const senderName = process.env.ENQUIRY_FROM_NAME || "Historical Society of Nigeria";

    if (!apiKey || !recipient || !senderEmail) {
      return NextResponse.json(
        { error: "The enquiry service is not configured yet. Please contact the Society through its existing website." },
        { status: 503 }
      );
    }

    if (!emailPattern.test(recipient) || !emailPattern.test(senderEmail)) {
      return NextResponse.json({ error: "The email service configuration is invalid." }, { status: 503 });
    }

    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "accept": "application/json",
        "content-type": "application/json"
      },
      body: JSON.stringify({
        sender: { name: senderName, email: senderEmail },
        to: [{ email: recipient }],
        replyTo: { email, name },
        subject: `[${kind}] ${subject.slice(0, 150)}`,
        textContent: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Category: ${String(body.category || "—").slice(0, 100)}`,
          `Subject: ${subject.slice(0, 150)}`,
          "",
          message
        ].join("\n")
      })
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("Brevo email API error:", response.status, detail.slice(0, 500));
      return NextResponse.json(
        { error: "We could not send your enquiry right now. Please try again later." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
