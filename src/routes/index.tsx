import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/glory/Navbar";
import { Hero } from "@/components/glory/Hero";
import { Marquee } from "@/components/glory/Marquee";
import { About } from "@/components/glory/About";
import { Teaches } from "@/components/glory/Teaches";
import { Program } from "@/components/glory/Program";
import { Testimonials } from "@/components/glory/Testimonials";
import { Book } from "@/components/glory/Book";
import { Signup } from "@/components/glory/Signup";
import { Footer } from "@/components/glory/Footer";
import { WhatsAppFab } from "@/components/glory/WhatsAppFab";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Anyim Glory Onyinyechi — Contentpreneur & Storytelling Coach" },
      { name: "description", content: "Glory teaches Nigerian creatives how to turn their story into content that earns. Join the Contentpreneur Training Program." },
      { property: "og:title", content: "Glory ✦ Contentpreneur & Storytelling Coach" },
      { property: "og:description", content: "Your story is your strategy. Build a content business from scratch — with Glory." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background text-body min-h-screen">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Teaches />
      <Program />
      <Testimonials />
      <Book />
      <Signup />
      <Footer />
      <WhatsAppFab />
    </main>
  );
}
