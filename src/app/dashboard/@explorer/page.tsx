"use client"

import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { UploadCloud, CheckCircle, AlertCircle, FileText, RefreshCw, Database, Sparkles, FolderOpen, Loader2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
        Promise.resolve().then(() => refreshFiles())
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
            setMessage("Erreur lors de l'upload.")
        }
    }

    return (
        <div className="flex h-full flex-col bg-midnight-blue/50 text-cream relative">
            {/* Background Art */}
            <div className="absolute bottom-0 right-0 pointer-events-none opacity-20">
                <div className="w-64 h-64 bg-gradient-to-t from-gold/10 to-transparent rounded-full blur-3xl"></div>
            </div>

            {/* Header */}
            <div className="flex-none p-6 border-b border-white/5 bg-royal-blue/30 flex items-center justify-between backdrop-blur-md">
                <div className="flex items-center gap-4">
                    <div className="h-10 w-10 bg-gradient-to-br from-sky-blue/20 to-sky-blue/5 rounded-xl border border-sky-blue/20 flex items-center justify-center shadow-lg">
                        <FolderOpen className="h-5 w-5 text-sky-blue" />
                    </div>
                    <div>
                        <h2 className="font-heading font-medium text-cloud text-lg tracking-wide">Documents</h2>
                        <span className="text-[10px] text-sky-blue/60 uppercase tracking-[0.2em] font-medium flex items-center gap-2">
                            Base de Connaissance
                        </span>
                    </div>
                </div>
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={refreshFiles}
                    disabled={refreshing}
                    className="h-9 w-9 bg-white/5 hover:bg-sky-blue/10 hover:text-sky-blue text-white/50 rounded-lg transition-all"
                >
                    <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
                </Button>
            </div>

            {/* Main Content - No Scroll on Container, Internal Scroll Only for List */}
            <div className="flex-1 flex flex-col p-6 min-h-0 gap-6">

                {/* Upload Section (Fixed Height, Compact) */}
                <div className="flex-none relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-sky-blue/10 to-soft-blue/10 rounded-2xl blur opacity-50 group-hover:opacity-100 transition duration-500"></div>
                    <div className="relative bg-royal-blue/80 border border-white/10 rounded-2xl p-6 shadow-xl backdrop-blur-sm">
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-cloud/40 uppercase tracking-widest pl-1">Nouvelle Entrée</label>
                                <div className="relative group/input">
                                    <Input
                                        type="file"
                                        accept=".pdf,.xlsx"
                                        disabled={status === "uploading"}
                                        className="cursor-pointer bg-midnight-blue/50 border-white/10 h-14 pt-3.5 file:bg-sky-blue file:text-midnight-blue file:font-bold file:uppercase file:text-[10px] file:tracking-wider file:px-4 file:py-2 file:rounded-md file:border-0 file:mr-4 hover:border-sky-blue/30 transition-all rounded-xl text-cloud/70 text-xs focus:ring-1 focus:ring-sky-blue/30"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0]
                                            if (file) form.setValue("file", file, { shouldValidate: true })
                                        }}
                                    />
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none group-hover/input:scale-110 transition-transform">
                                        <UploadCloud className="h-5 w-5 text-sky-blue/50" />
                                    </div>
                                </div>
                                {form.formState.errors.file && (
                                    <p className="text-[10px] text-maroc-red font-medium pl-1 animate-in slide-in-from-left-2">
                                        {form.formState.errors.file.message as string}
                                    </p>
                                )}
                            </div>

                            <AnimatePresence mode="wait">
                                {status === "uploading" ? (
                                    <motion.div
                                        initial={{ opacity: 0, y: 5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="bg-sky-blue/10 border border-sky-blue/20 p-3 rounded-xl flex items-center justify-center gap-3"
                                    >
                                        <Loader2 className="h-4 w-4 text-sky-blue animate-spin" />
                                        <span className="text-xs font-medium text-sky-blue uppercase tracking-wider">Traitement en cours...</span>
                                    </motion.div>
                                ) : (
                                    <Button
                                        type="submit"
                                        className="w-full bg-gradient-to-r from-sky-blue to-soft-blue hover:to-sky-blue text-midnight-blue h-12 rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-sky-blue/10 hover:shadow-sky-blue/20 hover:-translate-y-0.5 transition-all active:scale-[0.98]"
                                    >
                                        <div className="flex items-center gap-2">
                                            Indexer le Document <Sparkles className="h-3.5 w-3.5" />
                                        </div>
                                    </Button>
                                )}
                            </AnimatePresence>

                            <AnimatePresence>
                                {(status === "success" || status === "error") && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className={`text-xs p-3 rounded-xl border flex items-center gap-3 font-medium ${status === "success"
                                            ? "bg-maroc-emerald/10 border-maroc-emerald/20 text-maroc-emerald"
                                            : "bg-maroc-red/10 border-maroc-red/20 text-maroc-red"
                                            }`}
                                    >
                                        {status === "success" ? <CheckCircle className="h-4 w-4 shrink-0" /> : <AlertCircle className="h-4 w-4 shrink-0" />}
                                        {message}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </form>
                    </div>
                </div>

                {/* File List Section - Vertically Flexible */}
                <div className="flex-1 flex flex-col min-h-0 bg-royal-blue/30 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-sm">
                    <div className="p-4 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
                        <h3 className="text-[10px] font-bold text-sky-blue uppercase tracking-[0.2em] opacity-80">Index Actuel</h3>
                        <span className="px-2 py-0.5 rounded bg-white/5 text-[9px] text-cloud/40 font-mono">{fileList.length}</span>
                    </div>

                    <div className="flex-1 overflow-y-auto p-2 space-y-2">
                        <AnimatePresence mode="popLayout">
                            {fileList.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center p-8 text-center opacity-40">
                                    <Database className="h-12 w-12 text-cloud mb-3 stroke-1" />
                                    <p className="text-xs text-cloud uppercase tracking-wider">Aucune donnée</p>
                                </div>
                            ) : (
                                fileList.map((filename, i) => (
                                    <motion.div
                                        key={filename}
                                        initial={{ opacity: 0, x: -5 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="group flex items-center gap-3 p-3 rounded-xl border border-transparent hover:border-sky-blue/20 hover:bg-sky-blue/5 transition-all cursor-default"
                                    >
                                        <div className="h-8 w-8 rounded-lg bg-royal-blue flex items-center justify-center shrink-0 border border-white/5 group-hover:border-sky-blue/30 group-hover:bg-sky-blue/10 transition-colors">
                                            <FileText className="h-4 w-4 text-cloud/50 group-hover:text-sky-blue transition-colors" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="truncate font-medium text-cloud/80 text-xs group-hover:text-cloud transition-colors">{filename}</p>
                                        </div>
                                        <div className="h-1.5 w-1.5 rounded-full bg-maroc-emerald shadow-[0_0_8px_rgba(47,155,166,0.5)]"></div>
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
