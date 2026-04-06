// src/utils/password.ts
import { hash, compare, genSalt } from "bcrypt-ts";

/**
 * 加盐+哈希密码（核心函数，对应你的 import）
 * @param plainPassword 明文密码（用户输入的原始密码）
 * @returns 加盐后的哈希密码（可直接存入数据库）
 */
export async function saltAndHashPassword(plainPassword: string): Promise<string> {
  // 1. 生成随机盐（rounds=10 是行业标准，值越高加密越慢，越安全）
  const salt = await genSalt(10);
  // 2. 密码 + 盐 → 哈希（bcrypt 自动拼接盐和密码）
  const hashedPassword = await hash(plainPassword, salt);
  return hashedPassword;
}

/**
 * 验证密码是否匹配（登录时用）
 * @param plainPassword 用户输入的明文密码
 * @param hashedPassword 数据库里存储的哈希密码
 * @returns 是否匹配（true/false）
 */
export async function verifyPassword(
  plainPassword: string,
  hashedPassword: string
): Promise<boolean> {
  // bcrypt 自动从 hashedPassword 中提取盐，和明文密码对比
  return await compare(plainPassword, hashedPassword);
}