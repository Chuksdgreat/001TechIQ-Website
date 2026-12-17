import Link from "next/link";
import { PageTop, Projects, ContactCta } from "../../components/Blocks";
export const metadata = { title: "Portfolio and Projects", description: "Selected work across automation, analytics and digital growth." };
export default function Page() {
  return (<><PageTop title="Portfolio and Projects" text="Selected work across automation, analytics and digital growth." /><section className="sec"><div className="wrap"><Projects /></div></section><ContactCta /></>);
}
