import { redirect } from "next/navigation";
import { Activity, Boxes, MessageSquare, PackageCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { products } from "@/lib/data";
import { readSession } from "@/lib/auth";

export default async function AdminPage() {
  const session = await readSession();
  if (!session) redirect("/admin/login");
  const inventory = products.reduce((sum, item) => sum + item.stock, 0);
  const value = products.reduce((sum, item) => sum + item.stock * item.price, 0);
  const stats: { Icon: LucideIcon; label: string; value: string | number }[] = [
    { Icon: Boxes, label: "Products", value: products.length },
    { Icon: PackageCheck, label: "Inventory Units", value: inventory },
    { Icon: Activity, label: "Inventory Value", value: `RM ${value.toLocaleString("en-MY")}` },
    { Icon: MessageSquare, label: "New Messages", value: 12 },
  ];

  return (
    <AdminShell>
      <div className="grid gap-4 md:grid-cols-4">
        {stats.map(({ Icon, label, value }) => (
          <div key={label} className="glass rounded-[8px] p-6">
            <Icon className="h-6 w-6 text-[var(--gold)]" />
            <p className="mt-5 text-sm uppercase tracking-[0.22em] text-zinc-500">{label}</p>
            <p className="mt-2 text-3xl font-semibold">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-[8px] p-6">
          <h2 className="text-xl font-semibold">Dashboard analytics</h2>
          <div className="mt-6 grid gap-4">
            {["WhatsApp inquiry conversion", "Featured product engagement", "Low-stock monitoring", "Catalogue search usage"].map((metric, index) => (
              <div key={metric}>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-300">{metric}</span>
                  <span className="text-[var(--gold)]">{78 - index * 9}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-[var(--gold)]" style={{ width: `${78 - index * 9}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="glass rounded-[8px] p-6">
          <h2 className="text-xl font-semibold">Admin capabilities</h2>
          <div className="mt-5 grid gap-3 text-sm text-zinc-300">
            {["Add, edit, delete products", "Manage categories and inventory", "Upload product images", "Manage prices and featured products", "Control logo, WhatsApp, email, TikTok, address, map, banners, and homepage content"].map((item) => (
              <div key={item} className="rounded-[8px] border border-white/10 bg-black/30 p-4">{item}</div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
