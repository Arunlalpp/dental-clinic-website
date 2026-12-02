import Link from "next/link";
import { doctors } from "@/data/doctors";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import Photo from "@/components/ui/Photo";

/** Text-only roster — the "partners & contributors" slot of the reference layout. */
export default function TeamList({ preview = false }: { preview?: boolean }) {
  const list = preview ? doctors.slice(0, 6) : doctors;
  return (
    <section id="team" aria-label="Our team" className="border-t border-ink/10 bg-band">
      <div className="mx-auto max-w-edge px-5 py-24 sm:px-8 lg:py-36">
        {preview && (
          <Reveal className="mb-16">
            <Photo src="/images/dental/16-dental-team.webp" alt="The Carewell dental team at reception" aspect="aspect-[4/3] sm:aspect-[21/9]" />
          </Reveal>
        )}
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Our team</Eyebrow>
            <h2 className="mt-5 text-display-md font-bold">
              {doctors.length} doctors behind your smile.
            </h2>
            <p className="mt-4 text-ash">
              {doctors.filter((d) => d.qualification === "MDS").length} MDS specialists and{" "}
              {doctors.filter((d) => d.qualification === "BDS").length} BDS dental surgeons.
            </p>
            {preview && (
              <Link href="/doctors" className="mt-8 inline-block border-b border-ink pb-1 font-medium hover:border-pink hover:text-pink">
                Meet all {doctors.length}
              </Link>
            )}
          </Reveal>
          <ul className="lg:col-span-8">
            {list.map((d, i) => (
              <Reveal as="li" key={d.id} delay={(i % 6) * 60} className="grid grid-cols-12 items-baseline gap-4 border-t border-ink/15 py-5 last:border-b">
                <span className="col-span-9 font-display text-xl font-semibold sm:col-span-5 sm:text-2xl">{d.name}</span>
                <span className="col-span-3 text-right font-mono text-sm text-pink-deep sm:order-last sm:col-span-2">{d.qualification}</span>
                <span className="col-span-12 text-sm text-ash sm:col-span-5">
                  {d.role}
                  {d.affiliation ? ` · ${d.affiliation}` : ""}
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
