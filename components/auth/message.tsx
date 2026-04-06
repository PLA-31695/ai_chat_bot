import { cn } from '@/src/utils/util';
import { UseChatHelpers } from '@ai-sdk/react';
import { UIMessage } from 'ai';
import { SparklesIcon } from 'lucide-react';
import MessageAction from './message-action';
import { Attachment, AttachmentData, AttachmentPreview, AttachmentRemove, Attachments } from '@/src/components/ai-elements/attachments';
import { math } from '@streamdown/math';
import { MessageBranch, MessageContent, MessageResponse, } from '@/src/components/ai-elements/message';
type message = {
  chatId: string;
  status: UseChatHelpers<UIMessage>['status'];
  message: UIMessage;
  setMessages: UseChatHelpers<UIMessage>['setMessages'];
}

const generateUniqueId = (prefix: string, index: number) => {
  // 组合前缀+时间戳+索引，确保id唯一
  return `${prefix}-${Date.now()}-${index}`;
};

export default function Message({ chatId, message, setMessages, status }: message) {
  const attachments: AttachmentData[] = message.parts.filter((part) => part.type == 'file').map((part, index) => ({
    ...part,
    id: generateUniqueId('attachment', index)
  }

  ))
  return (
    <div className="mt-4 w-full">
      <div className={cn("flex items-start gap-2 ",
        {
          "justify-start": message.role == 'assistant',
          "justify-end": message.role == 'user'
        })}>


        {
          message.role == 'assistant' && (
            <div className='flex  flex-shrink-0 size-8 items-center justify-center border rounded-full ring-1 ring-border'>
              <SparklesIcon size={14} />
            </div>

          )
        }

        <div  className={cn("flex flex-col gap-2",{
          "w-full": message.role == 'assistant',
          "w-fit" : message.role == 'user'
        })}>
        

          {
            status === 'streaming' && message.role === 'assistant' && (
              <div className="animate-pulse text-sm text-gray-500">
                AI is typing...
              </div>
            )
          }
          {attachments.length > 0 && (
            <Attachments variant="grid">
              {attachments.map((file, index) => (
                <Attachment
                  key={index}
                  data={file}
                >
                  <AttachmentPreview />
                  <AttachmentRemove />
                </Attachment>
              ))}
            </Attachments>
          )}
          {message.parts?.map((part, index) => {
            const { type } = part
            if (type == 'text') {
              return (
                <div key={index} className={cn("rounded-lg whitespace-pre-wrap p-2",
                  {
                    "bg-white w-full text-black": message.role == 'assistant',
                    "bg-blue-500   text-white p-2": message.role == 'user'
                  })}>
                  {
                    message.role === 'assistant' ? (
                      <MessageContent key={index}>
                        <MessageResponse>
                          {part.text}
                        </MessageResponse>
                      </MessageContent>
                    ) : (
                      <div className='w-fit'>{ part.text }</div>
                      
                    )

                  }



                </div>

              )
            }
          })
          }
          <MessageAction
            message={message}
          ></MessageAction>
        </div>




      </div>
    </div>
  )
}


export const ThinkingMessage = () => {
  return (
    <div
      className="group/message fade-in w-full animate-in duration-300"
    >
      <div className="flex items-start justify-start gap-3">
        <div className="-mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-background ring-1 ring-border">
          <div className="animate-pulse">
            <SparklesIcon size={14} />
          </div>
        </div>

        <div className="flex w-full flex-col gap-2 md:gap-4">
          <div className="flex items-center gap-1 p-0 text-muted-foreground text-sm">
            <span className="animate-pulse">Thinking</span>
            <span className="inline-flex">
              <span className="animate-bounce [animation-delay:0ms]">.</span>
              <span className="animate-bounce [animation-delay:150ms]">.</span>
              <span className="animate-bounce [animation-delay:300ms]">.</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};