import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { clinic } from "@/data/clinic";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";

export default function Hero() {
  return (
    <section id="home" aria-label="Introduction" className="mx-auto flex min-h-[92svh] max-w-edge flex-col justify-end px-5 pb-16 pt-36 sm:px-8 lg:pb-24">
      <Reveal>
        <Eyebrow>{clinic.tagline} · {clinic.locality}, Kerala</Eyebrow>
      </Reveal>
      <Reveal delay={100}>
        <h1 className="mt-6 text-display-xl font-bold">
          Dentistry,
          <br />
          done with <span className="text-pink">care.</span>
        </h1>
      </Reveal>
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
    </section>
  );
}
