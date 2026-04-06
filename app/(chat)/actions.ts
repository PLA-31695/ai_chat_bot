'use server'
import { cookies } from "next/headers";


export async function saveChatModelAsCookies(chatModelId: string) {
    const cookieStore = await cookies();
    cookieStore.set('preferredChatModel', chatModelId)
    const cookie = cookieStore.get('preferredChatModel')
    console.log('Saved preferredChatModel in cookies:', cookie?.value);
}