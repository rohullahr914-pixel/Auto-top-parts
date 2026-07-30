import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const cookieName = "atp_admin_session";
const secret = new TextEncoder().encode(
  process.env.AUTH_SECRET || "change-this-secret-before-production",
);

export async function createSession(adminId: number, email: string) {
  return new SignJWT({ adminId, email, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(secret);
}

export async function readSession() {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, secret);
    return payload as { adminId: number; email: string; role: string };
  } catch {
    return null;
  }
}

export async function setSessionCookie(token: string) {
  (await cookies()).set(cookieName, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
}

export async function clearSessionCookie() {
  (await cookies()).delete(cookieName);
}

export async function requireAdmin() {
  const session = await readSession();
  if (!session) {
    throw new Error("Unauthorized");
  }
  return session;
}
