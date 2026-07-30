"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search } from "lucide-react";
import { brands, categories, productTypes, products } from "@/lib/data";
import { ProductCard } from "./ProductCard";

export function ProductsExplorer() {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("All");
  const [type, setType] = useState("All");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const haystack = `${product.name} ${product.brand} ${product.type} ${product.category}`.toLowerCase();
      return (
        haystack.includes(query.toLowerCase()) &&
        (brand === "All" || product.brand === brand) &&
        (type === "All" || product.type === type) &&
        (category === "All" || product.category === category)
      );
    });
  }, [brand, category, query, type]);

  const hasFilters = query || brand !== "All" || type !== "All" || category !== "All";

  function resetFilters() {
    setQuery("");
    setBrand("All");
    setType("All");
    setCategory("All");
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="glass rounded-[8px] p-4">
        <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <label className="flex items-center gap-3 rounded-[8px] border border-white/10 bg-black/35 px-4">
            <Search className="h-4 w-4 text-zinc-500" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search gearbox, module, drivetrain..."
              className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-zinc-600"
            />
          </label>
          {[
            { value: category, setter: setCategory, options: ["All", ...categories.map((item) => item.name)] },
            { value: brand, setter: setBrand, options: ["All", ...brands] },
            { value: type, setter: setType, options: ["All", ...productTypes] },
          ].map((filter) => (
            <select
              key={filter.options[1]}
              value={filter.value}
              onChange={(event) => filter.setter(event.target.value)}
              className="h-12 rounded-[8px] border border-white/10 bg-black/60 px-4 text-sm text-white outline-none"
            >
              {filter.options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          ))}
        </div>
        <div className="mt-4 flex flex-col justify-between gap-3 border-t border-white/10 pt-4 text-sm text-zinc-400 sm:flex-row sm:items-center">
          <p>
            Showing <span className="font-semibold text-white">{filtered.length}</span> of{" "}
            <span className="font-semibold text-white">{products.length}</span> products
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/10 px-4 font-semibold text-white transition hover:border-[var(--gold)] hover:text-[var(--gold)]"
            >
              <RotateCcw className="h-4 w-4" /> Reset filters
            </button>
          )}
        </div>
      </div>
      {filtered.length > 0 ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-[8px] border border-white/10 bg-white/[0.035] p-10 text-center">
          <p className="text-xl font-semibold text-white">No matching products found.</p>
          <p className="mt-3 text-zinc-400">Reset filters or send a WhatsApp inquiry for sourcing help.</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-5 text-sm font-semibold text-black"
          >
            <RotateCcw className="h-4 w-4" /> Reset filters
          </button>
        </div>
      )}
    </section>
  );
}
