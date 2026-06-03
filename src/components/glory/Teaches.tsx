import { ArrowRight } from "lucide-react";

const cards = [
  {
    num: "01",
    title: "Storytelling",
    body: "How to find, frame, and tell your story so it attracts the right audience online.",
    span: "lg:col-span-7",
  },
  {
    num: "02",
    title: "Strategy",
    body: "What to post, when, and why — built for Nigerian social media realities.",
    span: "lg:col-span-5",
  },
  {
    num: "03",
    title: "Monetization",
    body: "How to turn your content into cash: offers, communities, and digital products.",
    span: "lg:col-span-5",
  },
  {
    num: "04",
    title: "Contentpreneurship",
    body: "Building a content business from zero, with nothing but your voice and vision.",
    span: "lg:col-span-7",
  },
];

export function Teaches() {
  return (
    <section id="teach" className="py-28 lg:py-40 px-6 lg:px-10 bg-surface">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16 lg:mb-20 space-y-6 max-w-3xl">
          <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-terracotta" />
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-terracotta">
              What You'll Learn
            </p>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[4.5rem] font-black text-plum leading-[0.98] tracking-[-0.025em] text-balance">
            Content creation,
            <br />
            built around{" "}
            <span className="font-serif-sub italic font-normal text-terracotta">
              your story.
            </span>
          </h2>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {cards.map(({ num, title, body, span }) => (
            <div
              key={num}
              className={`group ${span} bg-card/40 border border-plum/10 rounded-[2rem] p-10 lg:p-12 transition-all duration-500 hover:bg-card hover:shadow-2xl hover:shadow-plum/[0.06] hover:-translate-y-1`}
            >
              <p className="font-mono text-[10px] text-plum/50 mb-10 tracking-widest">
                {num} &mdash; 05
              </p>
              <h3 className="font-display text-3xl lg:text-4xl font-bold text-plum mb-4 tracking-tight">
                {title}
              </h3>
              <p className="font-body text-base lg:text-lg text-plum/75 leading-relaxed max-w-md">
                {body}
              </p>
            </div>
          ))}

          {/* Community — full-width featured */}
          <div className="group lg:col-span-12 relative overflow-hidden bg-plum rounded-[2.5rem] p-12 lg:p-16 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div
              className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, oklch(0.55 0.16 40 / 0.35), transparent 70%)",
                filter: "blur(80px)",
              }}
              aria-hidden
            />
            <div className="relative z-10 max-w-2xl">
              <p className="font-mono text-[10px] text-background/50 mb-8 uppercase tracking-[0.2em]">
                05 &mdash; 05 / The Collective
              </p>
              <h3 className="font-display text-4xl lg:text-5xl font-bold text-background mb-6 tracking-tight">
                Community
              </h3>
              <p className="font-body text-lg lg:text-xl text-background/85 leading-relaxed">
                You won't do this alone. Join a tribe of creators building alongside you — sharing wins, swapping strategy, and growing together.
              </p>
            </div>
            <a
              href="#signup"
              className="relative z-10 inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold text-plum font-medium rounded-full hover:scale-[1.03] active:scale-95 transition-transform shadow-xl shadow-black/20 whitespace-nowrap"
            >
              Join the Community
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
