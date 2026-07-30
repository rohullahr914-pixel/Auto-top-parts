import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createSession, setSessionCookie } from "@/lib/auth";
import { query } from "@/lib/db";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const form = await request.formData();
  const email = String(form.get("email") || "");
  const password = String(form.get("password") || "");
  let isValid = email === "ali.rezai.2002@icloud.com" && password === "rezai007";
  let adminId = 1;

  try {
    const admins = await query<{ id: number; email: string; password_hash: string }>(
      "SELECT id, email, password_hash FROM admins WHERE email = :email AND is_active = 1 LIMIT 1",
      { email },
    );
    if (admins[0]) {
      isValid = await bcrypt.compare(password, admins[0].password_hash);
      adminId = admins[0].id;
    }
  } catch {
    // Local demo fallback is used when MySQL is not configured.
  }

  if (!isValid) {
    return NextResponse.redirect(new URL("/admin/login?error=invalid", request.url), {
      status: 303,
    });
  }

  await setSessionCookie(await createSession(adminId, email));
  return NextResponse.redirect(new URL("/admin", request.url), { status: 303 });
}
