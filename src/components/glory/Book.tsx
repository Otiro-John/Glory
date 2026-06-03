import { ArrowRight, MessageCircle } from "lucide-react";
import bookCover from "@/assets/glory-book.png";

const blueprint = [
  "Build writing expertise",
  "Monetize your passion",
  "Establish authority",
];
const results = ["Find your audience", "Content that sells", "Own your story"];

const contactChips = [
  "anyimglory101@gmail.com",
  "+234 902 386 1685",
  "@Anyim Glory",
];

export function Book() {
  return (
    <section id="book" className="px-6 lg:px-10 py-28 lg:py-40 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="bg-card/30 border border-plum/10 rounded-[2.5rem] lg:rounded-[3rem] p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* BOOK COVER */}
            <div className="relative flex justify-center lg:justify-start">
              <div className="absolute -top-4 right-4 lg:right-12 z-30 bg-gold text-plum px-5 py-1.5 font-mono text-[11px] font-bold rounded-full shadow-lg border border-white/30 uppercase tracking-widest">
                Now Available
              </div>
              <div className="relative group">
                {/* glow halo */}
                <div
                  className="absolute inset-0 rounded-full scale-90 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle, oklch(0.32 0.16 300 / 0.25), transparent 70%)",
                    filter: "blur(60px)",
                  }}
                  aria-hidden
                />
                <img
                  src={bookCover}
                  alt="Step Up: The Writing Expertise Book by Anyim Glory Onyinyechi"
                  loading="lazy"
                  className="relative z-20 w-full max-w-[460px] h-auto rounded-lg shadow-[20px_40px_80px_-15px_rgba(0,0,0,0.3)] transition-transform duration-700 group-hover:rotate-[-1.5deg] group-hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* CONTENT */}
            <div className="flex flex-col gap-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <span className="h-px w-12 bg-terracotta" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-terracotta">
                    Published Work
                  </p>
                </div>
                <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-black text-plum leading-[1.05] tracking-[-0.025em]">
                  She didn't just teach it.
                  <br />
                  She wrote{" "}
                  <span className="font-serif-sub italic font-normal">
                    the book.
                  </span>
                </h2>
              </div>

              <div className="space-y-5">
                <p className="font-body text-xl text-plum font-semibold">
                  Step Up: The Writing Expertise Book
                </p>
                <blockquote className="font-serif-sub italic text-xl lg:text-2xl text-plum/85 leading-snug border-l-2 border-gold pl-6 py-1">
                  "It's time to ignite the creativity in you — come and change your NARRATIVE."
                </blockquote>
                <p className="font-body text-[15px] text-plum/70 leading-[1.75] max-w-xl">
                  If you've ever wondered how to turn your writing gift into a real, recognized expertise — this book was written for you. Glory breaks down every strategy you need to position yourself as a writer, attract the right audience, and earn from your passion with clarity and confidence.
                </p>
              </div>

              {/* What's Inside — Blueprint / Results */}
              <div className="bg-plum/[0.03] p-7 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <p className="font-mono text-[10px] text-terracotta uppercase tracking-widest font-bold">
                    The Blueprint
                  </p>
                  <ul className="space-y-2.5">
                    {blueprint.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 font-body text-sm text-plum font-medium"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-terracotta flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-4">
                  <p className="font-mono text-[10px] text-terracotta uppercase tracking-widest font-bold">
                    The Results
                  </p>
                  <ul className="space-y-2.5">
                    {results.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 font-body text-sm text-plum font-medium"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="mailto:anyimglory101@gmail.com?subject=Step Up Book Order"
                  className="btn-shimmer group inline-flex items-center justify-center gap-2 px-9 py-4 bg-plum text-primary-foreground font-medium rounded-full hover:shadow-2xl hover:shadow-plum/30 hover:-translate-y-0.5 active:translate-y-0 transition-all"
                >
                  Get the Book
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
                </a>
                <a
                  href="https://wa.me/2349023861685"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-plum/15 text-plum font-medium rounded-full hover:bg-plum/5 transition-colors"
                >
                  <MessageCircle size={16} />
                  WhatsApp Glory
                </a>
              </div>

              {/* Author byline */}
              <div className="pt-8 mt-2 border-t border-plum/10 flex items-start gap-4">
                <div className="w-14 h-14 bg-plum rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <span className="font-display text-xl font-bold text-primary-foreground">
                    G
                  </span>
                </div>
                <div className="space-y-1.5 flex-1">
                  <p className="font-body text-[15px] font-bold text-plum">
                    Anyim Glory Onyinyechi
                  </p>
                  <p className="font-body text-[13px] text-plum/65 leading-[1.6] max-w-xl">
                    Copywriter, Storytelling Coach, and Purpose Advocate. Glory helps creators and entrepreneurs discover their voice and build content businesses they're proud of — starting with the stories only they can tell.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-3">
                    {contactChips.map((chip) => (
                      <span
                        key={chip}
                        className="inline-flex items-center bg-surface border border-plum/10 rounded-full px-3 py-1 font-mono text-[11px] text-plum"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
