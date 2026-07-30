import Link from "next/link";
import { ArrowUpRight, Gauge, MessageCircle, ShieldCheck } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[8px] border border-white/10 bg-[#0c0c0f] transition duration-300 hover:-translate-y-1 hover:border-[var(--gold)]/60 hover:bg-[#111116] hover:shadow-[0_24px_80px_rgba(0,0,0,0.38)]"
    >
      <div className="relative h-60 overflow-hidden bg-black">
        <div
          className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105"
          style={{ backgroundImage: `url(${product.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
        <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
          <ShieldCheck className="h-3.5 w-3.5 text-[var(--gold)]" />
          Inspected
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
          <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-black">
            {product.brand}
          </span>
          <span className="rounded-full border border-white/15 bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
            {product.type}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold leading-7 text-white">{product.name}</h3>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-zinc-400">
          {product.description}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
          <span className="font-semibold text-[var(--gold)]">
            {formatCurrency(product.price)}
          </span>
          <span className="inline-flex items-center gap-2 text-xs text-zinc-400">
            <Gauge className="h-4 w-4" /> {product.stock} in stock
          </span>
        </div>
        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-white">
            View details <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
          </span>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--gold)] text-black">
            <MessageCircle className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
