import { NextResponse } from "next/server";
import { z } from "zod";
import { query } from "@/lib/db";

export const runtime = "nodejs";

const messageSchema = z.object({
  name: z.string().min(1),
  email: z.email(),
  phone: z.string().optional(),
  message: z.string().min(1),
});

export async function POST(request: Request) {
  const form = await request.formData();
  const payload = messageSchema.parse({
    name: String(form.get("name") || ""),
    email: String(form.get("email") || ""),
    phone: String(form.get("phone") || ""),
    message: String(form.get("message") || ""),
  });

  try {
    await query(
      "INSERT INTO messages (name, email, phone, message) VALUES (:name, :email, :phone, :message)",
      payload,
    );
  } catch {
    // Contact form still redirects in local demo mode when MySQL is not configured.
  }

  return NextResponse.redirect(new URL("/contact?sent=1", request.url), { status: 303 });
}
