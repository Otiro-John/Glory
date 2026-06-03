const items = [
  "200+ Students Trained",
  "Storytelling That Sells",
  "Built In Nigeria",
  "Content Coach",
  "Community Builder",
  "Teaching Since 2022",
  "₦6k To Start",
];

export function Marquee() {
  const row = [...items, ...items, ...items];
  return (
    <div className="bg-plum text-primary-foreground py-5 overflow-hidden border-y border-plum/20">
      <div className="marquee-track flex gap-10 font-mono text-xs uppercase tracking-[0.2em] whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="text-gold text-base">✦</span> {t}
          </span>
        ))}
      </div>
    </div>
  );
}
