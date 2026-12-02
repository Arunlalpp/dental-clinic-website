import Link from "next/link";
import { Phone, MessageCircle, CalendarCheck, ArrowUpRight } from "lucide-react";
import { clinic, telHref, waHref } from "@/data/clinic";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";

export default function HowToBook() {
  const channels = [
    { icon: CalendarCheck, t: "Request online", d: "Fill a short form; the clinic confirms your slot.", href: "/contact", cta: "Open form" },
    { icon: MessageCircle, t: "WhatsApp", d: "Message us and we'll reply with available times.", href: waHref(clinic.whatsapp, "Hi, I'd like to book an appointment."), cta: "Chat now" },
    { icon: Phone, t: "Call the clinic", d: `${clinic.hours.label}, closed ${clinic.hours.closedDay}.`, href: telHref(clinic.phonePrimary), cta: clinic.phonePrimary },
  ];
  return (
    <section id="book" aria-label="How to book" className="bg-ink text-paper">
      <div className="mx-auto max-w-edge px-5 py-24 sm:px-8 lg:py-36">
        <Reveal>
          <Eyebrow light>Appointments</Eyebrow>
          <h2 className="mt-5 max-w-3xl text-display-lg font-bold">Booking takes a minute.</h2>
          <p className="mt-4 max-w-xl text-lg text-white/60">
            Pick whichever is easiest. An online request is not a confirmed booking until the clinic replies.
          </p>
        </Reveal>
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {channels.map((c, i) => (
            <Reveal as="li" key={c.t} delay={i * 100}>
              <Link href={c.href} className="group flex h-full flex-col justify-between rounded-2xl border border-white/15 p-7 transition-colors hover:border-pink-400 hover:bg-white/5">
                <c.icon className="text-pink-400" size={28} />
                <div className="mt-12">
                  <h3 className="text-2xl font-bold">{c.t}</h3>
                  <p className="mt-2 text-sm text-white/60">{c.d}</p>
                  <p className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-pink-400">
                    {c.cta} <ArrowUpRight size={16} />
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
