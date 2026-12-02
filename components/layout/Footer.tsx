import Link from "next/link";
import { clinic, telHref, waHref } from "@/data/clinic";
import { navLinks } from "@/lib/constants/nav";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-edge px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-bold tracking-tight">
              {clinic.shortName}<span className="text-pink-400">.</span>
            </p>
            <p className="mt-2 text-white/60">{clinic.tagline}</p>
          </div>
          <address className="not-italic md:col-span-4">
            <p className="font-mono text-eyebrow uppercase text-white/40">Office</p>
            <p className="mt-4 leading-relaxed text-white/80">
              {clinic.address.line1}, {clinic.address.area}<br />
              {clinic.address.region}, India
            </p>
            <p className="mt-4 space-y-1 text-white/80">
              <a href={telHref(clinic.phonePrimary)} className="block hover:text-pink-400">{clinic.phonePrimary}</a>
              <a href={`mailto:${clinic.email}`} className="block hover:text-pink-400">{clinic.email}</a>
            </p>
            <p className="mt-4 text-sm text-white/50">
              {clinic.hours.label} · Closed {clinic.hours.closedDay}
            </p>
          </address>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="font-mono text-eyebrow uppercase text-white/40">Explore</p>
            <ul className="mt-4 space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/80 hover:text-pink-400">{l.label}</Link>
                </li>
              ))}
              <li><a href={waHref(clinic.whatsapp)} className="text-white/80 hover:text-pink-400">WhatsApp</a></li>
              <li><a href={clinic.social.instagram} className="text-white/80 hover:text-pink-400">Instagram</a></li>
              <li><a href={clinic.social.facebook} className="text-white/80 hover:text-pink-400">Facebook</a></li>
            </ul>
          </nav>
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-2 border-t border-white/10 pt-6 text-xs text-white/40">
          <span>© {new Date().getFullYear()} {clinic.name}. All rights reserved.</span>
          <a href={clinic.maps.directionsUrl} className="hover:text-white">Get directions</a>
        </div>
      </div>
    </footer>
  );
}
