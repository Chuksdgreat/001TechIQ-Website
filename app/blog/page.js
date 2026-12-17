import Link from "next/link";
import { PageTop, Posts, NewsletterBox } from "../../components/Blocks";
export const metadata = { title: "Blog and Insights", description: "Practical articles on automation, data and digital growth." };
export default function Page() {
  return (<><PageTop title="Blog and Insights" text="Practical articles on automation, data and digital growth." /><section className="sec"><div className="wrap"><Posts /></div></section><NewsletterBox /></>);
}
