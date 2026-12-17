import Link from "next/link";
import { PageTop, Pillars, ContactCta } from "../../components/Blocks";
export const metadata = { title: "Services", description: "Practical solutions across automation, analytics and digital growth." };
export default function Page() {
  return (<><PageTop title="Services" text="Practical solutions across automation, analytics and digital growth." /><section className="sec"><div className="wrap"><Pillars detail /></div></section><ContactCta /></>);
}
