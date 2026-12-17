"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "../lib/content";
export default function Header() {
  const [open, setOpen] = useState(false); const path = usePathname();
  return (<header className="top"><div className="wrap bar">
    <Link href="/" className="logo" aria-label="001TechIQ home">001<b>TechIQ</b></Link>
    <button className="burger" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
    <nav id="nav" className={"main" + (open ? " open" : "")} aria-label="Main">
      {nav.map(([l, h]) => <Link key={h} href={h} className={path === h ? "on" : ""} onClick={() => setOpen(false)}>{l}</Link>)}
    </nav></div></header>);
}
