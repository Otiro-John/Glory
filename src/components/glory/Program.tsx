import { Check, ArrowRight } from "lucide-react";

const features = [
  "Weekly live coaching sessions",
  "Plug-and-play content templates",
  "Story-finding framework",
  "Monetization roadmap",
  "Private community access",
  "Accountability system",
];

export function Program() {
  return (
    <section id="program" className="relative py-28 lg:py-40 px-6 lg:px-10 gradient-warm overflow-hidden">
      <div className="absolute inset-0 grain opacity-50 pointer-events-none" />
      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-3 text-primary-foreground">
          <p className="font-mono text-[10px] tracking-[0.28em] text-gold mb-5 uppercase">— Flagship Program —</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[4.25rem] font-medium leading-[1.02] tracking-[-0.025em] text-primary-foreground text-balance">
            The Contentpreneur{" "}
            <span className="font-serif-sub italic text-gold">Training</span> Program
          </h2>
          <p className="mt-7 font-body text-lg lg:text-xl text-primary-foreground/85 max-w-xl leading-relaxed text-pretty">
            A cohort-based program that takes you from "I don't know what to post" to running a content business that earns you real money online.
          </p>

          <ul className="mt-10 grid sm:grid-cols-2 gap-x-6 gap-y-4">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3 font-body text-primary-foreground/95">
                <span className="mt-1 w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                  <Check size={12} className="text-gold" strokeWidth={3} />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2 bg-background rounded-3xl p-10 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)] relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-terracotta text-primary-foreground font-mono text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full">
            Limited Seats
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-body text-center mt-2">Cohort Investment</p>
          <p className="font-display text-7xl font-semibold text-plum mt-3 text-center tracking-tight">₦6,000</p>
          <div className="my-7 h-px bg-border" />
          <p className="font-body text-sm text-body text-center leading-relaxed">
            Registration via <span className="font-semibold text-ink">OPay</span>
            <br />
            <span className="font-mono text-ink text-base block mt-1">09023861857</span>
          </p>
          <a
            href="#signup"
            className="btn-shimmer group mt-7 inline-flex w-full items-center justify-center gap-2 bg-plum text-primary-foreground px-6 py-4 rounded-full font-medium hover:bg-plum/90 transition"
          >
            Secure Your Spot
            <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
          </a>
        </div>
      </div>
    </section>
  );
}
