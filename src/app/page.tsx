import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  Car,
  Clock,
  ClipboardCheck,
  Gem,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Footer } from "@/components/site/Footer";
import { LoadingScreen } from "@/components/site/LoadingScreen";
import { Navbar } from "@/components/site/Navbar";
import { PageTransition, Reveal } from "@/components/site/Motion";
import { ProductCard } from "@/components/site/ProductCard";
import { brands, products, settings, whatsappLink } from "@/lib/data";
import { dictionary, getLocale } from "@/lib/i18n";

export default async function Home({
  searchParams,
}: {
  searchParams?: Promise<{ lang?: string }>;
}) {
  const locale = getLocale(await searchParams);
  const t = dictionary[locale];
  const featured = products.filter((product) => product.featured);
  const heroStats = [
    ["4", "Core categories"],
    ["9", "Brands supported"],
    ["24h", "Fast inquiry flow"],
  ];
  const trustBadges: { Icon: LucideIcon; label: string }[] = [
    { Icon: ShieldCheck, label: "Verified sourcing" },
    { Icon: Clock, label: "Fast response" },
    { Icon: Boxes, label: "Inventory control" },
    { Icon: Wrench, label: "Gearbox expertise" },
  ];

  return (
    <>
      <LoadingScreen />
      <Navbar locale={locale} />
      <PageTransition>
        <section className="relative min-h-screen overflow-hidden pt-20">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2200&q=85)",
            }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#050506_0%,rgba(5,5,6,0.88)_45%,rgba(5,5,6,0.42)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050506] to-transparent" />
          <div className="absolute inset-0 metal-grid opacity-30" />
          <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
            <Reveal>
              <div>
                <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--gold)]">
                  <Sparkles className="h-4 w-4" />
                  {t.heroKicker}
                </div>
                <h1 className="max-w-5xl text-balance text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                  {t.heroTitle}
                </h1>
                <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300">
                  {t.heroCopy}
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/products"
                    className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-black transition hover:bg-[var(--gold)]"
                  >
                    {t.explore} <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={whatsappLink("Hello Auto Top Parts, I want to inquire about gearbox parts.")}
                    className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white transition hover:border-[var(--gold)] hover:text-[var(--gold)]"
                  >
                    <MessageCircle className="h-4 w-4" /> {t.whatsapp}
                  </a>
                </div>
                <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
                  {heroStats.map(([value, label]) => (
                    <div key={label} className="border-l border-white/10 pl-4">
                      <p className="text-2xl font-semibold text-white">{value}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="relative min-h-[34rem] overflow-hidden rounded-[8px] border border-white/10 bg-black shadow-[0_40px_120px_rgba(0,0,0,0.45)]">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url(https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1400&q=85)",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                  <span className="rounded-full border border-white/10 bg-black/55 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur">
                    Workshop-ready supply
                  </span>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--gold)] text-black">
                    <Car className="h-5 w-5" />
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--gold)]">
                    Fast fitment confirmation
                  </p>
                  <h2 className="mt-3 max-w-md text-3xl font-semibold text-white">
                    Send model, year, part photo, or gearbox code.
                  </h2>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {[
                      ["Verified sourcing", "Quality-focused supplier checks"],
                      ["WhatsApp support", "Clear next steps for buyers"],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-[8px] border border-white/10 bg-black/55 p-4 backdrop-blur">
                        <p className="font-semibold text-white">{label}</p>
                        <p className="mt-2 text-sm text-zinc-400">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--gold)]">
                  Company Introduction
                </p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                  Malaysian automotive parts supplier built for trust.
                </h2>
              </div>
              <p className="text-lg leading-8 text-zinc-300">{settings.companyIntro}</p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {trustBadges.map(({ Icon, label }) => (
              <Reveal key={label}>
                <div className="glass rounded-[8px] p-6">
                  <Icon className="h-7 w-7 text-[var(--gold)]" />
                  <p className="mt-5 font-semibold text-white">{label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="border-y border-white/10 bg-white/[0.025] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--gold)]">
                    Featured Products
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold text-white sm:text-5xl">
                    Gearbox and vehicle parts ready for inquiry.
                  </h2>
                </div>
                <Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                  View catalogue <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            <Reveal className="glass rounded-[8px] p-8 lg:col-span-1">
              <Gem className="h-8 w-8 text-[var(--gold)]" />
              <h2 className="mt-5 text-3xl font-semibold text-white">Why choose us</h2>
              <p className="mt-4 leading-7 text-zinc-400">
                Professional sourcing, clear communication, and quality-focused parts support for modern Malaysian workshops.
              </p>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-2 lg:col-span-2">
              {[
                "Specialized gearbox and drivetrain product knowledge",
                "WhatsApp-first support for fast fitment checks",
                "Structured inventory and product management",
                "Premium digital catalogue for easier discovery",
              ].map((item) => (
                <Reveal key={item}>
                  <div className="rounded-[8px] border border-white/10 bg-white/[0.035] p-7">
                    <BadgeCheck className="h-6 w-6 text-[var(--gold)]" />
                    <p className="mt-5 text-lg font-semibold text-white">{item}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-black py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500">
              Brands Supported
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-9">
              {brands.map((brand) => (
                <div key={brand} className="rounded-[8px] border border-white/10 bg-white/[0.035] px-4 py-4 text-center text-sm font-semibold text-zinc-300">
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {["Professional supplier with quick confirmation and clear recommendations.", "The gearbox inquiry process was fast, organized, and confidence-inspiring.", "Premium presentation, serious parts knowledge, and responsive support."].map((quote, index) => (
              <Reveal key={quote} delay={index * 0.08}>
                <div className="glass rounded-[8px] p-7">
                  <p className="text-lg leading-8 text-zinc-200">&ldquo;{quote}&rdquo;</p>
                  <p className="mt-6 text-sm font-semibold uppercase tracking-[0.22em] text-[var(--gold)]">
                    Verified Customer
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[8px] border border-white/10 bg-[#0b0b0d] p-8 shadow-[0_30px_100px_rgba(0,0,0,0.35)] sm:p-12">
            <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[url(https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80)] bg-cover bg-center opacity-30 md:block" />
            <div className="relative max-w-2xl">
              <div className="mb-5 flex gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-black">
                  <ClipboardCheck className="h-5 w-5" />
                </span>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--gold)] text-black">
                  <PhoneCall className="h-5 w-5" />
                </span>
              </div>
              <h2 className="text-3xl font-semibold text-white sm:text-5xl">
                Need a gearbox or vehicle part confirmed today?
              </h2>
              <p className="mt-5 text-zinc-300">
                Send your vehicle model, year, part photo, or gearbox code through WhatsApp for fast assistance.
              </p>
              <a href={whatsappLink("Hello Auto Top Parts, please help confirm a vehicle part.")} className="mt-8 inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-6 text-sm font-semibold text-black">
                <MessageCircle className="h-4 w-4" /> Contact WhatsApp
              </a>
            </div>
          </div>
        </section>
      </PageTransition>
      <Footer />
    </>
  );
}
