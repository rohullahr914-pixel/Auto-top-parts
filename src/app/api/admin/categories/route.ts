import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { query } from "@/lib/db";

export const runtime = "nodejs";

const categorySchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const category = categorySchema.parse(await request.json());
    await query(
      "INSERT INTO categories (name, slug, description) VALUES (:name, :slug, :description)",
      category,
    );
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Category create failed" }, { status: 400 });
  }
}
