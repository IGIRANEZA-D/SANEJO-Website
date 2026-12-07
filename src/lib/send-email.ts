const rates = new Map<string, { count: number; expires: number }>();
type Payload = { name: string; phone: string; email: string; message: string; interest?: string; company?: string; product?: string; quantity?: string; area?: string; website?: string; ip: string; form: string };
export async function sendEmail(data: Payload) {
  if (data.website) return { ok: true as const };
  const now = Date.now();
  for (const [key, value] of rates) if (value.expires < now) rates.delete(key);
  const rate = rates.get(data.ip);
  if (rate && rate.count >= 5) return { ok: false as const, code: "RATE_LIMITED", message: "Please try again later or contact us on WhatsApp.", status: 429 };
  rates.set(data.ip, { count: (rate?.count ?? 0) + 1, expires: now + 15 * 60 * 1000 });
  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL || !process.env.CONTACT_FROM_EMAIL) return { ok: false as const, code: "EMAIL_UNAVAILABLE", message: "Email is not configured yet. Please use WhatsApp.", status: 503 };
  const details = [data.form, `Name: ${data.name}`, `Phone: ${data.phone}`, `Email: ${data.email}`, data.company && `Company: ${data.company}`, data.product && `Product: ${data.product}`, data.quantity && `Quantity per week: ${data.quantity}`, data.area && `Delivery area: ${data.area}`, data.interest && `Interest: ${data.interest}`, `Message: ${data.message}`].filter(Boolean).join("\n");
  const response = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" }, body: JSON.stringify({ from: process.env.CONTACT_FROM_EMAIL, to: [process.env.CONTACT_TO_EMAIL], reply_to: data.email, subject: `SANEJO website: ${data.form}`, text: details, html: `<main style="font:16px Arial,sans-serif;color:#1a1a1a"><h2 style="color:#2e7d32">${escapeHtml(data.form)}</h2><pre style="font:15px/1.6 Arial,sans-serif;white-space:pre-wrap">${escapeHtml(details)}</pre></main>` }) });
  if (!response.ok) return { ok: false as const, code: "EMAIL_FAILED", message: "We could not send your message. Please use WhatsApp.", status: 502 };
  return { ok: true as const };
}
function escapeHtml(value: string) { return value.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char); }
