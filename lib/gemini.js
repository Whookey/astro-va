import { GoogleGenAI } from "@google/genai";

export const gemini =
  process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim()
    ? new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
      })
    : null;

export const geminiModel = process.env.GEMINI_MODEL || "gemini-2.5-flash";
