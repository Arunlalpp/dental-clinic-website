import { doctors } from "@/data/doctors";
import { treatments } from "@/data/treatments";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";

// Only figures derived from real data — no invented patient/years counts.
const stats = [
  { n: treatments.length, label: "Treatments" },
  { n: doctors.length, label: "Team doctors" },
  { n: doctors.filter((d) => d.qualification === "MDS").length, label: "MDS specialists" },
  { n: 6, label: "Days a week" },
];

export default function Stats() {
  return (
    <section aria-label="At a glance" className="border-y border-ink/10">
      <div className="mx-auto grid max-w-edge grid-cols-2 divide-ink/10 px-0 sm:grid-cols-4 sm:divide-x sm:px-8">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 100} className="border-b border-ink/10 px-4 py-8 text-center sm:border-b-0 sm:py-14">
            <p className="font-display text-5xl font-bold tracking-tight sm:text-7xl">
              <CountUp to={s.n} />
            </p>
            <p className="mt-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ash sm:text-eyebrow">
              {s.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
