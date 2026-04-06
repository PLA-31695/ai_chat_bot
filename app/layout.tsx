import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import { SessionProvider } from "next-auth/react";
 

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "chatBot",
  description: "A chat bot built with Next.js, NextAuth, and OpenAI's GPT-3.5 Turbo model for free.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* <SidebarProvider>
          <AppSidebar />
          <main>
            <SidebarTrigger>
              {children}
            </SidebarTrigger>
          </main>
        </SidebarProvider> */}
        <SessionProvider>
          {children}
        </SessionProvider>

      </body>
    </html>
  );
}
