import Chat from "@/components/auth/chat";
import { generateUUID } from "@/src/utils/util";

import { DEFAULT_CHAT_MODEL } from '@/src/lib/ai/models'
import { cookies } from "next/headers";

export default async function Page() {
  const id = generateUUID()
  const cookieStore = await cookies();
  const intialChatModel = cookieStore.get('preferredChatModel')?.value || DEFAULT_CHAT_MODEL
  return (
    <Chat
      id={id}
      initialChatModel={intialChatModel}
      initialMessages={[]}
    ></Chat>

  );
}


