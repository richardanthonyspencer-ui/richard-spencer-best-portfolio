import { MARQUEE_ITEMS } from "../data/content";

export default function Marquee() {
  const row = (ariaHidden) => (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden}>
      {MARQUEE_ITEMS.map((item, i) => (
        <span key={`${item}-${i}`} className="flex items-center shrink-0">
          <span className="font-display text-sm sm:text-base font-bold uppercase tracking-[0.22em] text-[#9fb0cd] px-8">
            {item}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#2979ff] shrink-0" />
        </span>
      ))}
    </div>
  );

  return (
    <section
      data-testid="skills-marquee"
      aria-label="Practice areas"
      className="relative border-y border-white/10 bg-[#050a1e] py-6 overflow-hidden"
    >
      <div className="flex w-max marquee-track">
        {row(false)}
        {row(true)}
      </div>
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#050a1e] to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#050a1e] to-transparent pointer-events-none" />
    </section>
  );
}
