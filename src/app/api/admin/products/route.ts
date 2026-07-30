import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { query } from "@/lib/db";

export const runtime = "nodejs";

const productSchema = z.object({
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

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const product = productSchema.parse(await request.json());
    await query(
      `INSERT INTO products (slug, name, category_name, vehicle_brand, product_type, price, primary_image, description, featured)
       VALUES (:slug, :name, :category, :brand, :type, :price, :image, :description, :featured)`,
      product,
    );
    await query(
      "INSERT INTO inventory (product_id, stock_quantity) VALUES (LAST_INSERT_ID(), :stock)",
      { stock: product.stock },
    );
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Product create failed" }, { status: 400 });
  }
}
