// Sends email through Resend. Credentials come only from server-side env vars.
export async function sendMail({ subject, text, replyTo }) {
  const key = process.env.RESEND_API_KEY, to = process.env.ENQUIRY_TO_EMAIL;
  if (!key || !to) { console.warn("Email not configured. Set RESEND_API_KEY and ENQUIRY_TO_EMAIL."); return false; }
  const r = await fetch("https://api.resend.com/emails", { method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.ENQUIRY_FROM_EMAIL || "001TechIQ <onboarding@resend.dev>", to: [to], subject, text, reply_to: replyTo }) });
  return r.ok;
}
export const clean = (v, n = 2000) => String(v || "").slice(0, n).trim();
export const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
