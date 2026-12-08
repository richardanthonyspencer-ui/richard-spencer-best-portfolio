import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS, EMAIL } from "../data/content";
import { Reveal, SectionHead } from "./Reveal";

const featured = PROJECTS.find((p) => p.featured);
const others = PROJECTS.filter((p) => !p.featured);

export default function Projects() {
  const [active, setActive] = useState(0);

  return (
    <section id="projects" data-testid="projects-section" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHead index="03" title="Projects" lead="Five working projects. Described only by what they are." />

        <Reveal>
          <article
            data-testid="project-card-agentic-angels"
            className="rounded-3xl border border-[#f59e0b]/25 bg-gradient-to-br from-[#0c173d] via-[#070e28] to-[#070e28] overflow-hidden mb-6"
          >
            <div className="grid lg:grid-cols-2 gap-0 items-stretch">
              <div className="p-8 sm:p-10 lg:p-12 flex flex-col">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#f59e0b] mb-5">
                  Featured project · 01 / 05
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
                  {featured.name}
                </h3>
                <p className="font-serifac italic text-lg text-[#f59e0b]/90 mb-6">
                  Turning complexity into clarity.
                </p>
                <p className="text-[#9fb0cd] leading-relaxed mb-4" data-testid="project-agentic-angels-short">
                  {featured.short}
                </p>
                <p className="text-sm text-[#9fb0cd]/85 leading-relaxed mb-8" data-testid="project-agentic-angels-detail">
                  {featured.detail}
                </p>
                <div className="mt-auto flex flex-wrap gap-2.5 mb-7">
                  {featured.tag.split(" · ").map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#f59e0b]/35 bg-[#f59e0b]/10 text-[#f59e0b] font-mono text-[11px] uppercase tracking-[0.14em] px-4 py-1.5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Request a walkthrough: Agentic Angels")}`} data-testid="project-agentic-angels-contact" className="inline-flex w-fit items-center rounded-full border border-[#f59e0b]/40 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f59e0b] hover:bg-[#f59e0b]/10 transition-colors">
                  Request a project walkthrough ↗
                </a>
              </div>

              <div className="relative p-6 sm:p-8 lg:p-10 flex flex-col justify-center bg-[#050a1e]/60 border-t lg:border-t-0 lg:border-l border-white/10">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-50"
                  style={{ background: "radial-gradient(ellipse 80% 60% at 60% 40%, rgba(245,158,11,0.14), transparent)" }}
                />
                <div className="relative rounded-xl overflow-hidden border border-white/10 bg-[#050a1e] aspect-[4/3] shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={active}
                      src={featured.gallery[active].src}
                      alt={`Agentic Angels — ${featured.gallery[active].label}`}
                      data-testid="project-agentic-angels-image"
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 w-full h-full object-cover"
                      loading="lazy"
                    />
                  </AnimatePresence>
                </div>
                <div className="relative flex flex-wrap items-center justify-between gap-3 pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9fb0cd]" data-testid="project-agentic-angels-media-caption">
                    {featured.gallery[active].label}
                  </p>
                  <div className="flex gap-2">
                    {featured.gallery.map((g, i) => (
                      <button
                        key={g.label}
                        data-testid={`project-media-tab-${i + 1}`}
                        onClick={() => setActive(i)}
                        aria-label={g.label}
                        aria-pressed={active === i}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          active === i ? "w-7 bg-[#f59e0b]" : "w-2 bg-white/25 hover:bg-white/50"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="relative font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748b] pt-3">
                  Artwork supplied by the project
                </p>
              </div>
            </div>
          </article>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-5">
          {others.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.07} className="h-full">
              <article
                data-testid={`project-card-${p.id}`}
                className="h-full flex flex-col rounded-2xl border border-white/10 bg-[#070e28] hover:bg-[#0c173d] hover:border-[#2979ff]/40 hover:-translate-y-1 transition-all duration-300 p-7 lg:p-9 group"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs text-[#2979ff]">0{i + 2} / 05</span>
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: p.accent, boxShadow: `0 0 12px ${p.accent}` }}
                  />
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white mb-3">
                  {p.name}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#9fb0cd] leading-relaxed mb-6" data-testid={`project-${p.id}-short`}>
                  {p.short}
                </p>
                <div className="mt-auto">
                  <span className="inline-block rounded-full border border-white/15 text-[#9fb0cd] font-mono text-[11px] uppercase tracking-[0.14em] px-4 py-1.5 mb-5">
                    {p.tag}
                  </span>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#64748b]">
                    <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Request a walkthrough: ${p.name}`)}`} data-testid={`project-${p.id}-contact`} className="inline-flex items-center rounded-full border border-white/15 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9fb0cd] hover:text-white hover:border-[#2979ff]/60 transition-colors">Request project details ↗</a>
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
