import type{UIMessage } from 'ai'

export type Attachment = {
    name:string;
    url:string;
    contentType:string
} 


export type DBMessage ={
    id:string;
    chatId:string;
    role:string;
    attachment:any[];
    parts:UIMessage[]
    createdAt: Date
}