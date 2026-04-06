'use client'
import {
    PromptInput,
    PromptInputToolbar,
    PromptInputTools,
    PromptInputTextarea,
    PromptInputModelSelect,
    PromptInputModelSelectContent,
    PromptInputSubmit
} from "@/components/auth/prompt-input"
import { Attachment } from "@/src/lib/types"
import { memo, useRef, useState } from "react"
import PreviewAttachment from "./preview-attachment"
import { ArrowUpIcon, ChevronDownIcon, CpuIcon, PaperclipIcon } from "lucide-react"
import { Button } from "../ui/button"
import { UseChatHelpers, UIMessage } from "@ai-sdk/react"
import { chatModels } from "@/src/lib/ai/models"
import { SelectItem, Trigger } from "@radix-ui/react-select"
import { useRouter } from 'next/navigation'
import { ChatRequestOptions, CreateUIMessage, FileUIPart } from "ai"
import Image from 'next/image'
import { saveChatModelAsCookies } from "@/app/(chat)/actions"

export default function MutilInput({
    changeChatModle,
    initialChatModel,
    chatId,
    sendMessage,
    status
}: {
    changeChatModle: (modelId: string) => void,
    initialChatModel: string,
    chatId: string,
    sendMessage: UseChatHelpers<UIMessage>["sendMessage"]
    status: UseChatHelpers<UIMessage>["status"]
}) {

    const router = useRouter()
    const fileInputRef = useRef<HTMLInputElement>(null)

    const [Input, setInput] = useState("")

    const [attachments, setAttachments] = useState<Attachment[]>([])
    const [uploadQueue, setUploadQueue] = useState<string[]>([])

    function PureAttachmentsButton({
        fileInputRef,
        selectedModelId,
        status
    }: {
        fileInputRef: React.RefObject<HTMLInputElement | null>;
        selectedModelId: string;
        status: UseChatHelpers<UIMessage>["status"]
    }) {
        const isReasoningModel = selectedModelId === "chat-model-reasoning"
        return (

            <Button
                className="aspect-square h-8 rounded-lg p-1 transition-colors hover:bg-accent"
                variant="ghost"
                disabled={status !== "ready" || isReasoningModel}
                onClick={
                    (e) => {
                        e.preventDefault()
                        fileInputRef.current?.click()
                    }
                }
            >
                <PaperclipIcon></PaperclipIcon>
            </Button>
        )

    }

    const AttachmentsButton = memo(PureAttachmentsButton)

    function ModelSelectorCompact({
        onModelChange,
        selectedModelId
    }: {
        onModelChange: (modelId: string) => void
        selectedModelId: string
    }) {
        const [optimisticModelId, setOptimisticModelId] = useState(selectedModelId)
        const selectedModel = chatModels.find((model) => (model.id === optimisticModelId))
        const handleModelChange = (modelName: string) => {
            const changeModel = chatModels.find((model) => (model.name === modelName))
            if (changeModel) {
                setOptimisticModelId(changeModel.id)
                onModelChange(changeModel.id)
                saveChatModelAsCookies(changeModel.id)
            }
        }
        return (
            <PromptInputModelSelect
                value={selectedModel?.name}
                onValueChange={handleModelChange}
            >
                <Trigger asChild>
                    <Button className="h-8 px-2" variant="ghost">
                        <CpuIcon size={16} />
                        <span className="hidden font-medium text-xs sm:block">
                            {selectedModel?.name}
                        </span>
                        <ChevronDownIcon size={16} />
                    </Button>
                </Trigger>
                <PromptInputModelSelectContent className="min-w-[260px] p-0">
                    <div className="flex flex-col gap-px">
                        {chatModels.map((model) => (
                            <SelectItem key={model.id} value={model.name} className="cursor-pointer">
                                {/* 外层Flex容器：图片+文字横向排列，垂直居中，统一内边距 */}
                                <div className="flex items-center gap-2 px-2 py-1 w-full">
                                    {/* 模型图片：固定小尺寸，圆角，防拉伸，加载失败兜底 */}
                                    <Image
                                        src={model.image}
                                        alt={model.name}
                                        className="w-6 h-6 rounded-md object-cover flex-shrink-0"
                                        loading="lazy"
                                        width={64}
                                        height={64}
                                    />

                                    <div className="flex-1 flex flex-col gap-px">
                                        <div className="truncate font-medium text-xs">{model.name}</div>
                                        <div className="mt-px truncate text-[10px] text-muted-foreground leading-tight">
                                            {model.description}
                                        </div>
                                    </div>
                                </div>
                            </SelectItem>
                        ))}
                    </div>
                </PromptInputModelSelectContent>

            </PromptInputModelSelect>
        )
    }

    async function uploadFile(file: File) {
        const formData = new FormData()

        formData.append("file", file)

        const response = await fetch("/api/files/upload", {
            method: "POST",
            body: formData
        })
        if (response) {
            const data = await response.json()
            const { url, pathname, contentType } = data
            return {
                url,
                name: pathname,
                contentType
            }
        }
    }

    async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
        const files = Array.from(e.target.files || [])
        setUploadQueue(files.map((file) => file.name))

        try {
            const uploadPromises = files.map((file) => uploadFile(file))
            const uploadAttachments = await Promise.all(uploadPromises)

            const successUploadAttachemt = uploadAttachments.filter(
                (attachment): attachment is Attachment => attachment !== undefined
            )

            setAttachments(
                (attachments) => [
                    ...attachments,
                    ...successUploadAttachemt
                ]
            )

        } catch (error) {
            throw new Error(`文件上传失败：${error}`)
        } finally {
            setUploadQueue([])
        }


    }

    function submitForm() {
        window.history.pushState({}, '', `/chat/${chatId}`)
        sendMessage({
            role: 'user',
            parts: [
                ...attachments.map((attachment) => ({
                    type: "file" as const,
                    name: attachment.name,
                    url: attachment.url,
                    mediaType: attachment.contentType
                })),
                {
                    type: 'text',
                    text: Input
                }
            ]
        })

        setInput("")
        setAttachments([])
    }
    function handleInput(e: React.ChangeEvent<HTMLTextAreaElement>) {
        setInput(e.target.value)
    }
    return (
        <div className="sticky bottom-0 bg-white z-1 mx-auto flex w-full max-w-4xl gap-2  md:px-4 md:pb-4">
            <PromptInput
                className="rounded-xl border border-border bg-background p-3 shadow-xs transition-all duration-200 focus-within:border-border hover:border-muted-foreground/50"
                onSubmit={(e) => {
                    e.preventDefault()
                    submitForm()
                }}
            >
                <input
                    className="-top-4 -left-4 pointer-events-none fixed size-0.5 opacity-0"
                    multiple
                    onChange={handleFileChange}
                    ref={fileInputRef}
                    tabIndex={-1}
                    type="file"
                />
                {/* 文件预览 */}
                {
                    (attachments.length > 0 || uploadQueue.length > 0) &&
                    (
                        <div className="flex flex-row gap-3">
                            {
                                attachments.map((attachment, index) => (
                                    <PreviewAttachment attachment={attachment} key={index}
                                        onRemove={() => {
                                            setAttachments((attachments) =>
                                                attachments.filter((item) => item != attachment)
                                            )
                                        }}
                                    ></PreviewAttachment>
                                ))
                            }

                            {
                                uploadQueue.map((file, index) => (
                                    <PreviewAttachment
                                        key={index}
                                        attachment={
                                            {
                                                name: file,
                                                url: "",
                                                contentType: ""
                                            }
                                        }
                                        isLoading={true}
                                    />
                                ))
                            }
                        </div>

                    )


                }
                {

                }

                <PromptInputTextarea
                    onChange={handleInput}
                    value={Input}
                ></PromptInputTextarea>
                <PromptInputToolbar className="!border-top-0 border-t-0! p-0 shadow-none dark:border-0 dark:border-transparent!">
                    <PromptInputTools className="gap-0 sm:gap-0.5">
                        <AttachmentsButton
                            fileInputRef={fileInputRef}
                            selectedModelId="test"
                            status="ready"
                        />
                        <ModelSelectorCompact
                            onModelChange={changeChatModle}
                            selectedModelId={initialChatModel}
                        />

                    </PromptInputTools>

                    <PromptInputSubmit
                        className="size-8 rounded-full bg-primary text-primary-foreground transition-colors duration-200 hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground"
                        data-testid="send-button"
                        disabled={!Input}
                        status={status}
                    >
                        {/* <ArrowUpIcon size={14} /> */}
                    </PromptInputSubmit>
                </PromptInputToolbar>
            </PromptInput>
        </div>
    )
}