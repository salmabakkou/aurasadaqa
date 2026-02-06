import { z } from "zod"

// Max file size 10MB
const MAX_FILE_SIZE = 10000000
const ACCEPTED_FILE_TYPES = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "application/vnd.ms-excel",
    "application/octet-stream",
]

export const chatSchema = z.object({
    message: z.string().min(1, { message: "Le message ne peut pas être vide" }),
})

export type ChatSchema = z.infer<typeof chatSchema>

export const uploadSchema = z.object({
    file: z
        .any()
        .refine((file) => file && file.size <= MAX_FILE_SIZE, `La taille maximale est de 10MB.`)
        .refine(
            (file) => {
                if (!file) return false
                const type = file.type
                const name = (file.name || "").toLowerCase()
                return ACCEPTED_FILE_TYPES.includes(type) || name.endsWith(".pdf") || name.endsWith(".xlsx")
            },
            "Seuls les fichiers PDF ou Excel (.xlsx) sont autorisés."
        ),
})

export type UploadSchema = z.infer<typeof uploadSchema>
