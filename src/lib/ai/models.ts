export const DEFAULT_CHAT_MODEL: string = "Grok Vision";

export type ChatModel = {
  id: string;
  name: string;
  image: string;
  description: string;
};

export const chatModels: ChatModel[] = [
  {
    id: "Grok Vision",
    image: "/xai.png",
    name: "Grok Vision",
    description: "Advanced multimodal model with vision and text capabilities",
  },
  // {
  //   id: "chat-model-reasoning",
  //   name: "Grok Reasoning",
  //   image:"/google.avif",
  //   description:
  //     "Uses advanced chain-of-thought reasoning for complex problems",
  // },
  {
    id: "gemini-3-flash",
    name: "gemini-3-flash",
    image: "/google.avif",
    description: "Google's most intelligent model built for speed, combining frontier intelligence with superior search and grounding."
  },
  {
    id: "claude-opus-4",
    name: "claude-opus-4",
    image: "/claude.png",
    description: "Claude Opus 4 is Anthropic's most powerful model yet and the best coding model in the world."
  },
  {
    id: "deepseek-v3.2",
    name: "deepseek-v3.2",
    image: "/deepseek.png",
    description: "DeepSeek-V3.2: Official successor to V3.2-Exp."
  },


];