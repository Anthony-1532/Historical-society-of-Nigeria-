"use client";

import { useEffect, useState } from "react";

type Preset = { id: string; label: string; amountKobo: number };

export function DonationForm() {
  const [presets, setPresets] = useState<Preset[]>([]);
  const [amount, setAmount] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [anonymous, setAnonymous] = useState(false);

  useEffect(() => { fetch("/api/donations/presets").then((r) => r.json()).then((d) => setPresets(d.presets || [])).catch(() => undefined); }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setStatus("");
    const form = new FormData(event.currentTarget);
    const amountKobo = Math.round(Number(amount) * 100);
    if (!Number.isSafeInteger(amountKobo) || amountKobo < 10000) { setStatus("The minimum donation is ₦100."); setBusy(false); return; }
    try {
      const response = await fetch("/api/donations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        amountKobo, email: form.get("email"), fullName: anonymous ? undefined : form.get("fullName"),
        phone: form.get("phone"), isAnonymous: anonymous, message: form.get("message"),
      }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to create donation.");
      const checkoutResponse = await fetch("/api/payments/initialize", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ paymentId: data.paymentId, email: form.get("email") }) });
      const checkout = await checkoutResponse.json();
      if (!checkoutResponse.ok) throw new Error(checkout.error || "Unable to start checkout.");
      window.location.assign(checkout.authorizationUrl);
    } catch (error) { setStatus(error instanceof Error ? error.message : "Something went wrong."); setBusy(false); }
  }

  return <form className="form" onSubmit={submit}>
    <label>Donation amount (₦)<input type="number" min="100" step="1" required value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Enter an amount"/></label>
    {presets.length > 0 && <div className="actions">{presets.map((p) => <button type="button" className="button" key={p.id} onClick={() => setAmount(String(p.amountKobo / 100))}>{p.label} · ₦{(p.amountKobo / 100).toLocaleString("en-NG")}</button>)}</div>}
    <label>Email for receipt<input name="email" type="email" required/></label>
    <label className="checkbox"><input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)}/> Keep my name anonymous in public donor acknowledgements</label>
    {!anonymous && <label>Full name<input name="fullName" required minLength={2}/></label>}
    <label>Message (optional)<textarea name="message" rows={3} maxLength={500}/></label>
    <button className="button gold" disabled={busy}>{busy ? "Preparing checkout…" : "Continue to secure payment"} ↗</button>
    {status && <p role="status">{status}</p>}
  </form>;
}
