import { auth } from "@/app/(auth)/auth";
import { getChatById, getChatByUserId } from "@/src/utils/db";
import { get } from "http";
import { NextRequest } from "next/server";

export async function GET(request:NextRequest) {
    const {searchParams} = request.nextUrl;
    const limit = searchParams.get("limit") || '20';
    const startingAfter = searchParams.get("startingAfter") || null;
    const endingBefore = searchParams.get("endingBefore") || null;

    const session  = await auth()
    if(!session){
        return new Response("Unauthorized", {status: 401});
    }
    const chat  = await getChatByUserId({
        id: session.user.id,
        limit,
        startingAfter,
        endingBefore
    })
    return  Response.json(chat);
}

