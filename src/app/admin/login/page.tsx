import { LockKeyhole } from "lucide-react";
import { Logo } from "@/components/site/Logo";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-4">
      <form action="/api/auth/login" method="post" className="glass w-full max-w-md rounded-[8px] p-8">
        <Logo />
        <div className="mt-8">
          <div className="mb-5 flex items-center gap-3">
            <LockKeyhole className="h-5 w-5 text-[var(--gold)]" />
            <h1 className="text-2xl font-semibold text-white">Secure admin login</h1>
          </div>
          <div className="grid gap-4">
            <input name="email" type="email" required placeholder="Admin email" className="h-12 rounded-[8px] border border-white/10 bg-black/45 px-4 outline-none" />
            <input name="password" type="password" required placeholder="Password" className="h-12 rounded-[8px] border border-white/10 bg-black/45 px-4 outline-none" />
            <button className="h-12 rounded-full bg-[var(--gold)] font-semibold text-black">
              Sign in
            </button>
          </div>
          <p className="mt-5 text-xs leading-6 text-zinc-500">
            Demo fallback: ali.rezai.2002@icloud.com / rezai007. Replace before production and seed a bcrypt password in MySQL.
          </p>
        </div>
      </form>
    </main>
  );
}
