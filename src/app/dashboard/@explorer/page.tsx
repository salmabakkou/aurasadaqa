"use client"

import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { UploadCloud, CheckCircle, AlertCircle, FileText, RefreshCw, Database, Sparkles } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { uploadSchema, type UploadSchema } from "@/validators/form-schema"
import { uploadDocument, listDocuments } from "@/actions/vector-action"

export default function ExplorerPage() {
    const [status, setStatus] = useState<"idle" | "uploading" | "success" | "error">("idle")
    const [message, setMessage] = useState("")
    const [fileList, setFileList] = useState<string[]>([])
    const [refreshing, setRefreshing] = useState(false)

    const form = useForm<UploadSchema>({
        resolver: zodResolver(uploadSchema),
    })

    const refreshFiles = async () => {
        setRefreshing(true)
        const docs = await listDocuments()
        setFileList(docs)
        setRefreshing(false)
    }

    useEffect(() => {
        Promise.resolve().then(() => {
            refreshFiles()
        })
    }, [])

    async function onSubmit(data: UploadSchema) {
        setStatus("uploading")
        setMessage("")

        const formData = new FormData()
        formData.append("file", data.file)

        try {
            const result = await uploadDocument(formData)
            if (result.success) {
                setStatus("success")
                setMessage(result.message)
                form.reset()
                refreshFiles()
            } else {
                setStatus("error")
                setMessage(result.message)
            }
        } catch {
            setStatus("error")
            setMessage("Une erreur est survenue.")
        }
    }

    return (
        <div className="flex h-full flex-col bg-gradient-to-b from-[#002b54]/70 to-[#001f3f]/50 backdrop-blur-sm">
            {/* Header */}
            <div className="border-b border-[#DAA520]/30 p-4 bg-[#002b54]/90 flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-tr from-[#DAA520] to-[#FFD700] rounded-lg shadow-lg">
                        <Database className="h-5 w-5 text-[#001f3f]" />
                    </div>
                    <div>
                        <h2 className="font-heading font-bold text-[#F5F5DC] text-base">Documents</h2>
                        <p className="text-[9px] text-[#DAA520]/60 uppercase tracking-wider font-bold">Base de données</p>
                    </div>
                </div>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={refreshFiles}
                    disabled={refreshing}
                    className="h-8 w-8 p-0 rounded-lg hover:bg-[#DAA520]/10 text-[#DAA520]"
                >
                    <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
                </Button>
            </div>

            {/* Content Area - Scrollable */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {/* Upload Section */}
                <Card className="border-2 border-dashed border-[#DAA520]/30 bg-[#002b54]/40 rounded-2xl overflow-hidden hover:border-[#DAA520]/50 transition-all">
                    <CardContent className="p-5">
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-[9px] font-bold text-[#DAA520] uppercase tracking-wider">Ajouter un document</label>
                                <div className="relative">
                                    <Input
                                        type="file"
                                        accept=".pdf,.xlsx"
                                        className="cursor-pointer bg-[#001f3f]/50 border-[#DAA520]/30 h-14 pt-4 pb-4 file:bg-[#DAA520] file:text-[#001f3f] file:rounded-lg file:border-0 file:px-4 file:mr-4 file:font-bold file:text-xs hover:file:bg-[#FFD700] transition-all rounded-xl text-[#F5F5DC] text-sm"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0]
                                            if (file) {
                                                form.setValue("file", file, { shouldValidate: true })
                                            }
                                        }}
                                    />
                                    <UploadCloud className="absolute right-4 top-1/2 -translate-y-1/2 h-6 w-6 text-[#DAA520]/40 pointer-events-none" />
                                </div>
                                {form.formState.errors.file && (
                                    <p className="text-[9px] text-red-500 font-bold uppercase">
                                        {form.formState.errors.file.message as string}
                                    </p>
                                )}
                            </div>

                            <AnimatePresence mode="wait">
                                {status === "uploading" ? (
                                    <motion.div
                                        key="uploading"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="bg-[#001f3f] text-[#DAA520] border border-[#DAA520]/40 p-4 rounded-xl flex items-center justify-center gap-3 font-bold uppercase text-xs"
                                    >
                                        <div className="relative h-5 w-5">
                                            <div className="absolute inset-0 rounded-full border-2 border-[#DAA520]/20"></div>
                                            <div className="absolute inset-0 rounded-full border-2 border-[#DAA520] border-t-transparent animate-spin"></div>
                                        </div>
                                        <span>Indexation en cours...</span>
                                    </motion.div>
                                ) : (
                                    <Button
                                        type="submit"
                                        className="w-full bg-[#DAA520] text-[#001f3f] hover:bg-[#FFD700] h-12 rounded-xl font-bold text-sm group overflow-hidden relative active:scale-95 transition-all"
                                    >
                                        <span className="relative z-10 flex items-center gap-2">
                                            Partager <Sparkles className="h-4 w-4" />
                                        </span>
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                                    </Button>
                                )}
                            </AnimatePresence>

                            <AnimatePresence>
                                {status === "success" && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="text-xs text-[#2F9BA6] bg-[#2F9BA6]/5 p-3 rounded-xl border border-[#2F9BA6]/20 flex items-center gap-3 font-bold"
                                    >
                                        <CheckCircle className="h-5 w-5 shrink-0" /> {message}
                                    </motion.div>
                                )}
                                {status === "error" && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="text-xs text-red-500 bg-red-500/5 p-3 rounded-xl border border-red-500/20 flex items-center gap-3 font-bold"
                                    >
                                        <AlertCircle className="h-5 w-5 shrink-0" /> {message}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </form>
                    </CardContent>
                </Card>

                {/* Files List */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <h3 className="font-bold text-xs text-[#DAA520] uppercase tracking-wider flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#DAA520] animate-pulse"></span>
                            Fichiers indexés
                        </h3>
                        <span className="text-[9px] text-[#F5F5DC]/40">{fileList.length} fichier{fileList.length !== 1 ? 's' : ''}</span>
                    </div>

                    <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                        <AnimatePresence mode="popLayout">
                            {fileList.length === 0 ? (
                                <div className="text-center py-12 bg-[#001f3f]/40 rounded-xl border border-[#DAA520]/10">
                                    <div className="p-4 bg-[#DAA520]/5 rounded-full inline-block mb-3 border border-[#DAA520]/10">
                                        <FileText className="h-8 w-8 text-[#DAA520]/40" />
                                    </div>
                                    <p className="text-[9px] text-[#F5F5DC]/30 font-bold uppercase tracking-wider">Aucun fichier</p>
                                </div>
                            ) : (
                                fileList.map((filename, i) => (
                                    <motion.div
                                        key={filename}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="flex items-center gap-3 p-3 rounded-xl border border-[#DAA520]/10 bg-[#001f3f]/60 hover:border-[#DAA520]/30 transition-all group"
                                    >
                                        <div className="h-10 w-10 rounded-lg bg-[#002b54] flex items-center justify-center shrink-0 border border-[#DAA520]/20">
                                            <FileText className="h-5 w-5 text-[#DAA520]" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="truncate font-bold text-[#F5F5DC] text-xs">{filename}</p>
                                            <span className="text-[8px] text-[#DAA520]/60 font-bold uppercase tracking-wider">Indexé</span>
                                        </div>
                                        <div className="h-2 w-2 rounded-full bg-[#2F9BA6] shadow-lg"></div>
                                    </motion.div>
                                ))
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    )
}
