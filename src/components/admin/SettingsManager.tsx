"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import { settings as seedSettings } from "@/lib/data";

export function SettingsManager() {
  const [settings, setSettings] = useState(seedSettings);
  const fields = [
    ["logoUrl", "Logo URL"],
    ["whatsapp", "WhatsApp number"],
    ["email", "Email"],
    ["tiktok", "TikTok link"],
    ["address", "Company address"],
    ["mapsEmbed", "Google Maps embed"],
    ["companyIntro", "Homepage introduction"],
  ] as const;

  async function saveSettings(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
  }

  return (
    <form onSubmit={saveSettings} className="glass max-w-4xl rounded-[8px] p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Website settings</h2>
          <p className="mt-1 text-sm text-zinc-500">Manage logo, contact channels, map, and homepage content.</p>
        </div>
        <Save className="h-5 w-5 text-[var(--gold)]" />
      </div>
      <div className="grid gap-4">
        {fields.map(([key, label]) =>
          key === "companyIntro" ? (
            <textarea key={key} value={settings[key]} onChange={(event) => setSettings({ ...settings, [key]: event.target.value })} rows={5} className="rounded-[8px] border border-white/10 bg-black/45 p-4 outline-none" placeholder={label} />
          ) : (
            <input key={key} value={settings[key]} onChange={(event) => setSettings({ ...settings, [key]: event.target.value })} className="h-12 rounded-[8px] border border-white/10 bg-black/45 px-4 outline-none" placeholder={label} />
          ),
        )}
        <button className="h-12 rounded-full bg-[var(--gold)] font-semibold text-black">
          Save settings
        </button>
      </div>
    </form>
  );
}
