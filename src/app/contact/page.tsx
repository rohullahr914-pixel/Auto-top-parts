import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Music2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { Reveal } from "@/components/site/Motion";
import { settings, whatsappLink } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Auto Top Parts Malaysia for gearbox and vehicle parts inquiries.",
};

export default function ContactPage() {
  const contactItems: { Icon: LucideIcon; label: string; value: string }[] = [
    { Icon: MessageCircle, label: "WhatsApp", value: `+${settings.whatsapp}` },
    { Icon: Mail, label: "Email", value: settings.email },
    { Icon: Music2, label: "TikTok", value: "@autotopparts" },
    { Icon: MapPin, label: "Address", value: settings.address },
  ];

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--gold)]">
            Contact System
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            Fast support for gearbox and automotive parts.
          </h1>
        </Reveal>
        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="glass rounded-[8px] p-7">
            <form action="/api/messages" method="post" className="grid gap-4">
              <input name="name" required placeholder="Name" className="h-12 rounded-[8px] border border-white/10 bg-black/45 px-4 outline-none" />
              <input name="email" required type="email" placeholder="Email" className="h-12 rounded-[8px] border border-white/10 bg-black/45 px-4 outline-none" />
              <input name="phone" placeholder="Phone / WhatsApp" className="h-12 rounded-[8px] border border-white/10 bg-black/45 px-4 outline-none" />
              <textarea name="message" required rows={6} placeholder="Tell us your vehicle model, year, part code, or issue." className="rounded-[8px] border border-white/10 bg-black/45 p-4 outline-none" />
              <button className="h-12 rounded-full bg-[var(--gold)] font-semibold text-black" type="submit">
                Send Email Inquiry
              </button>
              <a href={whatsappLink("Hello Auto Top Parts, I need support with a vehicle part.")} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 font-semibold text-white">
                <MessageCircle className="h-4 w-4" /> WhatsApp Now
              </a>
            </form>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid gap-4 sm:grid-cols-2">
              {contactItems.map(({ Icon, label, value }) => (
                <div key={label} className="rounded-[8px] border border-white/10 bg-white/[0.035] p-6">
                  <Icon className="h-6 w-6 text-[var(--gold)]" />
                  <p className="mt-4 text-sm uppercase tracking-[0.24em] text-zinc-500">{label}</p>
                  <p className="mt-2 font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>
            <iframe
              title="Auto Top Parts map"
              src={settings.mapsEmbed}
              className="mt-6 h-80 w-full rounded-[8px] border border-white/10 grayscale"
              loading="lazy"
            />
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
