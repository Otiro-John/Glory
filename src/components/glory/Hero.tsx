import heroAsset from "@/assets/glory-img.png";
import adire from "@/assets/adire-pattern.jpg";
import { ArrowRight, Sparkles, Star } from "lucide-react";

const heroImg = heroAsset;

export function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-24 lg:pt-44 lg:pb-32 overflow-hidden grain">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{ backgroundImage: `url(${adire})`, backgroundSize: "500px" }}
        aria-hidden
      />
      {/* Decorative blurs */}
      <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-plum/15 blur-3xl pointer-events-none" aria-hidden />
      <div className="absolute -bottom-32 -right-20 w-[32rem] h-[32rem] rounded-full bg-terracotta/20 blur-3xl pointer-events-none" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left content */}
        <div className="lg:col-span-7 fade-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-plum/20 bg-plum/5 mb-8">
            <Sparkles size={13} className="text-plum" />
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-plum">
              Contentpreneur · Storytelling Coach
            </p>
          </div>

          <h1 className="font-display text-[3.2rem] sm:text-6xl lg:text-[5.5rem] xl:text-[6.5rem] font-medium leading-[0.95] tracking-[-0.035em] text-ink text-balance">
            Your story is your{" "}
            <span className="font-serif-sub italic text-plum">strategy</span>
            <span className="text-terracotta">.</span>
          </h1>

          <p className="mt-8 font-body text-lg lg:text-xl text-body max-w-xl leading-relaxed text-pretty">
            I help everyday Nigerian creatives turn their voice into visibility — and their content into income. No fluff, no theory, just the strategy I used to build a thriving online community.
          </p>

          <div className="mt-10 flex flex-wrap gap-4 items-center">
            <a
              href="#signup"
              className="btn-shimmer group inline-flex items-center gap-2 bg-plum text-primary-foreground pl-7 pr-5 py-4 rounded-full font-medium hover:bg-plum/90 transition shadow-[0_15px_35px_-10px_oklch(0.32_0.16_300_/_0.5)]"
            >
              Join My Community
              <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 text-ink font-medium hover:text-plum transition group"
            >
              <span className="underline-glow">Read my story</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
            </a>
          </div>

          {/* Social proof */}
          <div className="mt-14 flex items-center gap-5">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full border-2 border-background bg-gradient-to-br from-terracotta to-plum"
                  style={{ opacity: 0.6 + i * 0.1 }}
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-gold mb-0.5">
                {[...Array(5)].map((_, i) => <Star key={i} size={13} fill="currentColor" />)}
              </div>
              <p className="font-mono text-[11px] tracking-wider text-body">
                <span className="text-ink font-semibold">200+ creatives</span> trained & earning
              </p>
            </div>
          </div>
        </div>

        {/* Right image */}
        <div className="lg:col-span-5 relative fade-up-delay-2">
          <div className="relative max-w-md mx-auto lg:mx-0 lg:ml-auto">
            {/* Backdrop card */}
            <div className="absolute -inset-4 bg-gradient-to-br from-terracotta via-plum to-plum/80 rounded-[2rem] rotate-3 opacity-90" aria-hidden />
            <div className="absolute -inset-1 bg-background rounded-[1.8rem]" aria-hidden />

            <div className="relative rounded-[1.8rem] overflow-hidden shadow-[0_40px_80px_-20px_oklch(0.32_0.16_300_/_0.45)]">
              <img
                src={heroImg}
                alt="Anyim Glory Onyinyechi, contentpreneur coach"
                width={1024}
                height={1024}
                className="w-full h-auto block"
              />
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 bg-background border border-border rounded-2xl px-4 py-3 shadow-xl float-slow">
              <p className="font-mono text-[9px] tracking-widest text-body uppercase">Booked Out</p>
              <p className="font-display text-lg font-bold text-ink leading-none mt-0.5">3 cohorts</p>
            </div>
            <div className="absolute -bottom-5 -left-5 bg-plum text-primary-foreground rounded-2xl px-5 py-3 shadow-xl">
              <p className="font-mono text-[9px] tracking-widest opacity-80 uppercase">Coach</p>
              <p className="font-serif-sub italic text-lg leading-none mt-0.5">Anyim Glory</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
