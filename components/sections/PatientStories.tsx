import { testimonials, beforeAfterCases } from "@/data/testimonials";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import { Star } from "lucide-react";

/**
 * Past patients & results. Renders ONLY real, clinic-supplied content from
 * data/testimonials.ts — never invented. Until that data exists it shows an
 * honest placeholder.
 */
export default function PatientStories() {
  const hasContent = testimonials.length > 0 || beforeAfterCases.length > 0;
  return (
    <section id="results" aria-label="Patient stories and results" className="mx-auto max-w-edge px-5 py-24 sm:px-8 lg:py-36">
      <Reveal>
        <Eyebrow>Patients &amp; results</Eyebrow>
        <h2 className="mt-5 max-w-4xl text-display-lg font-bold">Smiles we&apos;ve cared for.</h2>
      </Reveal>

      {hasContent ? (
        <div className="mt-14 space-y-14">
          {testimonials.length > 0 && (
            <ul className="grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <li key={t.id} className="rounded-2xl border border-ink/10 bg-white p-7">
                  <div className="flex gap-1 text-pink" aria-label={`${t.rating} out of 5`}>
                    {Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <blockquote className="mt-4 text-lg leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
                  <p className="mt-6 text-sm text-ash">{t.name} · {t.location}</p>
                </li>
              ))}
            </ul>
          )}
          {beforeAfterCases.length > 0 && (
            <ul className="grid gap-6 md:grid-cols-2">
              {beforeAfterCases.map((c) => (
                <li key={c.id}>
                  <p className="mb-3 font-mono text-eyebrow uppercase text-ash">{c.label}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.before} alt={`${c.label} before`} className="aspect-square rounded-xl object-cover" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.after} alt={`${c.label} after`} className="aspect-square rounded-xl object-cover" />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <Reveal delay={100} className="mt-14 grid gap-6 md:grid-cols-3">
          {["Patient reviews", "Before & after cases", "Treatment case studies"].map((t) => (
            <div key={t} className="rounded-2xl border border-dashed border-ink/25 p-7">
              <p className="font-mono text-eyebrow uppercase text-pink-deep">Coming soon</p>
              <h3 className="mt-6 text-2xl font-bold">{t}</h3>
              <p className="mt-2 text-sm text-ash">Shared here with each patient&apos;s consent.</p>
            </div>
          ))}
        </Reveal>
      )}
    </section>
  );
}
