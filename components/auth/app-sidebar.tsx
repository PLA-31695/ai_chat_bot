"use client"
import {
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarMenu,
    SidebarFooter,
} from "@/components/ui/sidebar"

import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import Link from "next/link"
import { Button } from "../ui/button"


import SidebarHistory from "./sidebar-history"
import { SidebarUserNav } from "./sidebar-user-nav"

import { auth } from "@/app/(auth)/auth"
import { User } from "next-auth"
import { useRouter } from "next/navigation"
import { PlusIcon, TrashIcon } from "lucide-react"
 

export function AppSidebar({user}:{user:User | undefined}) {
     const router = useRouter()
     
    return (
        <Sidebar>
            <SidebarHeader>
                <SidebarMenu>
                    <div className="flex items-center justify-between">
                        <Link href="/" >
                            <span className="cursor-pointer rounded-max hover:bg-muted text-lg font-semibold px-2  ">
                                Chatbot
                            </span>
                        </Link>
                        <div className="flex items-center">
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-8 p-1 ">
                                        <TrashIcon />
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p className="px-2 py-1 text-xs ">Delect All Chat</p>
                                </TooltipContent>
                            </Tooltip>

                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button variant="ghost" size="icon"  onClick={()=>{router.push("/")}} >
                                        <PlusIcon />
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p className="px-2 py-1 text-xs ">New Chat</p>
                                </TooltipContent>
                            </Tooltip>
                        </div>
                    </div>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <SidebarHistory user={user}>

                </SidebarHistory>
            </SidebarContent>
            <SidebarFooter>
                <SidebarUserNav user={user} />
            </SidebarFooter>
        </Sidebar>
    )
}