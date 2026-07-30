import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { SettingsManager } from "@/components/admin/SettingsManager";
import { readSession } from "@/lib/auth";

export default async function AdminSettingsPage() {
  const session = await readSession();
  if (!session) redirect("/admin/login");

  return (
    <AdminShell>
      <SettingsManager />
    </AdminShell>
  );
}
