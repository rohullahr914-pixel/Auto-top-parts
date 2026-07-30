import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, Gauge, MessageCircle, PackageCheck, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Motion";
import { products, whatsappLink } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return {
    title: product?.name || "Product",
    description: product?.description,
  };
}

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <Link href="/products" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 transition hover:text-white">
          <ArrowLeft className="h-4 w-4" /> Back to catalogue
        </Link>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="overflow-hidden rounded-[8px] border border-white/10 bg-white/[0.035]">
              <div
                className="h-[32rem] bg-cover bg-center"
                style={{ backgroundImage: `url(${product.image})` }}
              />
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {product.gallery.map((image) => (
                <div key={image} className="h-44 rounded-[8px] border border-white/10 bg-cover bg-center" style={{ backgroundImage: `url(${image})` }} />
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold)]">
                <ShieldCheck className="h-3.5 w-3.5" /> {product.brand}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-300">
                <Gauge className="h-3.5 w-3.5" /> {product.type}
              </span>
            </div>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              {product.name}
            </h1>
            <p className="mt-6 text-lg leading-8 text-zinc-300">{product.description}</p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="glass rounded-[8px] p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Price</p>
                <p className="mt-2 text-2xl font-semibold text-[var(--gold)]">{formatCurrency(product.price)}</p>
              </div>
              <div className="glass rounded-[8px] p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Stock</p>
                <p className="mt-2 text-2xl font-semibold text-white">{product.stock} units</p>
              </div>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href={whatsappLink(`Hello Auto Top Parts, I want to inquire about ${product.name}.`)}
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-6 text-sm font-semibold text-black transition hover:bg-white"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Inquiry
              </a>
              <Link
                href="/contact"
                className="inline-flex h-13 items-center justify-center rounded-full border border-white/15 px-6 text-sm font-semibold text-white transition hover:border-[var(--gold)] hover:text-[var(--gold)]"
              >
                Contact form
              </Link>
            </div>
            <div className="mt-8 rounded-[8px] border border-white/10 bg-white/[0.035] p-6">
              <h2 className="font-semibold text-white">Product specifications</h2>
              <div className="mt-4 grid gap-3">
                {product.specs.map((spec) => (
                  <div key={spec} className="flex items-center gap-3 text-sm text-zinc-300">
                    <PackageCheck className="h-4 w-4 text-[var(--gold)]" /> {spec}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="text-3xl font-semibold text-white">Related products</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
