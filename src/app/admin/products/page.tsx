import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { ProductManager } from "@/components/admin/ProductManager";
import { readSession } from "@/lib/auth";

export default async function AdminProductsPage() {
  const session = await readSession();
  if (!session) redirect("/admin/login");

  return (
    <AdminShell>
      <ProductManager />
    </AdminShell>
  );
}
