"use client";
import { useState } from "react";
async function send(url, data, setS) {
  setS({ t: "", m: "Sending..." });
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const j = await r.json();
    setS(r.ok ? { t: "ok", m: j.message || "Thank you. We will be in touch." } : { t: "err", m: j.error || "Something went wrong. Please try again or use WhatsApp." });
  } catch { setS({ t: "err", m: "Network error. Please try again." }); }
}
export function EnquiryForm({ type = "contact" }) {
  const [s, setS] = useState({ t: "", m: "" });
  const consult = type === "consultation";
  return (<form onSubmit={(e) => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.target)); send("/api/enquiry", { ...d, type }, setS); }}>
    <label>Full name<input name="name" required autoComplete="name" /></label>
    <label>Email<input name="email" type="email" required autoComplete="email" /></label>
    <label>Phone / WhatsApp<input name="phone" type="tel" autoComplete="tel" /></label>
    <label>Area of interest<select name="interest"><option>Automate</option><option>Analyze</option><option>Accelerate</option><option>Software products</option><option>Training and webinars</option><option>Other</option></select></label>
    {consult && <label>Preferred date and time<input name="when" /></label>}
    <label>{consult ? "What would you like to discuss?" : "Message"}<textarea name="message" rows="5" required /></label>
    <input className="hp" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
    <button className="btn" type="submit">{consult ? "Book consultation" : "Send message"}</button>
    <p className={"msg " + s.t} role="status">{s.m}</p></form>);
}
export function Newsletter() {
  const [s, setS] = useState({ t: "", m: "" });
  return (<form className="news" onSubmit={(e) => { e.preventDefault(); send("/api/subscribe", Object.fromEntries(new FormData(e.target)), setS); }}>
    <label className="hp">Leave empty<input name="website" tabIndex="-1" autoComplete="off" /></label>
    <input name="email" type="email" required placeholder="Your email address" aria-label="Email address" />
    <button className="btn" type="submit">Subscribe</button>
    <p className={"msg " + s.t} role="status" style={{ width: "100%" }}>{s.m}</p></form>);
}
