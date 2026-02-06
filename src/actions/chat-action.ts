"use server"

import { GoogleGenerativeAI } from "@google/generative-ai"
import { retrieveContext } from "./vector-action"

export async function chatAction(message: string) {
    try {
        // 1. Retrieve context
        const contextDocs = await retrieveContext(message)
        const contextText = contextDocs
            .filter((d) => d.score > 0.5 || d.id === "error") // Filter low relevance
            .map((d) => d.content)
            .join("\n\n")

        // 2. Gemini Flash (Latest)
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" })


        const prompt = `
    You are Aura, a helpful and kind AI assistant for the Aura Sadaqa project during Ramadan 2026.
    Your goal is to help users understand Sadaqa, Zakat, and identify local families in need based on the provided context.
    
    Context from Knowledge Base:
    ${contextText}
    
    User Query: ${message}
    
    Instructions:
    1. Answer concisely and warmly.
    2. If the context has specific info, use it. If not, use general Islamic knowledge.
    3. CRITICAL: Do NOT wrap your entire response in quotation marks ("" or ''). Just provide the direct answer.
    4. Format your response clearly.
    `

        const result = await model.generateContent(prompt)
        const response = await result.response
        let text = response.text()

        // Strict cleanup of quotes and whitespace
        text = text.trim().replace(/^["']|["']$/g, '')

        return text


    } catch (error: unknown) {
        console.error("Chat Error Detailed:", error)
        // Check for common Gemini errors
        const message = error instanceof Error ? error.message : String(error)

        if (message.includes("API key")) return "Error: Invalid API Key.";
        if (message.includes("User location")) return "Error: Gemini is not available in your region.";

        return `Error: ${message}`
    }
}

