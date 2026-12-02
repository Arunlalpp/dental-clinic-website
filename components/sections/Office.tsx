import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { clinic, telHref } from "@/data/clinic";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";

export default function Office() {
  const rows = [
    { icon: MapPin, text: `${clinic.address.line1}, ${clinic.address.area}, ${clinic.address.region}`, href: clinic.maps.directionsUrl },
    { icon: Phone, text: clinic.phonePrimary, href: telHref(clinic.phonePrimary) },
    { icon: Mail, text: clinic.email, href: `mailto:${clinic.email}` },
    { icon: Clock, text: `${clinic.hours.label} · Closed ${clinic.hours.closedDay}` },
  ];
  return (
    <section id="office" aria-label="Visit us" className="mx-auto max-w-edge px-5 py-24 sm:px-8 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <Eyebrow>Office</Eyebrow>
          <h2 className="mt-5 text-display-md font-bold">Visit us in {clinic.locality}.</h2>
        </Reveal>
        <ul className="lg:col-span-7">
          {rows.map(({ icon: Icon, text, href }, i) => (
            <Reveal as="li" key={text} delay={i * 80} className="border-t border-ink/15 py-5 last:border-b">
              {href ? (
                <a href={href} className="group flex items-center gap-4 text-xl hover:text-pink sm:text-2xl">
                  <Icon size={20} className="shrink-0 text-pink" /> <span className="break-words">{text}</span>
                </a>
              ) : (
                <p className="flex items-center gap-4 text-xl sm:text-2xl">
                  <Icon size={20} className="shrink-0 text-pink" /> {text}
                </p>
              )}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
