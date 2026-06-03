export function About() {
  const facts = [
    { num: "200+", label: "Students\nTrained" },
    { num: "₦6k", label: "Community\nAccess" },
    { num: "100%", label: "Online &\nFlexible" },
  ];
  return (
    <section id="about" className="py-28 lg:py-40 px-6 lg:px-10 relative">
      <div className="max-w-5xl mx-auto text-center">
        <p className="font-mono text-[10px] tracking-[0.28em] text-plum mb-8 uppercase">— Who She Is —</p>
        <blockquote className="font-display text-3xl sm:text-4xl lg:text-[3.5rem] leading-[1.1] tracking-[-0.02em] text-ink max-w-4xl mx-auto text-balance font-medium">
          "I'm not just a content creator. I'm a{" "}
          <span className="font-serif-sub italic text-terracotta">contentpreneur</span>
          {" "}— and I'm teaching you to be one too."
        </blockquote>

        <div className="mt-16 max-w-2xl mx-auto space-y-6 font-body text-lg text-body leading-[1.75] text-left text-pretty">
          <p>
            Glory Anyim is a storytelling coach and content business strategist from Imo State, Nigeria. She started creating content when she realized that ordinary people with extraordinary stories were sitting on gold they didn't know how to mine.
          </p>
          <p>
            Today, she runs a thriving online community where she trains creatives, entrepreneurs, and dreamers to build content businesses from scratch — using nothing but their story, a phone, and strategy.
          </p>
        </div>

        <div className="mt-20 grid sm:grid-cols-3 gap-5">
          {facts.map((f, i) => (
            <div
              key={f.num}
              className="card-lift bg-card rounded-3xl p-10 border border-border/70 text-left relative overflow-hidden group"
            >
              <div className={`absolute top-0 left-0 h-1 w-12 ${i === 1 ? "bg-terracotta" : "bg-plum"}`} />
              <p className="font-display text-6xl font-semibold text-ink tracking-tight">{f.num}</p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-body whitespace-pre-line leading-relaxed">{f.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
