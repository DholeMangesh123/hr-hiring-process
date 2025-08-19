"use client";
import Link from "next/link";
import { useState } from "react";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-ink-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight text-ink-900 no-underline">Hiring Process</Link>
        <nav className="hidden md:flex gap-6 text-ink-800">
          <Link href="/">Home</Link>
          <Link href="/roles">Roles</Link>
          <Link href="/phases">Phases</Link>
          <Link href="/resources">Resources</Link>
          <Link href="/policies">Policies</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/glossary">Glossary</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <button aria-label="Toggle menu" className="md:hidden rounded-lg border border-ink-300 px-3 py-2" onClick={()=>setOpen(!open)}>
          Menu
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-ink-100">
          <nav className="px-4 py-3 grid grid-cols-2 gap-3">
            <Link href="/" onClick={()=>setOpen(false)}>Home</Link>
            <Link href="/roles" onClick={()=>setOpen(false)}>Roles</Link>
            <Link href="/phases" onClick={()=>setOpen(false)}>Phases</Link>
            <Link href="/resources" onClick={()=>setOpen(false)}>Resources</Link>
            <Link href="/policies" onClick={()=>setOpen(false)}>Policies</Link>
            <Link href="/faq" onClick={()=>setOpen(false)}>FAQ</Link>
            <Link href="/glossary" onClick={()=>setOpen(false)}>Glossary</Link>
            <Link href="/contact" onClick={()=>setOpen(false)}>Contact</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
