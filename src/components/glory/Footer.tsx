import { Facebook, Instagram, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer id="footer" className="bg-ink text-background/90 px-6 lg:px-10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 items-start">
        <div>
          <p className="font-display text-3xl font-semibold text-background">Glory<span className="text-gold">.</span></p>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-background/60">
            Contentpreneur · Coach · Creator
          </p>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-3 md:justify-center font-body text-background/80">
          <li><a href="#about" className="hover:text-gold transition">About</a></li>
          <li><a href="#signup" className="hover:text-gold transition">Community</a></li>
          <li><a href="#footer" className="hover:text-gold transition">Contact</a></li>
        </ul>

        <div className="flex md:justify-end gap-4 text-background/80">
          <a href="https://www.facebook.com/anyim.glory.37" aria-label="Facebook" target="_blank" className="hover:text-gold transition"><Facebook size={20} /></a>
          <a href="https://www.instagram.com/glory_anyim" aria-label="Instagram" target="_blank" className="hover:text-gold transition"><Instagram size={20} /></a>
          <a href="https://wa.me/2349023861857" aria-label="WhatsApp" className="hover:text-gold transition"><MessageCircle size={20} /></a>
        </div>
      </div>

      <div className="mt-14 pt-6 border-t border-background/15 text-center font-mono text-xs uppercase tracking-widest text-background/60">
        © 2025 Anyim Glory Onyinyechi. All rights reserved. — Built with <span className="text-terracotta">❤</span> in Kenya.
      </div>
    </footer>
  );
}
