import Link from "next/link";
import { Head, Pillars, Products, Training, Why, Projects, Testimonials, ContactCta, NewsletterBox, wa } from "../components/Blocks";
export default function Home() {
  return (<>
    <section className="hero"><div className="wrap">
      <h1>Technology That Moves Your Business <em>Forward.</em></h1>
      <p className="lead">We help businesses automate operations, unlock insights from data and accelerate digital growth through practical technology solutions.</p>
      <div className="row"><Link className="btn" href="/services">Explore Our Solutions</Link><Link className="btn ghost" href="/contact#consultation">Book a Consultation</Link></div>
    </div></section>
    <section className="sec"><div className="wrap"><Head title="Automate. Analyze. Accelerate." text="Three connected capabilities that cover how a modern business runs, decides and grows." /><Pillars /></div></section>
    <section className="sec soft"><div className="wrap grid g2" style={{ alignItems: "center" }}>
      <div><h2>About 001TechIQ</h2><p className="lead">001TechIQ is a technology and digital solutions company helping individuals, startups, SMEs and established organisations improve efficiency, make informed decisions and achieve digital growth.</p><div className="row"><Link className="btn ghost" href="/about">Learn about us</Link></div></div>
      <Why />
    </div></section>
    <section className="sec"><div className="wrap"><Head title="Featured software products" text="Ready-to-adapt systems for everyday business and organisation needs." /><Products limit={4} /></div></section>
    <section className="sec dark"><div className="wrap"><Head title="Training and webinars" text="Build skills your team can use the next day." tone="dark" /><Training /><div className="row"><Link className="btn" href="/training">See training options</Link></div></div></section>
    <section className="sec"><div className="wrap"><Head title="Why choose 001TechIQ" /><Why /></div></section>
    <section className="sec soft"><div className="wrap"><Head title="Recent projects" text="Project case studies will be added here." /><Projects /></div></section>
    <section className="sec"><div className="wrap"><Head title="What clients say" /><Testimonials /></div></section>
    <ContactCta /><NewsletterBox />
  </>);
}
