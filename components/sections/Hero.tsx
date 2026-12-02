import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { clinic } from "@/data/clinic";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import Photo from "@/components/ui/Photo";

export default function Hero() {
  return (
    <section id="home" aria-label="Introduction" className="mx-auto flex max-w-edge flex-col px-5 pb-16 pt-32 sm:px-8 sm:pt-40 lg:pb-24">
      <Reveal>
        <Eyebrow>{clinic.tagline} · {clinic.locality}, Kerala</Eyebrow>
      </Reveal>
      <h1 className="mt-6 text-display-xl font-bold">
        <span className="line-mask"><span>Dentistry,</span></span>
        <span className="line-mask"><span style={{ "--d": "120ms" } as React.CSSProperties}>done with <span className="text-pink">care.</span></span></span>
      </h1>
      <div className="mt-12 grid items-end gap-8 md:grid-cols-12">
        <Reveal delay={250} className="md:col-span-6">
          <p className="max-w-xl text-lg leading-relaxed text-ash sm:text-xl">
            {clinic.name} is a patient-focused dental clinic with specialists in root canal, implants,
            orthodontics, cosmetic and paediatric care, all under one roof.
          </p>
        </Reveal>
        <Reveal delay={350} className="md:col-span-6 md:justify-self-end">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 font-medium text-white transition-colors hover:bg-pink"
          >
            LET&apos;S TALK
            <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </div>
      <Reveal delay={450} className="mt-14">
        <Photo src="/images/dental/01-hero-clinic.webp" alt="A modern dental treatment room with a dentist" aspect="aspect-[4/3] sm:aspect-[21/9]" priority />
      </Reveal>
    </section>
  );
}
