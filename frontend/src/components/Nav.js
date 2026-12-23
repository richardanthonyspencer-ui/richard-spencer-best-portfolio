import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, OWNER } from "../data/content";
import { scrollToHash, RBMark } from "./Reveal";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (hash) => {
    setOpen(false);
    scrollToHash(hash);
  };

  return (
    <header
      data-testid="portfolio-main-navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#030714]/85 backdrop-blur-2xl border-b border-white/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between">
        <button
          data-testid="navbar-brand-logo"
          onClick={() => go("#home")}
          className="flex items-center gap-3 group"
          aria-label="Back to top"
        >
          <RBMark className="w-9 h-9 transition-transform duration-500 group-hover:rotate-[8deg]" />
          <span className="font-display font-bold text-white text-sm sm:text-base tracking-tight text-left leading-tight">
            {OWNER}
            <span className="block font-mono text-[10px] font-normal tracking-[0.2em] text-[#2979ff] uppercase">
              AI · Automation · GRC
            </span>
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <button
              key={l.hash}
              data-testid={l.id}
              onClick={() => go(l.hash)}
              className="font-mono text-[13px] uppercase tracking-[0.15em] text-[#9fb0cd] hover:text-white transition-colors duration-300"
            >
              {l.label}
            </button>
          ))}
          <a
            data-testid="navbar-amos-university-link"
            href="https://richardanthonyspencer-ui.github.io/amos-learning-hub/"
            className="font-mono text-[13px] uppercase tracking-[0.15em] text-[#00f0ff] hover:text-white transition-colors duration-300"
          >
            Agentic Angels University
          </a>
          <button
            data-testid="navbar-cta-contact-btn"
            onClick={() => go("#contact")}
            className="flex items-center gap-1.5 rounded-full bg-[#0066ff] hover:bg-[#2979ff] text-white font-medium text-sm px-5 py-2.5 transition-all duration-300 shadow-[0_0_24px_rgba(41,121,255,0.35)] hover:shadow-[0_0_36px_rgba(41,121,255,0.55)] hover:-translate-y-0.5"
          >
            Get in touch
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </nav>

        <button
          data-testid="navbar-mobile-toggle"
          className="lg:hidden text-white p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            data-testid="navbar-mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-[#030714]/97 backdrop-blur-2xl border-b border-white/10"
            aria-label="Mobile"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {NAV_LINKS.map((l, i) => (
                <button
                  key={l.hash}
                  data-testid={`${l.id}-mobile`}
                  onClick={() => go(l.hash)}
                  className="text-left font-display text-2xl font-bold text-white"
                >
                  <span className="font-mono text-xs text-[#2979ff] mr-3">0{i + 1}</span>
                  {l.label}
                </button>
              ))}
              <a
                data-testid="navbar-amos-university-link-mobile"
                href="https://richardanthonyspencer-ui.github.io/amos-learning-hub/"
                className="text-left font-display text-2xl font-bold text-[#00f0ff]"
              >
                <span className="font-mono text-xs text-[#2979ff] mr-3">+</span>
                Agentic Angels University
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
