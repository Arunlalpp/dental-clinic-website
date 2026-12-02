import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { clinic, waHref } from "@/data/clinic";
import Reveal from "./Reveal";

/** "So, interested? We're ready!" band. */
export default function ClosingCTA() {
  return (
    <section aria-label="Book an appointment" className="bg-pink text-white">
      <div className="mx-auto max-w-edge px-5 py-24 sm:px-8 lg:py-36">
        <Reveal>
          <h2 className="text-display-xl font-bold">
            So, interested?
            <br />
            <span className="text-pink-100">We&apos;re ready!</span>
          </h2>
        </Reveal>
        <Reveal delay={150} className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 font-medium text-white transition-colors hover:bg-white hover:text-ink"
          >
            Book an appointment
            <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <a
            href={waHref(clinic.whatsapp, "Hi, I'd like to book an appointment.")}
            className="inline-flex items-center rounded-full border border-white px-8 py-4 font-medium transition-colors hover:bg-white hover:text-ink"
          >
            WhatsApp us
          </a>
        </Reveal>
      </div>
    </section>
  );
}
