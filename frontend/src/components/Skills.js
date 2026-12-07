import { SKILL_GROUPS } from "../data/content";
import { Reveal, SectionHead } from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" data-testid="skills-section" className="relative py-24 lg:py-32 bg-[#050a1e] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHead index="02" title="Skills" lead="Five disciplines, one standard: it has to work, and it has to be safe." />

        <div className="grid md:grid-cols-2 gap-5">
          {SKILL_GROUPS.map((group, i) => (
            <Reveal key={group.domain} delay={i * 0.07} className="h-full">
              <article
                data-testid={`skill-card-${i + 1}`}
                className="h-full rounded-2xl border border-white/10 bg-[#070e28] hover:border-white/20 hover:bg-[#0c173d] transition-all duration-300 p-7 lg:p-9 flex flex-col"
              >
                <div className="flex items-center gap-3 mb-7">
                  <span
                    className="w-2.5 h-2.5 rounded-sm shrink-0"
                    style={{ background: group.color, boxShadow: `0 0 14px ${group.color}` }}
                  />
                  <h3 className="font-display font-bold text-white text-lg sm:text-xl tracking-tight">
                    {group.domain}
                  </h3>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] text-[#9fb0cd] leading-relaxed">
                      <span
                        className="mt-[7px] w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: group.color }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
