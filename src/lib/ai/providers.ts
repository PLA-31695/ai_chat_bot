import { gateway } from "@ai-sdk/gateway";
import {
  customProvider,
  extractReasoningMiddleware,
  wrapLanguageModel,
} from "ai";
import { isTestEnvironment } from "../constants";


export const myProvider = isTestEnvironment
  ? (() => {
      const {
        artifactModel,
        chatModel,
        reasoningModel,
        titleModel,
      } = require("./models.mock");
      return customProvider({
        languageModels: {
          "chat-model": chatModel,
          "chat-model-reasoning": reasoningModel,
          "title-model": titleModel,
          "artifact-model": artifactModel,
        },
      });
    })()
  : customProvider({
      languageModels: {
        "Grok Vision": gateway.languageModel("xai/grok-4-fast-reasoning"),
        "chat-model-reasoning": wrapLanguageModel({
          model: gateway.languageModel("xai/grok-3-mini"),
          middleware: extractReasoningMiddleware({ tagName: "think" }),
        }),
        "deepseek-v3.2":gateway.languageModel("deepseek/deepseek-v3.2"),
        "claude-opus-4":gateway.languageModel("anthropic/claude-opus-4"),
        "gemini-3-flash":gateway.languageModel("google/gemini-3-flash"),
        "title-model": gateway.languageModel("xai/grok-code-fast-1"),
        "artifact-model": gateway.languageModel("xai/grok-code-fast-1"),
      },
    });
