import { doctors } from "@/data/doctors";
import { treatments } from "@/data/treatments";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";

// Only figures derived from real data — no invented patient/years counts.
const stats = [
  { n: treatments.length, label: "Treatments" },
  { n: doctors.length, label: "Dentists & specialists" },
  { n: 6, label: "Days a week" },
];

export default function Stats() {
  return (
    <section aria-label="At a glance" className="border-y border-ink/10">
      <div className="mx-auto grid max-w-edge grid-cols-3 divide-x divide-ink/10 px-0 sm:px-8">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 100} className="px-4 py-10 text-center sm:py-14">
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
