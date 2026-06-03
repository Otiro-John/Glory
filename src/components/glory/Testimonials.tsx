const items = [
  { quote: "I never thought my everyday life could be content. Glory taught me to see my story differently.", name: "Adaeze C.", city: "Lagos", initials: "AC" },
  { quote: "Before Glory's program, I was copying others. Now I have my own voice and my own audience.", name: "Chiamaka O.", city: "Abuja", initials: "CO" },
  { quote: "The ₦6k I paid for her program came back 10x in my first month of content monetization.", name: "Sandra M.", city: "Port Harcourt", initials: "SM" },
];

export function Testimonials() {
  return (
    <section className="py-28 lg:py-40 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 max-w-2xl">
          <p className="font-mono text-[10px] tracking-[0.28em] text-plum mb-5 uppercase">— Their Words —</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-medium text-ink leading-[1.05] tracking-[-0.025em] text-balance">
            What students say<br />
            about{" "}
            <span className="font-serif-sub italic text-terracotta">Glory.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <figure
              key={t.name}
              className="relative card-lift bg-card rounded-3xl p-9 border border-border/70 flex flex-col"
            >
              <span className="font-display text-7xl leading-none text-terracotta/30 select-none -mb-2">"</span>
              <blockquote className="font-serif-sub text-2xl text-ink leading-snug flex-1">
                {t.quote}
              </blockquote>
              <figcaption className="mt-8 pt-6 border-t border-border/60 flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs text-primary-foreground ${i === 1 ? "bg-terracotta" : "bg-plum"}`}>
                  {t.initials}
                </div>
                <div>
                  <p className="font-body text-sm font-semibold text-ink">{t.name}</p>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-body mt-0.5">{t.city}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
