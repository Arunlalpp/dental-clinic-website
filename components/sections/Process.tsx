import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";

const steps = [
  { n: "01", t: "Consultation", d: "We listen, examine, and explain your options honestly." },
  { n: "02", t: "Personalised plan", d: "A treatment plan shaped around your needs and comfort." },
  { n: "03", t: "Confident smile", d: "Precise care that gets you smiling with confidence." },
];

export default function Process() {
  return (
    <section aria-label="Your journey" className="mx-auto max-w-edge px-5 py-24 sm:px-8 lg:py-36">
      <Reveal>
        <Eyebrow>How it works</Eyebrow>
        <h2 className="mt-5 max-w-3xl text-display-lg font-bold">A simple path to better care.</h2>
      </Reveal>
      <ol className="mt-16 grid gap-10 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal as="li" key={s.n} delay={i * 120} className="border-t-2 border-ink pt-6">
            <span className="font-mono text-sm text-pink-deep">{s.n}</span>
            <h3 className="mt-4 text-3xl font-bold">{s.t}</h3>
            <p className="mt-3 text-ash">{s.d}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
