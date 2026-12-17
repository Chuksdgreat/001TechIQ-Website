import Link from "next/link";
import { PageTop, Head, Pillars, Why, ContactCta } from "../../components/Blocks";
export const metadata = { title: "About Us", description: "Technology and digital solutions for individuals, startups, SMEs and established organisations." };
export default function Page() {
  return (<><PageTop title="About Us" text="Technology and digital solutions for individuals, startups, SMEs and established organisations." /><section className="sec"><div className="wrap grid g2"><div><h2>Who we are</h2><p className="lead">001TechIQ (registered as D001TechIQ) was founded by Abel Charles to make technology practical, useful and accessible. We work across automation, analytics and digital growth so clients can improve efficiency, decide with confidence and grow online.</p><div style={{ marginTop: 28 }}>
<h3 style={{ fontSize: "1.35rem", color: "var(--b)" }}>Our Story</h3>
<p className="lead">001TechIQ was founded on the belief that technology should be a practical tool for solving problems, improving productivity and creating opportunities.</p>
<p className="lead">We are a technology solutions and training company committed to helping businesses operate smarter and individuals develop relevant digital skills.</p>
<p className="lead">Through business automation, data analytics, business intelligence, digital solutions and professional training, we bridge the gap between technology and real-world needs.</p>
<p className="lead">Our approach is built around three pillars: Automate. Analyze. Accelerate.</p>
<h3 style={{ fontSize: "1.35rem", color: "var(--b)", marginTop: 32 }}>Our Mission</h3>
<p className="lead">To empower businesses and individuals with innovative technology solutions, actionable data insights and practical digital skills that improve productivity, drive growth and create meaningful impact.</p>
<h3 style={{ fontSize: "1.35rem", color: "var(--b)", marginTop: 32 }}>Our Vision</h3>
<p className="lead">To become a recognised technology solutions and training brand, empowering businesses and individuals across Africa and beyond to thrive in a technology-driven world.</p>
<h3 style={{ fontSize: "1.35rem", color: "var(--b)", marginTop: 32 }}>Our Core Values</h3>
<ul className="ul" style={{ marginTop: 10 }}>
<li><b>Innovation</b> – Embracing technology and creative thinking to solve real-world problems.</li>
<li><b>Excellence</b> – Delivering quality solutions, services and training.</li>
<li><b>Integrity</b> – Building relationships through honesty, transparency and accountability.</li>
<li><b>Continuous Learning</b> – Staying updated, improving our expertise and sharing knowledge.</li>
<li><b>Impact</b> – Creating meaningful value for businesses, individuals and communities.</li>
</ul>
</div></div><div className="card"><h3>Our approach</h3><p>Understand the business, choose the right tool, deliver clearly and transfer skills to your team.</p></div></div></section><section className="sec soft"><div className="wrap"><Head title="Three pillars" /><Pillars /></div></section><section className="sec"><div className="wrap"><Head title="Why choose 001TechIQ" /><Why /></div></section><ContactCta /></>);
}

