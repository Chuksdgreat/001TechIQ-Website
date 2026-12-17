import Link from "next/link";
import { PageTop, Head, Training, NewsletterBox } from "../../components/Blocks";
export const metadata = { title: "Training and Webinars", description: "Data analytics, AI automation and corporate technology training." };
export default function Page() {
  return (<><PageTop title="Training and Webinars" text="Data analytics, AI automation and corporate technology training." /><section className="sec"><div className="wrap"><Training /><div className="row"><Link className="btn" href="/contact#consultation">Enquire about training</Link></div></div></section><section className="sec soft"><div className="wrap"><Head title="Upcoming webinars" text="No dates published yet. Add webinar dates and registration links in lib/content.js." /></div></section><NewsletterBox /></>);
}
