import b1 from "@/assets/blog-1.jpg";
import b2 from "@/assets/blog-2.jpg";
import b3 from "@/assets/blog-3.jpg";

const posts = [
  { img: b1, title: "How to Find Your Story Niche in 5 Minutes", excerpt: "A simple exercise to uncover the story only you can tell." },
  { img: b2, title: "Why Your Accent Is Your Superpower", excerpt: "Stop hiding the voice that makes you, you." },
  { img: b3, title: "3 Things Every Nigerian Content Creator Must Know", excerpt: "The local truths nobody on YouTube is teaching you." },
];

export function Blog() {
  return (
    <section className="py-24 lg:py-32 px-6 lg:px-10 bg-surface/60">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 max-w-2xl">
          <p className="font-mono text-xs tracking-[0.25em] text-terracotta mb-4">FROM THE BLOG</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-ink leading-tight">
            Content Ideas.<br /><em className="text-terracotta">Free & Waiting.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((p) => (
            <article key={p.title} className="card-lift group cursor-pointer">
              <div className="overflow-hidden rounded-2xl mb-5">
                <img src={p.img} alt={p.title} width={800} height={600} loading="lazy" className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="font-serif-sub text-2xl text-ink leading-snug mb-3">{p.title}</h3>
              <p className="font-body text-body mb-4">{p.excerpt}</p>
              <span className="font-mono text-xs uppercase tracking-widest text-terracotta">Read More →</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
