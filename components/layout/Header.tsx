"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { clinic, telHref, waHref } from "@/data/clinic";
import { navLinks } from "@/lib/constants/nav";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 120);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 bg-paper/85 backdrop-blur transition-transform duration-500 ease-premium ${hidden && !open ? "-translate-y-full" : ""}`}>
        <div aria-hidden className="scroll-progress absolute inset-x-0 bottom-0 h-[2px] bg-pink" />
        <div className="mx-auto flex max-w-edge items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="font-display text-xl font-bold tracking-tight">
            {clinic.shortName}<span className="text-pink">.</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link
              href="/contact"
              className="hidden rounded-full border border-ink px-5 py-2 text-sm transition-colors hover:bg-ink hover:text-white sm:inline-block"
            >
              Book appointment
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="font-mono text-xs uppercase tracking-[0.22em] hover:text-pink"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-[60] flex flex-col bg-ink text-paper transition-[clip-path] duration-700 ease-premium ${
          open ? "[clip-path:inset(0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <div className="mx-auto flex w-full max-w-edge items-center justify-between px-5 py-4 sm:px-8">
          <span className="font-display text-xl font-bold">
            {clinic.shortName}<span className="text-pink-400">.</span>
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] hover:text-pink-400"
            tabIndex={open ? 0 : -1}
          >
            Close <X size={16} />
          </button>
        </div>
        <nav className="mx-auto flex w-full max-w-edge flex-1 flex-col justify-center px-5 sm:px-8">
          <ul>
            {navLinks.map((l, i) => (
              <li key={l.href} className="border-b border-white/10">
                <Link
                  href={l.href}
                  tabIndex={open ? 0 : -1}
                  className="group flex items-baseline gap-5 py-3 font-display text-[clamp(2.25rem,7vw,5.5rem)] font-semibold leading-none tracking-tight transition-colors hover:text-pink-400"
                >
                  <span className="font-mono text-xs text-white/40">0{i + 1}</span>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mx-auto flex w-full max-w-edge flex-wrap gap-x-8 gap-y-2 px-5 py-6 text-sm text-white/70 sm:px-8">
          <a href={telHref(clinic.phonePrimary)} tabIndex={open ? 0 : -1} className="hover:text-white">{clinic.phonePrimary}</a>
          <a href={waHref(clinic.whatsapp)} tabIndex={open ? 0 : -1} className="hover:text-white">WhatsApp</a>
          <a href={clinic.social.instagram} tabIndex={open ? 0 : -1} className="hover:text-white">Instagram</a>
          <a href={clinic.social.facebook} tabIndex={open ? 0 : -1} className="hover:text-white">Facebook</a>
        </div>
      </div>
    </>
  );
}
