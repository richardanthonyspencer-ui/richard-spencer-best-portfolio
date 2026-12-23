import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { OWNER, IMAGES } from "../data/content";
import { scrollToHash } from "./Reveal";

const HERO_LINES = ["AI that works.", "Governance that holds.", "People in control."];

const MEDIA = [
  { src: IMAGES.wordmark, label: "01 — Brand mark", id: "project-media-tab-1" },
  { src: IMAGES.impact, label: "02 — AI for Impact", id: "project-media-tab-2" },
  { src: IMAGES.control, label: "03 — AI Under Control", id: "project-media-tab-3" },
];

export default function Hero() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const frameRef = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 18 });
  const sry = useSpring(ry, { stiffness: 120, damping: 18 });

  const onMove = (e) => {
    if (reduced || !frameRef.current) return;
    const r = frameRef.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 7);
    rx.set(-py * 7);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <section id="home" data-testid="hero-section" className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 grid-bg" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full opacity-25 blur-[130px]"
        style={{ background: "radial-gradient(closest-side, #0066ff, transparent)" }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-36 lg:pt-44 pb-24 grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#00f0ff] mb-7"
            data-testid="hero-eyebrow"
          >
            {OWNER} — AI &amp; Automation Practitioner
          </motion.p>

          <h1 className="font-display font-extrabold tracking-tight text-white leading-[1.02] text-4xl sm:text-5xl lg:text-[4.4rem]">
            {HERO_LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={reduced ? false : { y: "112%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.18 + i * 0.14 }}
                >
                  {i === HERO_LINES.length - 1 ? (
                    <>
                      People in{" "}
                      <em className="font-serifac italic font-normal text-[#f59e0b]">control.</em>
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-[#9fb0cd]"
            data-testid="hero-lead"
          >
            I build AI agents, prompt systems and data analysis — with cybersecurity and
            governance, risk &amp; compliance experience keeping all of it accountable. Five
            working projects, no smoke: what you see here is what exists.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              data-testid="hero-cta-projects"
              onClick={() => scrollToHash("#projects")}
              className="flex items-center gap-2 rounded-full bg-[#0066ff] hover:bg-[#2979ff] text-white font-medium px-7 py-3.5 transition-all duration-300 shadow-[0_0_30px_rgba(41,121,255,0.4)] hover:shadow-[0_0_46px_rgba(41,121,255,0.6)] hover:-translate-y-0.5"
            >
              View the projects
              <ArrowDown className="w-4 h-4" />
            </button>
            <button
              data-testid="hero-cta-contact"
              onClick={() => scrollToHash("#contact")}
              className="flex items-center gap-2 rounded-full border border-white/15 hover:border-[#f59e0b]/70 text-white/90 hover:text-white font-medium px-7 py-3.5 transition-all duration-300 hover:-translate-y-0.5 bg-white/[0.03]"
            >
              Get in touch
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              data-testid="hero-cta-amos-university"
              href="https://richardanthonyspencer-ui.github.io/amos-learning-hub/"
              className="inline-flex items-center gap-2 rounded-full border border-[#00f0ff]/60 bg-[#00f0ff]/10 hover:bg-[#00f0ff]/20 text-[#00f0ff] hover:text-white font-semibold px-7 py-3.5 transition-all duration-300 hover:-translate-y-0.5"
            >
              Enter Agentic Angels University
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div style={{ perspective: 1100 }} onMouseMove={onMove} onMouseLeave={onLeave}>
            <motion.div
              ref={frameRef}
              style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
              className="relative rounded-2xl border border-white/10 bg-[#070e28]/80 backdrop-blur-xl p-3 shadow-[0_30px_80px_rgba(0,0,0,0.55)]"
              data-testid="hero-media-frame"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-16 -z-10 rounded-full opacity-40 blur-[90px]"
                style={{ background: "radial-gradient(closest-side, rgba(41,121,255,0.5), rgba(245,158,11,0.18), transparent)" }}
              />
              <div className="relative rounded-xl overflow-hidden bg-[#050a1e] aspect-[4/3]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active}
                    src={MEDIA[active].src}
                    alt={`Agentic Angels — ${MEDIA[active].label}`}
                    data-testid="hero-media-image"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="eager"
                  />
                </AnimatePresence>
              </div>
              <div className="flex items-center justify-between pt-3 px-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9fb0cd]" data-testid="hero-media-caption">
                  Agentic Angels · {MEDIA[active].label}
                </p>
                <div className="flex gap-2">
                  {MEDIA.map((m, i) => (
                    <button
                      key={m.id}
                      data-testid={m.id}
                      onClick={() => setActive(i)}
                      aria-label={m.label}
                      aria-pressed={active === i}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        active === i ? "w-7 bg-[#2979ff]" : "w-2 bg-white/25 hover:bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            animate={reduced ? undefined : { y: [0, -9, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="hidden lg:flex absolute -right-2 top-16 items-center gap-2 rounded-full border border-[#f59e0b]/40 bg-[#030714]/85 backdrop-blur px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#f59e0b]"
            data-testid="hero-chip-oversight"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b] animate-pulse" />
            Agents + human oversight
          </motion.div>
          <motion.div
            animate={reduced ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="hidden lg:flex absolute right-10 -bottom-4 items-center gap-2 rounded-full border border-[#2979ff]/40 bg-[#030714]/85 backdrop-blur px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2979ff]"
            data-testid="hero-chip-clarity"
          >
            Turning complexity into clarity
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
