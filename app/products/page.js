import Link from "next/link";
import { PageTop, Products, ContactCta } from "../../components/Blocks";
export const metadata = { title: "Products", description: "Software products for invoicing, inventory, church administration and business management." };
export default function Page() {
  return (<><PageTop title="Products" text="Software products for invoicing, inventory, church administration and business management." /><section className="sec"><div className="wrap"><Products /></div></section><ContactCta /></>);
}
