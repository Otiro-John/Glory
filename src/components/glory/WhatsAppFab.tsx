import { MessageCircle } from "lucide-react";

export function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/2349023861857?text=Hi%20Glory%2C%20I%27m%20interested%20in%20the%20Contentpreneur%20program"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Glory on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group flex items-center gap-3 bg-[#25D366] text-white pl-4 pr-5 py-3 rounded-full shadow-2xl hover:shadow-[0_20px_40px_-10px_rgba(37,211,102,0.6)] hover:scale-105 transition-all"
    >
      <MessageCircle size={22} fill="currentColor" />
      <span className="hidden sm:inline font-mono text-xs uppercase tracking-widest">
        WhatsApp Glory
      </span>
    </a>
  );
}
