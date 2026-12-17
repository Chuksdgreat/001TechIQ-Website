import { PageTop, wa } from "../../components/Blocks";
import { EnquiryForm } from "../../components/Forms";
import { site } from "../../lib/content";
export const metadata = { title: "Contact Us", description: "Contact 001TechIQ or book a consultation." };
export default function Contact() {
  return (<><PageTop title="Contact Us" text="Send an enquiry, book a consultation or message us on WhatsApp." />
    <section className="sec"><div className="wrap grid g2" style={{ alignItems: "start" }}>
      <div className="card"><h2 style={{ fontSize: "1.5rem", marginBottom: 16 }}>Send an enquiry</h2><EnquiryForm type="contact" />
        <p style={{ marginTop: 20 }}>Email: <a href={`mailto:${site.email}`}><b>{site.email}</b></a></p>
        <p><a className="btn" style={{ marginTop: 12 }} href={wa()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></p></div>
      <div className="card" id="consultation"><h2 style={{ fontSize: "1.5rem", marginBottom: 16 }}>Book a consultation</h2><EnquiryForm type="consultation" /></div>
    </div></section></>);
}
