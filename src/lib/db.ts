import mysql from "mysql2/promise";

let pool: mysql.Pool | undefined;

export function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST || "localhost",
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "auto_top_parts",
      waitForConnections: true,
      connectionLimit: 10,
      namedPlaceholders: true,
    });
  }

  return pool;
}

export async function query<T>(sql: string, params?: Record<string, unknown>) {
  const executor = getPool() as unknown as {
    execute: (
      statement: string,
      values?: Record<string, unknown>,
    ) => Promise<[unknown, unknown]>;
  };
  const [rows] = await executor.execute(sql, params);
  return rows as T[];
}
