import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { treatments } from "@/data/treatments";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";

/** Every service the clinic offers, visible on the home page. */
export default function Services() {
  return (
    <section id="treatments" aria-label="Our services" className="border-t border-ink/10 bg-band">
      <div className="mx-auto max-w-edge px-5 py-24 sm:px-8 lg:py-36">
        <Reveal>
          <Eyebrow>Our services</Eyebrow>
          <h2 className="mt-5 max-w-4xl text-display-lg font-bold">
            {treatments.length} treatments, <span className="text-pink">one clinic.</span>
          </h2>
        </Reveal>
        <ul className="mt-14 grid border-l border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((t, i) => (
            <Reveal as="li" key={t.id} delay={(i % 3) * 80} className="border-b border-r border-ink/15">
              <Link href="/treatments" className="group block h-full p-6 transition-colors duration-300 hover:bg-ink hover:text-paper sm:p-7">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-sm text-pink-deep group-hover:text-pink-400">{t.index}</span>
                  <ArrowUpRight size={18} className="text-ash transition-transform duration-300 group-hover:rotate-45 group-hover:text-paper" />
                </div>
                <h3 className="mt-6 text-2xl font-bold leading-tight">{t.title}</h3>
                <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ash">{t.category}</p>
                <p className="mt-4 text-sm leading-relaxed text-ash group-hover:text-white/70">{t.blurb}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
