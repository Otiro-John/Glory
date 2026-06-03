import { MessageCircle, Users } from "lucide-react";

export function Signup() {
  return (
    <section id="signup" className="relative py-28 lg:py-40 px-6 lg:px-10 bg-surface overflow-hidden">
      {/* Decorative orbs */}
      <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-plum/10 blur-3xl" aria-hidden />
      <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-terracotta/15 blur-3xl" aria-hidden />

      <div className="relative max-w-3xl mx-auto text-center">
        <p className="font-mono text-[10px] tracking-[0.28em] text-plum mb-6 uppercase">— Ready? —</p>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-[4.25rem] font-medium text-ink leading-[1.02] tracking-[-0.025em] text-balance">
          Turn your story into<br />
          your{" "}
          <span className="font-serif-sub italic text-terracotta">strategy.</span>
        </h2>
        <p className="mt-7 font-body text-lg text-body max-w-xl mx-auto text-pretty">
          Join hundreds of Nigerian creatives inside Glory's WhatsApp community — real conversations, weekly prompts, and zero fluff.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="https://wa.link/s0swoy"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer group inline-flex items-center justify-center gap-2 bg-plum text-primary-foreground px-8 py-4 rounded-full font-medium hover:bg-plum/90 transition"
          >
            <Users size={18} />
            Join the WhatsApp Group
          </a>
          <a
            href="https://wa.me/2349023861857"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-plum/30 text-plum px-8 py-4 rounded-full font-medium hover:bg-plum/5 transition"
          >
            <MessageCircle size={18} />
            Message Glory
          </a>
        </div>

        <p className="mt-8 font-mono text-[10px] uppercase tracking-widest text-body">
          Free to join · No spam · Just clarity
        </p>
      </div>
    </section>
  );
}
