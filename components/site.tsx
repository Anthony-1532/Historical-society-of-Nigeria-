"use client";
import Link from "next/link";
import { useState } from "react";
const links = [
  ["About", "/about"],
  ["Council", "/council"],
  ["Constitution", "/constitution"],
  ["Membership", "/membership"],
  ["Fellows", "/fellows"],
  ["Publications", "/publications"],
  ["Events", "/events"],
  ["News", "/news"],
  ["Videos", "/videos"],
  ["Downloads", "/downloads"],
  ["Gallery", "/gallery"],
  ["Donate", "/donate"],
  ["Contact", "/contact"],
];
export function Header() {
  const [open, setOpen] = useState(false);
  return <>
    <div className="top"><div className="wrap topin"><span>THE HOME OF HISTORICAL SCHOLARSHIP IN NIGERIA</span><span>EST. 1955 · IBADAN, NIGERIA</span></div></div>
    <header className="header"><div className="wrap nav">
      <Link className="brand" href="/"><span className="seal">HSN</span><span><b>HISTORICAL SOCIETY</b><small>OF NIGERIA</small></span></Link>
      <button className="menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">☰</button>
      <nav className={open ? "links show" : "links"}>{links.map(([name, url]) => <Link key={url} href={url} onClick={() => setOpen(false)}>{name}</Link>)}<Link className="navcta" href="/membership">Become a member ↗</Link></nav>
    </div></header>
  </>;
}
export function Footer() {
  return <footer className="footer"><div className="wrap footgrid">
    <div><Link className="brand light" href="/"><span className="seal">HSN</span><span><b>HISTORICAL SOCIETY</b><small>OF NIGERIA</small></span></Link><p>Preserving the past. Enriching the present. Informing the future.</p></div>
    <div><h4>Explore</h4>{links.slice(0, 8).map(([name, url]) => <Link key={url} href={url}>{name}</Link>)}</div>
    <div><h4>Connect</h4><Link href="/contact">Contact the Society</Link><Link href="/membership">Membership enquiries</Link><a href="https://www.historicalsocietynigeria.org.ng" target="_blank" rel="noreferrer">Legacy website</a></div>
  </div><div className="wrap copyright">© {new Date().getFullYear()} Historical Society of Nigeria <span>Scholarship · Dialogue · Historical Memory</span></div></footer>;
}
