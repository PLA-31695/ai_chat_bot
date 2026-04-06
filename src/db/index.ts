import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg"; // Neon 用 pg 的 Pool 而非 mysql 连接池

// 1. 配置 Neon 连接池（复用连接，适配无服务特性）
const pool = new Pool({
  connectionString: process.env.DATABASE_URL!,
  // Neon 强制 SSL，连接字符串已带 sslmode=require，无需额外配置
  // 若连接失败，可显式添加 SSL 配置：
  // ssl: { rejectUnauthorized: false },
});

// 2. 初始化 Drizzle ORM 实例（绑定 Neon 连接池）
export const db = drizzle(pool);

// 3. 导出类型（TypeScript 类型安全）
export type DbClient = typeof db;