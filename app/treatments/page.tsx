import type { Metadata } from "next";
import { treatments } from "@/data/treatments";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import ClosingCTA from "@/components/ui/ClosingCTA";

export const metadata: Metadata = {
  title: "Treatments",
  description:
    "Root canal, implants, orthodontics, cosmetic dentistry, veneers, dentures, aligners and more at Carewell — The Dental Experts, Vengara.",
  alternates: { canonical: "/treatments" },
};

export default function TreatmentsPage() {
  return (
    <>
      <section className="mx-auto max-w-edge px-5 pb-24 pt-36 sm:px-8">
        <Eyebrow>Treatments</Eyebrow>
        <h1 className="mt-6 text-display-lg font-bold">
          Everything your smile <span className="text-pink">needs.</span>
        </h1>
        <ul className="mt-16">
          {treatments.map((t, i) => (
            <Reveal as="li" key={t.id} delay={(i % 4) * 50} className="grid gap-3 border-t border-ink/15 py-7 last:border-b md:grid-cols-12 md:items-baseline md:gap-6">
              <span className="font-mono text-sm text-pink-deep md:col-span-1">{t.index}</span>
              <h2 className="text-2xl font-bold sm:text-3xl md:col-span-5">{t.title}</h2>
              <p className="text-ash md:col-span-4">{t.blurb}</p>
              <span className="font-mono text-eyebrow uppercase text-ash md:col-span-2 md:text-right">{t.category}</span>
            </Reveal>
          ))}
        </ul>
      </section>
      <ClosingCTA />
    </>
  );
}
