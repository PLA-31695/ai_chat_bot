import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/auth/app-sidebar"
import { DataStreamProvider } from "@/components/auth/data-stream-provider";
import { auth } from "../(auth)/auth";

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const session = await auth()

    return (
        <DataStreamProvider>
            <SidebarProvider>
                <AppSidebar user={session?.user} />
                <SidebarInset>
                    {children}
                </SidebarInset>
            </SidebarProvider>
        </DataStreamProvider>

    );
}
