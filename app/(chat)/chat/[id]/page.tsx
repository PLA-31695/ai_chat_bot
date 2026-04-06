import { auth } from "@/app/(auth)/auth";
import Chat from "@/components/auth/chat";
import { DEFAULT_CHAT_MODEL } from '@/src/lib/ai/models'
import { getChatById, getMessagesByChatId } from "@/src/utils/db";
import { convertToUIMessages } from "@/src/utils/util";
import { UIMessage } from "ai";
import { notFound, redirect } from "next/navigation";
import { cookies } from 'next/headers'


export default async function Page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const chat = await getChatById({ id });
    const cookieStore = await cookies();
    const intialChatModel = cookieStore.get('preferredChatModel')?.value || DEFAULT_CHAT_MODEL
     
    if (!chat) {
        notFound();
    }

    // 其他用户不能访问此聊天记录 
    const session = await auth()
    if (!session) {
        redirect('/auth/login')
    }

    if (chat.userId !== session.user.id) {
        notFound();
    }

    const messagesFromDB = await getMessagesByChatId({ id })
    const uiMessages = convertToUIMessages(messagesFromDB)


    return (
        <Chat
            id={id}
            initialChatModel={intialChatModel}
            initialMessages={uiMessages}
        />
    )
}


