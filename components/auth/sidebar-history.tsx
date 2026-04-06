'use client'

import useSWRInfinite from "swr/infinite";
import { Chat } from "@/src/lib/db/migrations/schema";
import { fetcher } from "@/src/utils/util";
import { SidebarGroup, SidebarGroupContent, SidebarMenu } from "../ui/sidebar";
import { useEffect, useState } from "react";
import ChatItem from "./sidebar-history-item";
import { Toaster } from "../ui/sonner";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { toast } from "sonner";
import { useRouter, usePathname } from "next/navigation";
import { User } from "next-auth";

const PAGE_SIZE = 20;

export type ChatHistory = {
    chat: Chat[];
    hasMore: boolean;
}
// const getNetworkConfig = () => {
//     if (!navigator?.connection) {
//         return { isSlowNetwork: false, cacheTT: 30 * 1000 }
//     }
//     const { effectiveType, downlink } = navigator.connection;
//     console.log(effectiveType,downlink)
//     const isSlowNetwork = ['slow-2g', '2g', '3g'].includes(effectiveType) || downlink < 1
//     return {
//         isSlowNetwork,
//         cacheTTL: isSlowNetwork ? 5 * 60 * 1000 : 30 * 1000,
//     }
// }
export function getChatHistoryPaginationKey(
    pageIndex: number,
    previousPageData: ChatHistory
) {
    if (previousPageData && previousPageData.hasMore === false) {
        return null;
    }
    if (pageIndex === 0) {
        return `/api/history?limit=${PAGE_SIZE}`;
    }

    const lastChat = previousPageData.chat.at(-1);

    if (!lastChat) {
        return null
    }
    return `/api/history?limit=${PAGE_SIZE}&cursor=${lastChat?.id}`;
}
export default function SidebarHistory({ user }: { user: User | undefined }) {
    const [showDeleteDialog, setShowDeleteDialog] = useState(false)
    const [deleteId, setDeleteId] = useState<string | null>(null)
    const router = useRouter()
    const pathname = usePathname()
    const chatIdReg = /^\/chat\/([^/]+)$/;
    const match = pathname.match(chatIdReg);
    const currentChatId = match ? match[1] : null;
    const {
        data: paginatedChatHistories,
        isLoading,
        setSize,
        mutate
    } = useSWRInfinite(getChatHistoryPaginationKey, fetcher, {
        fallbackData: []
    })
    // const [isSlowNetwork, SetIsSlowNetwork] = useState(getNetworkConfig())
    const emptyHistory = paginatedChatHistories?.[0]?.chats.length === 0;


    // useEffect(() => {
    //     const handleNetworkChange = () => {
    //         console.log('isSlowNetwork改变了:', isSlowNetwork)
    //         SetIsSlowNetwork(getNetworkConfig())
    //     }
    //     navigator.connection?.addEventListener('change', handleNetworkChange)
    //     return () => navigator.connection?.removeEventListener('change', handleNetworkChange)
    // }, [])

    const ChatHistorySkeleton = () => {
        return (
            <div className="flex flex-col gap-6 px-2 py-1">
                {/* 标题骨架屏 */}
                <div className="h-4 w-24 bg-gray-200 rounded animate-pulse"></div>

                {/* 聊天记录骨架屏列表 - 显示5个占位项 */}
                <div className="flex flex-col gap-2">
                    {[1, 2, 3, 4, 5].map((item) => (
                        <div key={item} className="flex flex-col gap-1 p-2 rounded-lg bg-gray-100 animate-pulse">
                            {/* 聊天标题骨架屏 */}
                            <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    if (isLoading) {
        return (
            <SidebarGroup>
                <SidebarGroupContent>
                    <SidebarMenu>
                        <ChatHistorySkeleton />
                    </SidebarMenu>
                </SidebarGroupContent>
            </SidebarGroup>
        )
    }

    if (emptyHistory) {
        return <div className="mt-4 px-2 py-1 text-zinc-400 text-sm ">暂无历史记录,快去开启聊天吧</div>
    }

    const handleDelete = () => {
        toast.promise(
            fetch(`/api/chat?id=${deleteId}`, {
                method: "DELETE"
            })
            , {
                loading: 'Loading',
                success: () => {
                    mutate((chatHistories) => {
                        if (chatHistories) {
                            chatHistories.map((chatHistory) => (
                                {
                                    ...chatHistory,
                                    chats: chatHistory.chats.filter((chatId: string) => chatId !== deleteId)
                                }
                            ))
                        }

                        return chatHistories
                    })



                    return "对话已删除"
                },

                error: 'something error'
            })
        if (deleteId == currentChatId) {
            router.push("/")
            router.refresh()
        }
        setShowDeleteDialog(false)
    }
    return (
        <>
            <SidebarGroup>
                <SidebarGroupContent>
                    <SidebarMenu>
                        {
                            paginatedChatHistories && (() => {
                                const chatFormHistory = paginatedChatHistories.flatMap(
                                    (paginatedChatHistory) => paginatedChatHistory.chats
                                )
                                return (
                                    <div className="flex flex-col gap-6">
                                        <div className="px-2 py-1 text-xs text-zinc-400">
                                            chat history
                                        </div>
                                        {
                                            chatFormHistory.length > 0 && chatFormHistory.map((chat) =>
                                            (
                                                <ChatItem
                                                    chat={chat}
                                                    key={chat.id}
                                                    onDelete={(chatId) => {
                                                        setDeleteId(chatId)
                                                        setShowDeleteDialog(true)
                                                    }}
                                                ></ChatItem>
                                            ))
                                        }
                                    </div>
                                )
                            })()
                        }
                    </SidebarMenu>
                </SidebarGroupContent>
            </SidebarGroup>

            <AlertDialog open={showDeleteDialog}>
                <AlertDialogContent className="bg-white">
                    <AlertDialogHeader>
                        <AlertDialogTitle>确定删除对话?</AlertDialogTitle>
                        <AlertDialogDescription>
                            删除后，聊天记录将不可恢复！
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel onClick={() => { setShowDeleteDialog(false) }}>取消</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDelete}>删除</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            <Toaster position="top-center" />
        </>

    )
}