import { sendMail, clean, validEmail } from "../../../lib/mail";
export async function POST(req) {
  const d = await req.json().catch(() => ({}));
  if (d.website) return Response.json({ message: "Thank you." }); // honeypot
  const name = clean(d.name, 120), email = clean(d.email, 200), message = clean(d.message);
  if (!name || !validEmail(email) || !message) return Response.json({ error: "Please complete name, a valid email and message." }, { status: 400 });
  const body = ["Type: " + clean(d.type, 30), "Name: " + name, "Email: " + email, "Phone: " + clean(d.phone, 40), "Interest: " + clean(d.interest, 60), "Preferred time: " + clean(d.when, 100), "", message].join("\n");
  const ok = await sendMail({ subject: `001TechIQ ${clean(d.type, 30)} enquiry from ${name}`, text: body, replyTo: email });
  return ok ? Response.json({ message: "Thank you. We will reply shortly." }) : Response.json({ error: "Email service is not configured yet. Please use WhatsApp or email us directly." }, { status: 503 });
}
