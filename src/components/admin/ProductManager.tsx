"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { categories, products as seedProducts } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import type { Product } from "@/lib/types";

const emptyProduct = {
  name: "",
  brand: "",
  type: "Gearbox",
  category: "Gearbox Systems",
  price: 0,
  stock: 0,
  image: "",
  description: "",
};

export function ProductManager() {
  const [products, setProducts] = useState(seedProducts);
  const [form, setForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState<number | null>(null);

  async function saveProduct(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = {
      ...form,
      slug: form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      featured: false,
      gallery: [],
      specs: ["Admin managed", "Inventory tracked"],
    };

    if (editingId) {
      await fetch(`/api/admin/products/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setProducts((items) => items.map((item) => (item.id === editingId ? { ...item, ...payload } as Product : item)));
    } else {
      const id = Date.now();
      await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setProducts((items) => [{ ...payload, id } as Product, ...items]);
    }

    setEditingId(null);
    setForm(emptyProduct);
  }

  function editProduct(product: Product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      brand: product.brand,
      type: product.type,
      category: product.category,
      price: product.price,
      stock: product.stock,
      image: product.image,
      description: product.description,
    });
  }

  async function deleteProduct(id: number) {
    await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    setProducts((items) => items.filter((item) => item.id !== id));
  }

  return (
    <div className="grid gap-8 xl:grid-cols-[0.75fr_1.25fr]">
      <form onSubmit={saveProduct} className="glass rounded-[8px] p-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold">{editingId ? "Edit product" : "Add product"}</h2>
          <Plus className="h-5 w-5 text-[var(--gold)]" />
        </div>
        <div className="grid gap-4">
          {[
            ["name", "Product name"],
            ["brand", "Vehicle brand"],
            ["type", "Product type"],
            ["image", "Image URL"],
          ].map(([key, label]) => (
            <input
              key={key}
              required
              value={String(form[key as keyof typeof form])}
              onChange={(event) => setForm({ ...form, [key]: event.target.value })}
              placeholder={label}
              className="h-12 rounded-[8px] border border-white/10 bg-black/45 px-4 outline-none"
            />
          ))}
          <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className="h-12 rounded-[8px] border border-white/10 bg-black/45 px-4 outline-none">
            {categories.map((category) => (
              <option key={category.id}>{category.name}</option>
            ))}
          </select>
          <div className="grid gap-4 sm:grid-cols-2">
            <input type="number" value={form.price} onChange={(event) => setForm({ ...form, price: Number(event.target.value) })} placeholder="Price" className="h-12 rounded-[8px] border border-white/10 bg-black/45 px-4 outline-none" />
            <input type="number" value={form.stock} onChange={(event) => setForm({ ...form, stock: Number(event.target.value) })} placeholder="Stock" className="h-12 rounded-[8px] border border-white/10 bg-black/45 px-4 outline-none" />
          </div>
          <textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="Description" rows={5} className="rounded-[8px] border border-white/10 bg-black/45 p-4 outline-none" />
          <button className="h-12 rounded-full bg-[var(--gold)] font-semibold text-black">
            {editingId ? "Save changes" : "Create product"}
          </button>
        </div>
      </form>
      <div className="glass overflow-hidden rounded-[8px]">
        <div className="border-b border-white/10 p-6">
          <h2 className="text-xl font-semibold">Inventory products</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-white/[0.035] text-xs uppercase tracking-[0.18em] text-zinc-500">
              <tr>
                <th className="px-5 py-4">Product</th>
                <th className="px-5 py-4">Brand</th>
                <th className="px-5 py-4">Price</th>
                <th className="px-5 py-4">Stock</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-t border-white/10">
                  <td className="px-5 py-4 font-medium">{product.name}</td>
                  <td className="px-5 py-4 text-zinc-400">{product.brand}</td>
                  <td className="px-5 py-4 text-[var(--gold)]">{formatCurrency(product.price)}</td>
                  <td className="px-5 py-4">{product.stock}</td>
                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <button type="button" onClick={() => editProduct(product)} className="rounded-full border border-white/10 p-2">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button type="button" onClick={() => deleteProduct(product.id)} className="rounded-full border border-white/10 p-2 text-red-300">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
