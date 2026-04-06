import { Chat } from "@/src/lib/db/migrations/schema";
import { DeleteIcon, TrashIcon } from "lucide-react";
import Link from "next/link";
import { toast } from 'sonner'
import { useState } from "react";


export default function ChatItem({ chat, onDelete }: {
    chat: Chat,
    onDelete:(chatId:string) => void
}) {
    return (
        <>

            <div className="flex justify-between  items-center w-full p-2 rounded-md group/History hover:bg-gray-100 transition-colors duration-200 " >
                <div className=" text-sm text-gray-500 overflow-hidden">
                    <Link href={`/chat/${chat.id}`} className="truncate block w-full ">
                        {chat.title}
                    </Link>
                </div>
                <div className="hidden group-hover/History:block">
                    <button onClick={()=>{onDelete(chat.id)}}  >
                        <TrashIcon size={14} />
                    </button>
                </div>
            </div>




        </>

    )
}
