"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowUpRight, BookOpen, ChevronDown, Menu, X } from "lucide-react";

const primaryLinks = [
  ["About", "/about"],
  ["Council", "/council"],
  ["Publications", "/publications"],
  ["Events", "/events"],
  ["Membership", "/membership"],
  ["Contact", "/contact"],
];
const resourceLinks = [
  ["News archive", "/news"], ["Fellows", "/fellows"], ["Constitution", "/constitution"],
  ["Books", "/books"], ["Journal archive", "/journals"], ["Downloads", "/downloads"],
  ["Videos", "/videos"], ["Gallery", "/gallery"], ["Donate", "/donate"],
];

function Brand({ light = false }: { light?: boolean }) {
  return <Link className={light ? "brand brand-light" : "brand"} href="/" aria-label="Historical Society of Nigeria home">
    <span className="brand-mark" aria-hidden="true"><span>HSN</span><i /></span>
    <span className="brand-wordmark"><b>HISTORICAL SOCIETY</b><small>OF NIGERIA</small></span>
  </Link>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  return <>
    <div className="utility-bar"><div className="wrap utility-inner">
      <span>THE HOME OF HISTORICAL SCHOLARSHIP IN NIGERIA</span>
      <span>ESTABLISHED 1955 <i /> IBADAN, NIGERIA</span>
    </div></div>
    <header className="site-header">
      <div className="wrap header-inner">
        <Brand />
        <button className="mobile-menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={open ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          {primaryLinks.map(([name, url]) => <Link key={url} href={url} onClick={() => setOpen(false)}>{name}</Link>)}
          <details className="resources-menu">
            <summary>Resources <ChevronDown size={13} strokeWidth={1.8} /></summary>
            <div className="resources-panel">{resourceLinks.map(([name, url]) => <Link key={url} href={url} onClick={() => setOpen(false)}>{name}<ArrowUpRight size={13} /></Link>)}</div>
          </details>
          <Link className="header-cta" href="/membership" onClick={() => setOpen(false)}>Join the Society <ArrowUpRight size={14} /></Link>
        </nav>
      </div>
    </header>
  </>;
}

export function Footer() {
  return <footer className="site-footer">
    <div className="wrap footer-main">
      <div className="footer-about">
        <Brand light />
        <p>A national community advancing historical research, teaching, publication and public understanding of Nigeria's past.</p>
        <span className="footer-established">A scholarly society since 1955</span>
      </div>
      <div className="footer-column"><h4>THE SOCIETY</h4><Link href="/about">About HSN</Link><Link href="/council">Council</Link><Link href="/membership">Membership</Link><Link href="/fellows">Fellows</Link><Link href="/constitution">Constitution</Link></div>
      <div className="footer-column"><h4>KNOWLEDGE</h4><Link href="/publications">Publications</Link><Link href="/books">Books</Link><Link href="/journals">Journal archive</Link><Link href="/news">News</Link><Link href="/downloads">Downloads</Link></div>
      <div className="footer-column"><h4>CONNECT</h4><Link href="/events">Events & conferences</Link><Link href="/gallery">Gallery</Link><Link href="/videos">Videos</Link><Link href="/donate">Support the Society</Link><Link href="/contact">Contact</Link></div>
    </div>
    <div className="footer-bottom"><div className="wrap footer-bottom-inner"><span>© {new Date().getFullYear()} Historical Society of Nigeria</span><span>Scholarship · Dialogue · Historical Memory</span><a href="https://www.historicalsocietynigeria.org.ng" target="_blank" rel="noreferrer">Legacy website <ArrowUpRight size={12} /></a></div></div>
  </footer>;
}