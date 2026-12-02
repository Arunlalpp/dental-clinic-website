import { clinic } from "@/data/clinic";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import Photo from "@/components/ui/Photo";

const promises = [
  { k: "Specialist care", v: "Endodontics, orthodontics, periodontics, implants and oral surgery." },
  { k: "Modern treatment", v: "Digital X-ray (RVG), implants, clear aligners and smile design." },
  { k: "Patient-first", v: "Honest advice and a plan built around your comfort." },
  { k: "One roof", v: "Check-up to complex treatment, with no referrals across town." },
];

/** "What are you delivering?" — answers it in the first scroll. */
export default function Intro() {
  return (
    <section id="about" aria-label="What we deliver" className="mx-auto max-w-edge px-5 py-24 sm:px-8 lg:py-36">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <Eyebrow>What we deliver</Eyebrow>
          <h2 className="mt-5 text-display-md font-bold">
            Complete dental care for the whole family in {clinic.locality}.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ash">
            From a routine check-up to root canals, implants, braces and smile makeovers,
            {" "}{clinic.shortName} brings general dentists and specialists together in one clinic,
            so you get the right treatment from the right expert.
          </p>
          <dl className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {promises.map((p) => (
              <div key={p.k} className="border-t-2 border-ink pt-3">
                <dt className="text-xl font-bold">{p.k}</dt>
                <dd className="mt-1 text-sm text-ash">{p.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={150} className="lg:col-span-6">
          <Photo src="/images/dental/04-dentist-consultation.webp" alt="A dentist consulting with a patient" aspect="aspect-[4/5]" sizes="(max-width:1024px) 100vw, 50vw" />
        </Reveal>
      </div>
    </section>
  );
}
