import "server-only";

const baseUrl = "https://api.paystack.co";

function secret() {
  const key = process.env.PAYSTACK_SECRET_KEY;
  if (!key) throw new Error("PAYSTACK_SECRET_KEY is not configured.");
  return key;
}

export async function initializePaystack(input: {
  email: string;
  amountKobo: number;
  reference: string;
  metadata: Record<string, string>;
}) {
  const response = await fetch(baseUrl + "/transaction/initialize", {
    method: "POST",
    headers: { Authorization: "Bearer " + secret(), "Content-Type": "application/json" },
    body: JSON.stringify({
      email: input.email,
      amount: input.amountKobo,
      currency: "NGN",
      reference: input.reference,
      callback_url: process.env.PAYSTACK_CALLBACK_URL,
      metadata: input.metadata,
    }),
    cache: "no-store",
  });
  const result = await response.json();
  if (!response.ok || !result.status || !result.data?.authorization_url) {
    throw new Error("Paystack could not initialize this transaction.");
  }
  return result.data as { authorization_url: string; access_code: string; reference: string };
}

export async function verifyPaystack(reference: string) {
  const response = await fetch(baseUrl + "/transaction/verify/" + encodeURIComponent(reference), {
    headers: { Authorization: "Bearer " + secret() },
    cache: "no-store",
  });
  const result = await response.json();
  if (!response.ok || !result.status || !result.data) throw new Error("Unable to verify payment.");
  return result.data as { status: string; reference: string; amount: number; currency: string; id: number; paid_at?: string };
}
