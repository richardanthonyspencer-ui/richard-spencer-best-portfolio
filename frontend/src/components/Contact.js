import { useState } from "react";
import { Copy, Mail, ArrowUpRight, Check } from "lucide-react";
import { toast } from "sonner";
import { EMAIL, NAV_LINKS } from "../data/content";
import { Reveal, scrollToHash } from "./Reveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy — please select it manually");
    }
  };

  return (
    <section
      id="contact"
      data-testid="portfolio-contact-section"
      className="relative py-24 lg:py-32 bg-[#050a1e] border-t border-white/5 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[800px] h-[380px] rounded-full opacity-20 blur-[120px]"
        style={{ background: "radial-gradient(closest-side, #0066ff, transparent)" }}
      />
      <div className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#00f0ff] mb-6" data-testid="contact-eyebrow">
            04 / Contact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.08] mb-6">
            One channel, no forms: <em className="font-serifac italic font-normal text-[#f59e0b]">email.</em>
          </h2>
          <p className="text-[#9fb0cd] text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-12">
            Ask about any project, the work behind it, or working together. Details beyond this
            page are shared on request.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <a
            href={`mailto:${EMAIL}`}
            data-testid="contact-email-address"
            className="inline-block font-mono text-lg sm:text-2xl lg:text-3xl text-white hover:text-[#2979ff] transition-colors duration-300 break-all mb-10 underline decoration-[#2979ff]/40 underline-offset-8 hover:decoration-[#2979ff]"
          >
            {EMAIL}
          </a>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              data-testid="contact-copy-email-button"
              onClick={copy}
              className="flex items-center gap-2 rounded-full border border-white/15 hover:border-[#2979ff]/70 bg-white/[0.03] text-white font-medium px-6 py-3 transition-all duration-300 hover:-translate-y-0.5"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied" : "Copy address"}
            </button>
            <a
              href={`mailto:${EMAIL}`}
              data-testid="contact-open-mail-button"
              className="flex items-center gap-2 rounded-full bg-[#0066ff] hover:bg-[#2979ff] text-white font-medium px-6 py-3 transition-all duration-300 shadow-[0_0_30px_rgba(41,121,255,0.35)] hover:shadow-[0_0_46px_rgba(41,121,255,0.55)] hover:-translate-y-0.5"
            >
              <Mail className="w-4 h-4" />
              Open mail
            </a>
          </div>
        </Reveal>
      </div>

      <footer data-testid="portfolio-main-footer" className="relative max-w-7xl mx-auto px-5 sm:px-8 mt-28 lg:mt-36">
        <Reveal>
          <p className="font-display font-extrabold tracking-tight text-white/10 leading-none text-[13vw] lg:text-[7.5rem] select-none">
            R.&nbsp;A.&nbsp;S.&nbsp;BEST
          </p>
        </Reveal>
        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#64748b]" data-testid="footer-copyright">
            © {new Date().getFullYear()} Richard Anthony Spencer Best
          </p>
          <nav className="flex flex-wrap gap-x-7 gap-y-3" aria-label="Footer">
            {NAV_LINKS.map((l) => (
              <button
                key={l.hash}
                data-testid={`footer-link-${l.label.toLowerCase()}`}
                onClick={() => scrollToHash(l.hash)}
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9fb0cd] hover:text-white transition-colors"
              >
                {l.label}
              </button>
            ))}
          </nav>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#64748b] flex items-center gap-2">
            <ArrowUpRight className="w-3.5 h-3.5" />
            No sign-in · No tracking · No cookies
          </p>
        </div>
      </footer>
    </section>
  );
}
