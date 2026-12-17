import Link from "next/link";
import { site, nav } from "../lib/content";
import { wa } from "./Blocks";
export default function Footer() {
  return (<><footer><div className="wrap"><div className="grid g3">
    <div><div className="logo" style={{ color: "#fff" }}>001<b>TechIQ</b></div><p>{site.tagline}</p><p>Registered name: {site.registered}</p></div>
    <div><h4>Explore</h4>{nav.map(([l, h]) => <Link key={h} href={h}>{l}</Link>)}</div>
    <div><h4>Connect</h4><a href={`mailto:${site.email}`}>{site.email}</a>{site.socials.map(s => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}</div>
  </div><p className="copy">© {new Date().getFullYear()} 001TechIQ ({site.registered}). All rights reserved.</p></div></footer>
  {site.whatsapp && <a className="wa" href={wa()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">WhatsApp</a>}</>);
}
