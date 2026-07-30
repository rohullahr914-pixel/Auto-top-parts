import Link from "next/link";
import { MessageCircle, ShieldCheck } from "lucide-react";
import { dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { settings, whatsappLink } from "@/lib/data";
import { Logo } from "./Logo";

export function Navbar({ locale = "en" }: { locale?: Locale }) {
  const t = dictionary[locale];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/55 backdrop-blur-2xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Auto Top Parts home">
          <Logo />
        </Link>
        <div className="hidden items-center gap-8 text-sm font-medium text-zinc-300 md:flex">
          <Link className="transition hover:text-white" href="/">
            {t.home}
          </Link>
          <Link className="transition hover:text-white" href="/products">
            {t.products}
          </Link>
          <Link className="transition hover:text-white" href="/contact">
            {t.contact}
          </Link>
          <Link className="transition hover:text-white" href="/admin">
            {t.admin}
          </Link>
          <Link className="transition hover:text-[var(--gold)]" href="?lang=ms">
            BM
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-zinc-300 lg:flex">
            <ShieldCheck className="h-4 w-4 text-[var(--gold)]" />
            MY Trusted Supplier
          </div>
          <a
            href={whatsappLink("Hello Auto Top Parts, I need help with automotive parts.")}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-4 text-sm font-semibold text-black shadow-[0_18px_50px_rgba(217,183,111,0.24)] transition hover:bg-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">+{settings.whatsapp}</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
