import { UIDataTypes, UIMessage, UIMessagePart, UITools } from 'ai';
import { type ClassValue, clsx } from 'clsx';
 
import { twMerge } from 'tailwind-merge';
import { Chat, Message } from '../lib/db/migrations/schema';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getTextFromMessage(message:UIMessage):string{
    return message.parts.filter((message)=> message.type == 'text').map((item) => item.text).join()
}

export function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function convertToUIMessages(messages:Message[]){
    return messages.map((message)=>(
        {
            id:message.id,
            role:message.role as 'user'|'assistant'|'system',
            parts: message.parts as UIMessagePart<UIDataTypes, UITools>[],
            createdAt:message.createdAt
        }
    ))
}

export async function fetcher(url:string){
    const res = await fetch(url);

    if(!res.ok){
        throw new Error("An error occurred while fetching the data.")
    }
    return res.json();
}


export const ErrorResponse = (message: string, status: number) => {
  return new Response(
    JSON.stringify({ error: message }),
    { status, headers: { 'Content-Type': 'application/json' } }
  );
};
 
