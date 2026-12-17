// ALL EDITABLE CONTENT LIVES HERE. Items marked PLACEHOLDER must be replaced with real information.
export const site = {
  name: "001TechIQ",
  registered: "D001TechIQ",
  founder: "Abel Charles",
  tagline: "Automate. Analyze. Accelerate.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@example.com",
  socials: [ // PLACEHOLDER: replace "#" with real profile URLs
    { label: "LinkedIn", href: "#" }, { label: "X (Twitter)", href: "#" },
    { label: "Instagram", href: "#" }, { label: "Facebook", href: "#" }, { label: "YouTube", href: "#" },
  ],
};
export const nav = [
  ["Home", "/"], ["About", "/about"], ["Services", "/services"], ["Products", "/products"],
  ["Training", "/training"], ["Portfolio", "/portfolio"], ["Insights", "/blog"], ["Contact", "/contact"],
];
export const pillars = [
  { id: "automate", name: "Automate", blurb: "Remove repetitive work and run your operations on dependable systems.",
    items: ["AI solutions and implementation", "Business process automation", "Custom business management systems", "Workflow automation", "Digital transformation solutions"] },
  { id: "analyze", name: "Analyze", blurb: "Turn the data you already have into decisions you can defend.",
    items: ["Data analytics and business intelligence", "Power BI dashboards and reporting", "Excel and SQL solutions", "Business data analysis", "Data analytics training and professional development"] },
  { id: "accelerate", name: "Accelerate", blurb: "Build a strong online presence and grow with a clear digital plan.",
    items: ["Website development", "Landing page design", "Digital marketing", "Online business presence", "Digital growth strategies"] },
];
export const products = [
  { slug: "invoice-quotation", image: "/products/invoice-quotation.svg", name: "Invoice & Quotation Generator", blurb: "Create, send and track professional invoices and quotations.",
    features: ["Branded invoice and quotation templates", "Client and item records", "Payment status tracking", "PDF export"] },
  { slug: "inventory", image: "/products/inventory.svg", name: "Inventory Management System", blurb: "Know what you have, what is moving and what needs restocking.",
    features: ["Stock in and stock out records", "Low-stock alerts", "Supplier and product records", "Stock reports"] },
  { slug: "church", image: "/products/church.svg", name: "Church Management System", blurb: "Organise members, attendance, giving and communication in one place.",
    features: ["Member and family records", "Attendance tracking", "Giving and finance records", "Groups, events and messaging"] },
  { slug: "business", image: "/products/business.svg", name: "Business Management System", blurb: "One system for sales, customers, finance and day-to-day operations.",
    features: ["Customer and sales records", "Expense and income tracking", "Staff and role access", "Dashboards and reports"] },
];
// NOTE: feature lists above are proposed descriptions. Edit them to match what each product actually does.
export const training = [
  { name: "Data analytics training", text: "Practical Excel, SQL and Power BI skills for working with real business data." },
  { name: "AI automation training", text: "Learn to apply AI tools and automation to everyday business workflows." },
  { name: "Corporate technology training", text: "Tailored sessions for teams adopting new tools, systems and ways of working." },
  { name: "Webinars", text: "Live sessions on analytics, automation and digital growth. Schedule: PLACEHOLDER." },
];
export const why = [
  ["Practical by design", "We recommend technology that fits your size, budget and goals."],
  ["Three disciplines, one team", "Automation, analytics and digital growth work together, so you do not manage separate vendors."],
  ["Built around your process", "We start with how your business works, then build or configure the right solution."],
  ["Skills transfer", "Training is part of what we offer, so your team can own what we deliver."],
];
export const projects = Array.from({ length: 3 }, (_, i) => ({ // PLACEHOLDER: replace with real projects
  title: `Project title ${i + 1} (placeholder)`, category: ["Automate", "Analyze", "Accelerate"][i],
  text: "Describe the client problem, what 001TechIQ built and the outcome. Add only verified results.",
}));
export const testimonials = [ // PLACEHOLDER: add real, permitted testimonials only. Leave empty to hide section content.
  { quote: "Testimonial placeholder. Replace with a real client quote.", name: "Client name", role: "Role, Company" },
];
export const posts = Array.from({ length: 3 }, (_, i) => ({ // PLACEHOLDER
  title: ["How to decide what to automate first", "From spreadsheet to dashboard: a starting guide", "What a small business website needs"][i],
  text: "Article coming soon.", date: "Coming soon",
}));
