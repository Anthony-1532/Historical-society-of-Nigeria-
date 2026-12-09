"use client";

import { useEffect, useState } from "react";

type Category = { id: string; name: string; description: string | null; currentFeeKobo: number | null };

export function MembershipApplicationForm() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryId, setCategoryId] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/membership/categories").then((r) => r.json()).then((data) => setCategories(data.categories || [])).catch(() => setStatus("Membership categories are temporarily unavailable."));
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setBusy(true); setStatus("");
    const form = new FormData(formElement);
    try {
      const response = await fetch("/api/membership/applications", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ categoryId, fullName: form.get("fullName"), email: form.get("email"), phone: form.get("phone") }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to submit application.");
      setStatus("Application received. The Society will review it and contact you with the next steps for payment.");
      formElement.reset(); setCategoryId("");
    } catch (error) { setStatus(error instanceof Error ? error.message : "Something went wrong."); }
    finally { setBusy(false); }
  }

  return <form className="form" onSubmit={submit}>
    <label>Membership category
      <select required value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
        <option value="">Select category</option>
        {categories.map((item) => <option key={item.id} value={item.id}>{item.name}{item.currentFeeKobo !== null ? " — ₦" + (item.currentFeeKobo / 100).toLocaleString("en-NG") : " — Fee pending"}</option>)}
      </select>
    </label>
    <div className="fieldrow"><label>Full name<input name="fullName" required minLength={2}/></label><label>Email<input name="email" type="email" required/></label></div>
    <label>Phone number<input name="phone" type="tel"/></label>
    <button className="button" disabled={busy || !categories.length}>{busy ? "Submitting…" : "Submit membership application"} ↗</button>
    {status && <p role="status">{status}</p>}
    <p className="note">Applications are reviewed by the Society before payment is requested.</p>
  </form>;
}
