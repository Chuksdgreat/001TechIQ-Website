import { sendMail, clean, validEmail } from "../../../lib/mail";
// Starter: forwards new subscribers to your inbox. Swap for Mailchimp/Brevo/etc. when ready.
export async function POST(req) {
  const d = await req.json().catch(() => ({}));
  if (d.website) return Response.json({ message: "Subscribed." });
  const email = clean(d.email, 200);
  if (!validEmail(email)) return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  const ok = await sendMail({ subject: "New newsletter subscriber", text: email, replyTo: email });
  return ok ? Response.json({ message: "You are subscribed. Thank you." }) : Response.json({ error: "Subscription is not configured yet." }, { status: 503 });
}
