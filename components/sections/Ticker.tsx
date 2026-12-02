import { treatments } from "@/data/treatments";

export default function Ticker() {
  const items = [...treatments, ...treatments];
  return (
    <div aria-hidden className="ticker overflow-hidden bg-ink py-5 text-paper">
      <div className="ticker-track flex w-max gap-10 whitespace-nowrap">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl font-semibold sm:text-3xl">
            {t.title}
            <span className="text-pink-400">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
