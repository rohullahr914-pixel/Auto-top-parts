import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { query } from "@/lib/db";

export const runtime = "nodejs";

export async function PUT(request: Request) {
  try {
    await requireAdmin();
    const settings = await request.json();
    await Promise.all(
      Object.entries(settings).map(([key, value]) =>
        query(
          `INSERT INTO settings (setting_key, setting_value)
           VALUES (:keyName, :valueText)
           ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
          { keyName: key, valueText: String(value) },
        ),
      ),
    );
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Settings update failed" }, { status: 400 });
  }
}
