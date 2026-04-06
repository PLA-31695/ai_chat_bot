// src/utils/db.ts
import { db } from "@/src/db/index"; // 你的 Drizzle 数据库连接实例
import { user, chat, messageV2, stream } from "@/src/lib/db/migrations/schema"; // 你的 User 表 Schema
import { eq, asc, and, SQL, lt, gt } from "drizzle-orm";
import { ca } from "zod/v4/locales";
import { saltAndHashPassword } from "./password";
import { generateText, UIMessage } from "ai";
import { titlePrompt } from "../lib/constants";
import { getTextFromMessage } from "./util";
import { myProvider } from "../lib/ai/providers";
import { DBMessage } from "@/src/lib/types";

import { Chat } from "@/src/lib/db/migrations/schema";
import { number } from "zod";
/**
 * 从 Neon 数据库查询用户（仅通过邮箱，唯一键）
 * @param email 用户邮箱（唯一标识）
 * @returns 用户信息（无则返回 null）
 */
export async function getUserFromDb(email: string) {
  try {
    // Drizzle 查询：根据邮箱查用户（返回数组，取第一个）
    const [account] = await db
      .select() // 查询所有字段（也可指定字段：select({ id: users.id, email: users.email })）
      .from(user)
      .where(eq(user.email, email)); // 唯一条件：邮箱匹配

    return account || null; // 无用户返回 null，有则返回用户对象
  } catch (error) {
    console.error("查询用户失败：", error);
    return null; // 异常时返回 null，避免程序崩溃
  }
}

export async function createGuestUser() {
  const UUID = crypto.randomUUID();
  const password = await saltAndHashPassword(UUID);

  try {
    return await db
      .insert(user)
      .values({
        email: `guest_${Date.now()}@Guest.com`,
        password: password,
      })
      .returning({
        id: user.id,
        email: user.email,
      }); // 返回插入的记录
  } catch (error) {
    console.error("创建访客用户失败：", error);
    return null;
  }
}

export async function getChatById({ id }: { id: string }) {
  try {
    const [selectedChat] = await db.select()
      .from(chat)
      .where(eq(chat.id, id))
    if (!selectedChat) {
      return null
    }
    return selectedChat
  } catch (err) {
    throw new Error(`getChatById error :${err}`)
  }
}

export async function deleteChatById({ id }:{ id: string }) {
  try {
    // 必须删除外键约束
    await db.delete(messageV2).where(eq(messageV2.chatId, id))
    await db.delete(stream).where(eq(stream.chatId,id))
    const [chartsDelete] = await db.delete(chat)
    .where(eq(chat.id, id)).returning()
    return chartsDelete
  } catch (error) {
    throw new Error(`DeleteChatById error:${error}`)
  }
}

export async function getMessagesByChatId({ id }: { id: string }) {
  try {
    const messages = await db.select()
      .from(messageV2)
      .where(eq(messageV2.chatId, id))
    // console.log(messages)
    return messages
  } catch (error) {
    throw new Error(`getMessageByChatId error :${error}`)
  }
}

export async function getChatByUserId({
  id,
  limit,
  startingAfter,
  endingBefore
}: {
  id: string,
  limit: string,
  startingAfter: string | null
  endingBefore: string | null
}) {
  try {
    const extendLimit = Number(limit) + 1
    const query = (whereCondition?: SQL<any>) =>
      db.select()
        .from(chat)
        .where(
          whereCondition ?
            and(whereCondition, eq(chat.userId, id))
            : eq(chat.userId, id)
        )
        .orderBy(asc(chat.createdAt))
        .limit(extendLimit);


    let filterChats: Chat[] = []


    if (startingAfter) {
      const [selectedChat] = await db.select()
        .from(chat)
        .where(eq(chat.userId, startingAfter))
        .limit(1)

      if (!selectedChat) {
        throw new Error(`Chat with id ${startingAfter} not found`)
      }

      filterChats = await query(lt(chat.createdAt, selectedChat.createdAt))
    } else if (endingBefore) {
      const [selectedChat] = await db.select()
        .from(chat)
        .where(eq(chat.userId, endingBefore))
        .limit(1)

      if (!selectedChat) {
        throw new Error(`Chat with id ${endingBefore} not found`)
      }

      filterChats = await query(gt(chat.createdAt, selectedChat.createdAt))
    } else {
      filterChats = await query()
    }

    const hasMore = filterChats.length > Number(limit)
    return {
      chats: hasMore ? filterChats.slice(0, Number(limit)) : filterChats,
      hasMore
    }
  } catch (error) {
    throw new Error(`getChatByUserId error :${error}`)
  }
}

export async function generateTitleFromUserMessage({ message }: { message: UIMessage }) {
  const { text: title } = await generateText({
    model: myProvider.languageModel('title-model'),
    system: titlePrompt,
    prompt: getTextFromMessage(message)
  })
  return title
}

export async function saveChat({
  id,
  userId,
  title,
  visibility
}: {
  id: string
  userId: string,
  title: string,
  visibility?: string
}) {
  try {
    return await db.insert(chat)
      .values({
        id,
        createdAt: new Date().toISOString(),
        userId,
        title,
        // visibility
      })
  } catch (error) {
    throw new Error(`server failed :${error}`)
  }
}

export async function saveMessage({ messages }: { messages: any[] }) {
  try {
    return await db.insert(messageV2).values(
      messages
    )
  } catch (error) {
    throw new Error(`saveMessge error :${error}`)
  }
}

export async function getMessagesFromDb({ id }: { id: string }) {
  try {
    return await db.select()
      .from(messageV2)
      .where(eq(messageV2.chatId, id))
      .orderBy(asc(messageV2.createdAt))
  } catch (error) {
    throw new Error(`getMessageFromDb failed ${error}`)
  }
}