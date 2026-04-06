'use client'
import { useChat } from "@ai-sdk/react";
import ChatHeader from "./chat-header";
import ChatMessage from "./chat-message";
import MutilInput from "./mutil-input";
import { generateUUID } from "@/src/utils/util";
import { DefaultChatTransport, UIMessage } from "ai";
import { useDataStream } from "./data-stream-provider";
import { useEffect, useRef, useState } from "react";
import { useSWRConfig } from "swr"
import { unstable_serialize } from "swr/infinite";
import { getChatHistoryPaginationKey } from "./sidebar-history";

export default function Chat({ id, initialChatModel, initialMessages }: {
    id: string
    initialChatModel: string,
    initialMessages: UIMessage[]
}) {
    const [chatModel,setChatModel] = useState(initialChatModel)
    const { mutate } = useSWRConfig()
    const { setDataStream } = useDataStream()
    const chatModelRef = useRef(chatModel)
    useEffect(()=>{
        chatModelRef.current = chatModel
        // console.log(chatModelRef.current)
    },[chatModel])
    
    const { sendMessage,
        messages,
        setMessages,
        status
    } = useChat({
        id,
        messages: initialMessages,
        generateId: generateUUID,
        transport: new DefaultChatTransport({
            prepareSendMessagesRequest: (req) => {
                return {
                    body: {
                        id: req.id,
                        message: req.messages.at(-1),
                        selectedChatModel: chatModelRef.current,
                        ...req.body
                    }
                }
            },

        }),
        onData: (dataPart) => {
            setDataStream((dataStream) => (dataStream ? [...dataStream, dataPart] : []))
        },
        onFinish: (message) => {
            
            mutate(unstable_serialize(getChatHistoryPaginationKey))
        },
        onError: (err) => {
            console.error('错误信息:', err)
        }
    })
    return (

        <div className="flex flex-col overflow-hidden h-screen">
            <ChatHeader />

            <ChatMessage
                chatId={id}
                messages={messages}
                setMessages={setMessages}
                status={status}
            />

            <MutilInput
                changeChatModle={setChatModel}
                initialChatModel={chatModel}
                chatId={id}
                sendMessage={sendMessage}
                status={status}
            />
        </div>




    )
}