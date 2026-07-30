import Link from "next/link";
import { BarChart3, Boxes, ImagePlus, LogOut, Settings } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Logo } from "@/components/site/Logo";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const navItems: { href: string; Icon: LucideIcon; label: string }[] = [
    { href: "/admin", Icon: BarChart3, label: "Dashboard" },
    { href: "/admin/products", Icon: Boxes, label: "Products" },
    { href: "/admin/settings", Icon: Settings, label: "Settings" },
  ];

  return (
    <div className="min-h-screen bg-[#070708] text-white">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-white/10 bg-black/70 p-6 backdrop-blur-xl lg:block">
        <Logo />
        <nav className="mt-10 grid gap-2 text-sm text-zinc-300">
          {navItems.map(({ href, Icon, label }) => (
            <Link key={href} href={href} className="flex items-center gap-3 rounded-[8px] px-4 py-3 transition hover:bg-white/10 hover:text-white">
              <Icon className="h-4 w-4 text-[var(--gold)]" />
              {label}
            </Link>
          ))}
        </nav>
        <form action="/api/auth/logout" method="post" className="absolute bottom-6 left-6 right-6">
          <button className="flex w-full items-center gap-3 rounded-[8px] border border-white/10 px-4 py-3 text-sm text-zinc-300">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </form>
      </aside>
      <main className="lg:pl-72">
        <div className="border-b border-white/10 bg-black/50 px-4 py-5 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--gold)]">Admin Panel</p>
              <h1 className="mt-1 text-2xl font-semibold">Auto Top Parts Control Center</h1>
            </div>
            <ImagePlus className="h-6 w-6 text-zinc-500" />
          </div>
        </div>
        <div className="px-4 py-8 sm:px-6 lg:px-8">{children}</div>
      </main>
    </div>
  );
}
