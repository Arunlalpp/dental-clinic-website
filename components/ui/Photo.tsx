import Image from "next/image";

/** Rounded photo frame. Images are AI-generated illustrations, so they're captioned as such. */
export default function Photo({
  src, alt, aspect = "aspect-[16/9]", sizes = "(max-width:1024px) 100vw, 1200px", priority = false, className = "",
}: { src: string; alt: string; aspect?: string; sizes?: string; priority?: boolean; className?: string }) {
  return (
    <figure className={className}>
      <div className={`relative ${aspect} w-full overflow-hidden rounded-2xl bg-ink/5`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="img-scroll object-cover" />
      </div>
      <figcaption className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-ash">
        Illustrative image
      </figcaption>
    </figure>
  );
}
