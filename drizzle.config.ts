// drizzle.config.ts（最终可运行版，适配 v0.31.8 + Neon）
import type { Config } from "drizzle-kit";
import dotenv from "dotenv";
dotenv.config();

export default {
  schema: "./src/lib/db/schema", // Schema 输出目录
  out: "./src/lib/db/migrations", // 迁移文件目录
  dialect: "postgresql", // ✅ 新增：必填字段，指定 PG 方言（解决第一个报错）
  driver: "pglite", // ✅ 改用 pglite（新版唯一兼容 PG 的 driver，解决第二个报错）
  dbCredentials: {
    url: process.env.DATABASE_URL!, // Neon 连接字符串（带 sslmode=require）
    // Neon 强制 SSL，补充配置
    ssl: {
      rejectUnauthorized: false, // 兼容 Neon 的 SSL 证书
    },
  },
  strict: true,
  verbose: true,
} satisfies Config;