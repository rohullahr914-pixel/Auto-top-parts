import Link from "next/link";
import { Mail, MapPin, MessageCircle, Music2 } from "lucide-react";
import { settings, whatsappLink } from "@/lib/data";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-6 max-w-xl text-sm leading-7 text-zinc-400">
            Premium Malaysian gearbox and vehicle parts supplier serving
            workshops, fleet operators, and vehicle owners with responsive
            sourcing support.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-white">
            Navigation
          </h3>
          <div className="mt-5 grid gap-3 text-sm text-zinc-400">
            <Link href="/">Home</Link>
            <Link href="/products">Products</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/admin">Admin Panel</Link>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-white">
            Contact
          </h3>
          <div className="mt-5 grid gap-3 text-sm text-zinc-400">
            <a className="flex items-center gap-3" href={whatsappLink("Hello Auto Top Parts")}>
              <MessageCircle className="h-4 w-4 text-[var(--gold)]" /> WhatsApp
            </a>
            <a className="flex items-center gap-3" href={`mailto:${settings.email}`}>
              <Mail className="h-4 w-4 text-[var(--gold)]" /> {settings.email}
            </a>
            <a className="flex items-center gap-3" href={settings.tiktok}>
              <Music2 className="h-4 w-4 text-[var(--gold)]" /> TikTok
            </a>
            <span className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-[var(--gold)]" /> {settings.address}
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-zinc-500">
        &copy; {new Date().getFullYear()} Auto Top Parts. Built for premium automotive commerce.
      </div>
    </footer>
  );
}
