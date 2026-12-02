import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { treatments } from "@/data/treatments";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";

const featuredIds = ["root-canal", "implants", "orthodontic"];

export default function FeaturedTreatments() {
  const featured = treatments.filter((t) => featuredIds.some((id) => t.id.startsWith(id))).slice(0, 3);
  const list = featured.length === 3 ? featured : treatments.slice(0, 3);

  return (
    <section id="treatments" aria-label="Featured treatments" className="mx-auto max-w-edge px-5 py-24 sm:px-8 lg:py-36">
      <Reveal>
        <Eyebrow>Featured care</Eyebrow>
        <h2 className="mt-5 max-w-4xl text-display-lg font-bold">
          Before smiles, comes <span className="text-pink">care.</span>
        </h2>
        <p className="mt-4 max-w-xl text-lg text-ash">
          Diagnosis. Planning. Treatment. Every step explained honestly.
        </p>
      </Reveal>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {list.map((t, i) => (
          <Reveal key={t.id} delay={i * 120}>
            <Link
              href="/treatments"
              className="group flex h-full min-h-[22rem] flex-col justify-between rounded-2xl border border-ink/10 bg-white p-7 transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-paper"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-sm text-pink group-hover:text-pink-400">{t.index}</span>
                <ArrowUpRight className="transition-transform duration-500 group-hover:rotate-45" />
              </div>
              <div>
                <p className="font-mono text-eyebrow uppercase text-ash">{t.category}</p>
                <h3 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">{t.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-ash group-hover:text-white/70">{t.blurb}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12">
        <Link href="/treatments" className="group inline-flex items-center gap-2 border-b border-ink pb-1 font-medium hover:border-pink hover:text-pink">
          All {treatments.length} treatments
          <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </Reveal>
    </section>
  );
}
