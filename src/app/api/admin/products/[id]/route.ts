import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { query } from "@/lib/db";

export const runtime = "nodejs";

const updateSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  category: z.string().min(1),
  brand: z.string().min(1),
  type: z.string().min(1),
  price: z.number().nonnegative(),
  stock: z.number().int().nonnegative(),
  image: z.string().optional(),
  description: z.string().optional(),
  featured: z.boolean().optional(),
});

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAdmin();
    const { id } = await params;
    const product = updateSchema.parse(await request.json());
    await query(
      `UPDATE products SET slug = :slug, name = :name, category_name = :category,
       vehicle_brand = :brand, product_type = :type, price = :price,
       primary_image = :image, description = :description, featured = :featured
       WHERE id = :id`,
      { ...product, id: Number(id) },
    );
    await query(
      "UPDATE inventory SET stock_quantity = :stock WHERE product_id = :id",
      { stock: product.stock, id: Number(id) },
    );
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Product update failed" }, { status: 400 });
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAdmin();
    const { id } = await params;
    await query("DELETE FROM products WHERE id = :id", { id: Number(id) });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Product delete failed" }, { status: 400 });
  }
}
