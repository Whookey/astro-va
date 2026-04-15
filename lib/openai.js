import OpenAI from "openai";

export const openai =
  process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.trim()
    ? new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      })
    : null;
