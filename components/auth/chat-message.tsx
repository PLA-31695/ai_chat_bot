import { UIMessage } from "ai";
import Greeting from "./greeting"
import { UseChatHelpers } from "@ai-sdk/react";
import Message, { ThinkingMessage } from "./message";
import { ArrowDown } from "lucide-react";
import { useRef } from "react";
import { useScrollToBottom } from "@/hooks/use-scroll-to-bottom";

type ChatMessageProps = {
    chatId: string;
    status: UseChatHelpers<UIMessage>['status'];
    messages: UIMessage[];
    setMessages: UseChatHelpers<UIMessage>['setMessages'];
}
export default function ChatMessage(
    { chatId, messages, setMessages, status }: ChatMessageProps
) {
    
    const { isAtBottom, containerRef, scrollToBottom } = useScrollToBottom()
    return (
        <div className="relative flex-1 max-h-[80vh]"  >
            <div ref={containerRef} className="h-full w-full overflow-y-scroll">
                <div className="mx-auto flex max-w-4xl  flex-col py-4 px-2">
                    {
                        messages.length === 0 && <Greeting />
                    }


                    {messages.map((message, index) => (
                        
                        <Message
                            chatId={chatId}
                            key={message.id}
                            message={message}
                            status={status}
                            setMessages={setMessages}
                        ></Message>
                    ))}
                    {
                        status == "submitted" && <ThinkingMessage />
                    }
                </div>
            </div>

            {
                !isAtBottom && (
                    <button type='button' onClick={() => scrollToBottom()} className={`absolute bottom-4 right-1/2 rounded-full bg-gray-200 p-2 shadow-lg hover:bg-gray-300 active:scale-95 transition-transform `}  >
                        <ArrowDown />
                    </button>
                )
            }


        </div>
    )
}