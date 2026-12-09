import type { Metadata } from "next";
import { DonationForm } from "@/components/donation-form";

export const metadata: Metadata = { title: "Support the Society" };

export default function DonatePage() {
  return <main>
    <section className="pagehero"><div className="wrap"><div className="eyebrow dark">SUPPORT HISTORICAL SCHOLARSHIP</div><h1>Help preserve <em>our shared past.</em></h1><p>Your contribution supports the Society's work in historical research, teaching, dialogue and the preservation of knowledge.</p></div></section>
    <section className="section"><div className="wrap prose"><aside>MAKE A CONTRIBUTION<h2>Support the work</h2></aside><article><p className="large">Choose an amount and continue to secure checkout. Donations are processed by Paystack.</p><DonationForm/></article></div></section>
  </main>;
}
