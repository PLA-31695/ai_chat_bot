import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "./app/(auth)/auth";


// 显式导出名为 middleware 的函数（Next.js 官方强制要求的核心）
export async function proxy(req: NextRequest) {
  // 在 middleware/proxy 函数开头加一行
  if (req.nextUrl.pathname.startsWith("/api/auth")) {
    return NextResponse.next();
  }


  const session = await auth();

  const isGuest = session?.user?.type === "Guest";
  if (!session) {
    const redirectUrl = encodeURIComponent(req.url);
    return NextResponse.redirect(
      new URL('/api/auth/guest?redirect=' + redirectUrl, req.url)
    )
  }

  if (session && !isGuest && ["/login", "/register"].includes(req.nextUrl.pathname)) {
    return NextResponse.redirect(new URL("/", req.nextUrl.origin));
  }

  // 其他路径放行
  return NextResponse.next();
}

export const config = {
  matcher:
    [
      "/",
      "/chat/:id",
      "/api/:path*",
      "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
    ],
};