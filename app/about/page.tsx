import type { Metadata } from "next";
import { clinic } from "@/data/clinic";
import Stats from "@/components/sections/Stats";
import Process from "@/components/sections/Process";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import Photo from "@/components/ui/Photo";
import ClosingCTA from "@/components/ui/ClosingCTA";

export const metadata: Metadata = {
  title: "About",
  description:
    "Carewell — The Dental Experts is a patient-focused dental clinic in Vengara with specialists across endodontics, orthodontics, periodontics, implantology and oral surgery.",
  alternates: { canonical: "/about" },
};

const points = [
  { k: "Specialist", v: "Experienced dental specialists across every discipline" },
  { k: "Advanced", v: "Modern treatments from diagnostics to implants" },
  { k: "Patient-first", v: "Care planned around each patient, gently" },
  { k: "Complete", v: "Comprehensive dental services under one roof" },
];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-edge px-5 pb-20 pt-36 sm:px-8">
        <Eyebrow>About us</Eyebrow>
        <h1 className="mt-6 max-w-5xl text-display-lg font-bold">
          We are on a journey to make dental care <span className="text-pink">simple, honest</span> and gentle.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ash">
          {clinic.name} serves {clinic.locality} and nearby communities with specialists in endodontics,
          orthodontics, periodontics, implantology and oral surgery.
        </p>
        <div className="mt-20 grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {points.map((p, i) => (
            <Reveal key={p.k} delay={i * 80} className="border-t-2 border-ink pt-4">
              <h2 className="text-3xl font-bold">{p.k}</h2>
              <p className="mt-2 text-ash">{p.v}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <div className="mx-auto max-w-edge px-5 pb-20 sm:px-8">
        <Photo src="/images/dental/18-dental-technology.webp" alt="Modern dental technology" aspect="aspect-[4/3] sm:aspect-[21/9]" />
      </div>
      <Stats />
      <Process />
      <ClosingCTA />
    </>
  );
}
