import { auth } from '@/app/(auth)/auth'
import { deleteChatById, generateTitleFromUserMessage, getChatById, getMessagesFromDb, saveChat, saveMessage } from '@/src/utils/db'
import { convertToUIMessages, ErrorResponse, generateUUID } from '@/src/utils/util'
import {
    convertToModelMessages,
    JsonToSseTransformStream,
    createUIMessageStream,
    streamText,
    UIMessage
} from 'ai'
import { myProvider } from '@/src/lib/ai/providers'
import { ChatModel } from '@/src/lib/ai/models'
import { NextRequest } from 'next/server'

export async function POST(req: Request) {
    const session = await auth()
    if (!session) {
        return ErrorResponse('unauthorization',401)
    }
    const userId = session.user.id

    const json = await req.json()

    try {
        const {
            id,
            message,
            selectedChatModel
        }:
            {
                id: string,
                message: any,
                selectedChatModel: ChatModel['id']
            } = json

console.log('selectedChatModel:',selectedChatModel)
        const chat = await getChatById({ id })
        let messagesFromDb: any[] = []
        if (chat) {
            // console.log(chat)
            messagesFromDb = await getMessagesFromDb({ id })

        } else {
            const title = await generateTitleFromUserMessage({ message })
            await saveChat({ id, userId, title })
        }


        const uiMessages = [...convertToUIMessages(messagesFromDb), message]

        await saveMessage({
            messages: [{
                id: message.id,
                chatId: id,
                createdAt: new Date(),
                role: message.role,
                attachments: [],
                parts: message.parts
            }]
        })
        const streamId = generateUUID()
        const simpleSystemPrompt = "You are  professional assistant"
        const stream = createUIMessageStream({
            execute: ({ writer: dataStream }) => {
                const result = streamText({
                    model: myProvider.languageModel(selectedChatModel),
                    system: simpleSystemPrompt,
                    messages: convertToModelMessages(uiMessages)
                })
                // result.consumeStream();
                dataStream.merge(result.toUIMessageStream())
            },

            onFinish: async ({ messages }) => {
                console.log(messages)
                await saveMessage({
                    messages: messages.map(msg => ({
                        id: msg.id,
                        chatId: id,
                        createdAt: new Date(),
                        role: msg.role,
                        attachments: [],
                        parts: msg.parts
                    }))
                })
            },
            onError: (err) => `${err}`,
            generateId: generateUUID,
        })

        return new Response(stream.pipeThrough(new JsonToSseTransformStream()))


    } catch (error) {
        const errMsg = error instanceof Error ? error.message : '服务器内部错误，请稍后重试';
        return ErrorResponse(`请求处理失败：${errMsg}`, 500);
    }

}

export async function DELETE(request: NextRequest) {
    const { searchParams } = await request.nextUrl
    const id = searchParams.get('id')
    if (!id) {
       return  ErrorResponse('缺少必要参数：id', 400);
    }
    const session = await auth()
    if (!session) {
       return  ErrorResponse('未授权，无法删除对话', 401);
    }
    const chat = await getChatById({ id })
    if (chat?.userId !== session.user.id) {
        return  ErrorResponse('无权限删除该对话', 403);
    }


    const deletedChat = await deleteChatById({ id: chat.id })

    return Response.json(deletedChat, { status: 200 })
}


