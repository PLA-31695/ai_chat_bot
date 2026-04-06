'use client'
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useSidebar } from "@/components/ui/sidebar";
import { useWindowSize } from "@uidotdev/usehooks";
import { PlusIcon } from "@radix-ui/react-icons";
import { useRouter } from "next/navigation"; 
export default function ChatHeader() {
    const { open } = useSidebar();
    const { width: windowWidth } = useWindowSize();
    const router = useRouter()
    return (
        <header className="fixed top-0 flex items-center px-2 py-1.5 md:px-4 z-10">
            <SidebarTrigger />
            {

                (!open || ( windowWidth ?? 0)<= 768) && (
                    <Button variant="outline"
                        className="ml-auto h-8 px-2 md:ml-0 md:px-2 "
                        onClick={() => router.push("/")}>
                        <PlusIcon width={50} height={50} />
                        <span className="md:sr-only">New Chat</span>
                    </Button>
                )
            }

        </header>
    )
}