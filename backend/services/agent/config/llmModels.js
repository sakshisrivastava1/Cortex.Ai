
import dotenv from "dotenv";
dotenv.config();

import { ChatGroq } from "@langchain/groq";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatOpenRouter } from "@langchain/openrouter";

// Groq model
const groq = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY,
    temperature: 0,
});

// Gemini model
const gemini = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
    apiKey: process.env.GOOGLE_API_KEY,
    temperature: 0,
});

// OpenRouter model
const openrouter = new ChatOpenRouter({
    model: "deepseek/deepseek-chat",
    apiKey: process.env.OPENROUTER_API_KEY,
    temperature: 0,
    maxTokens: 2500,
});

// Select model according to agent
export const getModel = async (agent) => {
    switch (agent) {
        case "chat":
        case "search":
            return groq;

        case "coding":
            return openrouter;

        case "imageAnalyzer":
            return gemini;

        default:
            return groq;
    }
};