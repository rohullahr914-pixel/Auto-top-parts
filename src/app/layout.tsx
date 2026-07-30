import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://autotopparts.com"),
  title: {
    default: "Auto Top Parts | Premium Gearbox & Vehicle Parts Malaysia",
    template: "%s | Auto Top Parts",
  },
  description:
    "Trusted Malaysian gearbox specialist and automotive parts supplier with fast WhatsApp support, premium sourcing, and professional vehicle parts solutions.",
  keywords: [
    "Auto Top Parts",
    "Malaysia auto parts",
    "gearbox parts Malaysia",
    "vehicle parts supplier",
    "automotive gearbox specialist",
  ],
  openGraph: {
    title: "Auto Top Parts",
    description: "Premium gearbox and vehicle parts supplier in Malaysia.",
    images: ["/brand/top-auto-parts-logo.jpeg"],
    type: "website",
  },
  icons: {
    icon: "/brand/top-auto-parts-logo.jpeg",
    shortcut: "/brand/top-auto-parts-logo.jpeg",
    apple: "/brand/top-auto-parts-logo.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
