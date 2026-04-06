import {put} from '@vercel/blob'
import { auth } from '@/app/(auth)/auth'
import { NextResponse } from 'next/server'
import * as z from 'zod'
import { da } from 'zod/v4/locales'
export async function POST(request: Request) {
    const FileSchema = z.object({
        file: z
            .instanceof(Blob)
            .refine((file) => file.size <= 5 * 1024 * 1024, {
                message: "File size should be less than 5MB",
            })
            // Update the file type based on the kind of files you want to accept
            .refine((file) => ["image/jpeg", "image/png"].includes(file.type), {
                message: "File type should be JPEG or PNG",
            }),
    })

    const session = await auth()
    if (!session) {
        return NextResponse.json({ error: "unauthroized" }, { status: 401 })
    }
    if (request.body === null) {
        return NextResponse.json({ error: 'Request body is empty' }, { status: 400 })
    }

    try {
        const formData = await request.formData()
        const file = formData.get('file') as Blob;
        if (!file) {
            return NextResponse.json({ error: 'no file uploaded' }, { status: 400 })
        }
        const validatedFile = FileSchema.safeParse({ file })
        if (!validatedFile.success) {
            const errorMessage = validatedFile.error.issues
                .map((error) => error.message)
                .join(", ");
            return NextResponse.json({error:errorMessage},{status:400})
        }

        const fileName = (formData.get('file') as File).name
        const fileBuffer = await file.arrayBuffer()
        try{
            const data = await put(fileName,fileBuffer,{
                access:'public',
                allowOverwrite:true
            })
            return NextResponse.json(data)
        }catch(error){
            console.log(error)
            return NextResponse.json({error:'upload failed'},{status:500})
        }
         
    } catch (error) {
         
        return NextResponse.json(
            { error: "Failed to process request" },
            { status: 500 }
        )
    }


}