'use client'
import {
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
} from "@/components/ui/sidebar"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Image from "next/image"
import { User } from "next-auth"
import { ChevronUpIcon } from "@radix-ui/react-icons"
import { useSession, signOut } from "next-auth/react"
import Link from "next/link"
export function SidebarUserNav({ user }: { user: User | null | undefined }) {
    const { data } = useSession()
    return (
        <SidebarMenu>
            <SidebarMenuItem>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <SidebarMenuButton>
                            <Image alt="avatar"
                                className="rounded-full" height={24} width={24}
                                src="/avatar.png" />
                            <span className="ml-2 truncate">{user?.email}</span>

                            <ChevronUpIcon className="ml-auto" />
                        </SidebarMenuButton>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        side="top"
                        className="w-[--radix-popper-anchor-width]"
                    >
                        <DropdownMenuItem>
                            <span>Account</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            {
                                user?.type === "Guest" ? (
                                    <span>
                                        <Link href="/login">
                                            Login Your Account
                                        </Link>
                                    </span>
                                ) : (
                                    <span onClick={
                                        () => {
                                            signOut({
                                                redirectTo: "/",
                                            });
                                        }
                                    }>Sign out</span>
                                )
                            }

                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarMenuItem>
        </SidebarMenu>
    )
}