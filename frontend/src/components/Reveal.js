import { motion, useReducedMotion } from "framer-motion";

export const scrollToHash = (hash) => {
  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(hash, { offset: -76, duration: 1.2 });
  } else {
    document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
  }
};

export const Reveal = ({ children, delay = 0, y = 28, className = "" }) => {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
};

export const SectionHead = ({ index, title, lead }) => (
  <Reveal>
    <div className="mb-12 lg:mb-16">
      <p
        data-testid={`section-eyebrow-${index}`}
        className="font-mono text-xs uppercase tracking-[0.25em] text-[#00f0ff] mb-4"
      >
        {index} / {title}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.05]">
        {lead}
      </h2>
    </div>
  </Reveal>
);

export const RBMark = ({ className = "w-9 h-9" }) => (
  <svg viewBox="0 0 64 64" className={className} data-testid="rb-monogram-logo" aria-hidden="true">
    <defs>
      <linearGradient id="rbg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#2979FF" />
        <stop offset="1" stopColor="#F59E0B" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="14" fill="#0a1230" />
    <path
      d="M22 12 V52 M22 12 H33 A9 9 0 0 1 33 30 H22 M22 30 H35 A10 10 0 0 1 35 52 H22 M33 30 L45 52"
      fill="none"
      stroke="url(#rbg)"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
