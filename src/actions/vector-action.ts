"use server"

import { Pinecone, type PineconeRecord } from "@pinecone-database/pinecone"
import { GoogleGenerativeAI } from "@google/generative-ai"
import * as XLSX from "xlsx"
import { extractTextFromPDF } from "@/lib/pdf"

// =====================
// Clients
// =====================

const getPineconeClient = () => {
    if (!process.env.PINECONE_API_KEY) throw new Error("PINECONE_API_KEY is missing")
    return new Pinecone({
        apiKey: process.env.PINECONE_API_KEY,
    })
}

const getGenAIClient = () => {
    if (!process.env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is missing")
    return new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
}

// =====================
// Helpers
// =====================

// Generate embedding (768 dimensions)
async function getEmbedding(text: string): Promise<number[]> {
    const genAI = getGenAIClient()
    const model = genAI.getGenerativeModel({
        model: "text-embedding-004",
    })

    const result = await model.embedContent(text)
    return result.embedding.values
}

// (Function now imported from @/lib/pdf)

// =====================
// Actions
// =====================

// List indexed documents
export async function listDocuments(): Promise<string[]> {
    try {
        const pc = getPineconeClient()
        const index = pc.index(process.env.PINECONE_INDEX!)

        const vector = new Array(768).fill(0.01)

        const queryResponse = await index.query({
            vector,
            topK: 100,
            includeMetadata: true,
        })

        const filenames = new Set<string>()
        queryResponse.matches.forEach((match) => {
            if (match.metadata?.filename) {
                filenames.add(match.metadata.filename as string)
            }
        })

        return Array.from(filenames)
    } catch (error) {
        console.error("Error listing documents:", error)
        return []
    }
}

// Upload & index document (PDF / Excel)
export async function uploadDocument(formData: FormData) {
    const file = formData.get("file") as File | null

    if (!file) {
        return { success: false, message: "Aucun fichier reçu." }
    }

    console.log(`Processing file: ${file.name} (Type: ${file.type}, Size: ${file.size} bytes)`)

    try {
        let text = ""
        const buffer = Buffer.from(await file.arrayBuffer())
        const fileName = file.name.toLowerCase()

        // ---------------------
        // LOCAL Extraction Only
        // ---------------------
        if (file.type === "application/pdf" || fileName.endsWith(".pdf")) {
            text = await extractTextFromPDF(buffer)
        }
        else if (
            file.type.includes("spreadsheet") ||
            file.type.includes("excel") ||
            fileName.endsWith(".xlsx") ||
            fileName.endsWith(".xls")
        ) {
            console.log("Processing as Excel file...")
            const workbook = XLSX.read(buffer, { type: "buffer" })
            const sheetName = workbook.SheetNames[0]
            const sheet = workbook.Sheets[sheetName]
            text = XLSX.utils.sheet_to_txt(sheet)
            console.log(`SUCCESS: Extracted ${text.length} characters from Excel.`)
        }
        else {
            return { success: false, message: "Type de fichier non supporté. PDF et Excel uniquement." }
        }

        if (!text || !text.trim()) {
            return {
                success: false,
                message: "L'extraction du texte a échoué ou le fichier est vide.",
            }
        }

        // ---------------------
        // Chunking & Embedding
        // ---------------------
        const chunks = text.match(/[\s\S]{1,1500}/g) || []
        console.log(`Splitting into ${chunks.length} chunks...`)

        const pc = getPineconeClient()
        const index = pc.index(process.env.PINECONE_INDEX!)
        const vectors: PineconeRecord<Record<string, string | number | boolean>>[] = []

        for (let i = 0; i < chunks.length; i++) {
            const chunk = chunks[i]
            const embedding = await getEmbedding(chunk)

            vectors.push({
                id: `${file.name}-${i}-${Date.now()}`,
                values: embedding,
                metadata: {
                    text: chunk,
                    filename: file.name,
                    timestamp: Date.now(),
                },
            })
        }

        // Upsert
        const batchSize = 25
        for (let i = 0; i < vectors.length; i += batchSize) {
            await index.upsert({
                records: vectors.slice(i, i + batchSize),
            })
        }

        console.log(`COMPLETED: ${file.name} indexed successfully.`)
        return {
            success: true,
            message: `Fichier ${file.name} indexé avec succès (${vectors.length} vecteurs).`,
        }
    } catch (error: unknown) {
        console.error("Upload Error:", error)
        const errorMessage = error instanceof Error ? error.message : "Erreur inconnue"
        return {
            success: false,
            message: "Erreur lors du traitement : " + errorMessage,
        }
    }
}

// Retrieve relevant context
export async function retrieveContext(query: string) {
    try {
        const vector = await getEmbedding(query)
        const pc = getPineconeClient()
        const index = pc.index(process.env.PINECONE_INDEX!)

        const queryResponse = await index.query({
            vector,
            topK: 5,
            includeMetadata: true,
        })

        return queryResponse.matches.map((match) => ({
            id: match.id,
            content: (match.metadata?.text as string) || "",
            score: match.score ?? 0,
        }))
    } catch (error) {
        console.error("Retrieval Error:", error)
        return []
    }
}
