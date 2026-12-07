import { OWNER, PROFILE } from "../data/content";
import { Reveal, SectionHead } from "./Reveal";

export default function Profile() {
  return (
    <section id="profile" data-testid="profile-section" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHead index="01" title="Profile" lead="Practical problem-solving across AI, automation and responsible technology." />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7">
            {PROFILE.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p
                  className={`leading-relaxed text-[#9fb0cd] mb-6 ${
                    i === 0 ? "text-lg sm:text-xl text-white/90" : "text-base sm:text-lg"
                  }`}
                  data-testid={`profile-paragraph-${i + 1}`}
                >
                  {p}
                </p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00f0ff] pt-2" data-testid="profile-integrity-note">
                — {OWNER} · Project summaries describe scope and approach. Specific outcomes, client work and credentials are not claimed unless stated.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            {PROFILE.pillars.map((pillar, i) => (
              <Reveal key={pillar.n} delay={i * 0.08} className="h-full">
                <article
                  data-testid={`profile-pillar-${pillar.n}`}
                  className="h-full rounded-2xl border border-white/10 bg-[#070e28] hover:bg-[#0c173d] hover:border-[#2979ff]/40 p-6 transition-all duration-300 group"
                >
                  <div className="flex items-baseline gap-4 mb-3">
                    <span className="font-mono text-xs text-[#2979ff]">{pillar.n}</span>
                    <h3 className="font-display font-bold text-white text-lg sm:text-xl tracking-tight">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-[#9fb0cd]">{pillar.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
