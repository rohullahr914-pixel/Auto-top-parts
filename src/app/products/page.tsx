import type { Metadata } from "next";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { PageTransition, Reveal } from "@/components/site/Motion";
import { ProductsExplorer } from "@/components/site/ProductsExplorer";

export const metadata: Metadata = {
  title: "Products",
  description: "Search gearbox systems, vehicle parts, modules, and drivetrain components from Auto Top Parts Malaysia.",
};

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <PageTransition>
        <section className="relative overflow-hidden px-4 pb-12 pt-36 sm:px-6 lg:px-8">
          <div className="absolute inset-0 metal-grid opacity-25" />
          <Reveal className="relative mx-auto max-w-7xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--gold)]">
              Product Catalogue
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              Premium gearbox and vehicle parts discovery.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
              Search by brand, category, or product type. Every product page is built for fast WhatsApp inquiry and workshop-ready decisions.
            </p>
          </Reveal>
        </section>
        <ProductsExplorer />
      </PageTransition>
      <Footer />
    </>
  );
}
