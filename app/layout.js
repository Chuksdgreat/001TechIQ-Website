import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { site } from "../lib/content";
export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: "001TechIQ | Automate. Analyze. Accelerate.", template: "%s | 001TechIQ" },
  description: "001TechIQ helps businesses automate operations, unlock insights from data and accelerate digital growth through practical technology solutions.",
  openGraph: { title: "001TechIQ", description: site.tagline, type: "website", siteName: "001TechIQ" },
};
export default function RootLayout({ children }) {
  const ld = { "@context": "https://schema.org", "@type": "Organization", name: "001TechIQ", legalName: site.registered, founder: { "@type": "Person", name: site.founder }, url: site.url, slogan: site.tagline };
  return (<html lang="en"><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <Header /><main>{children}</main><Footer /></body></html>);
}
