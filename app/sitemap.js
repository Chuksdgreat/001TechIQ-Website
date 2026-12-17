import { nav, site } from "../lib/content";
export default function sitemap() { return nav.map(([, h]) => ({ url: site.url + (h === "/" ? "" : h), lastModified: new Date() })); }
