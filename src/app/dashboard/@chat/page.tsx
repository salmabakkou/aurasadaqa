"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { motion, AnimatePresence } from "framer-motion"
import { Send, Sparkles, User, Bot, Moon, Star } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { chatSchema, type ChatSchema } from "@/validators/form-schema"
import { chatAction } from "@/actions/chat-action"
import { useSadaqa } from "@/components/context/sadaqa-context"

interface Message {
    id: string
    role: "user" | "assistant"
    text: string
}

export default function ChatPage() {
    const [messages, setMessages] = useState<Message[]>([])
    const { isThinking, setIsThinking } = useSadaqa()

    const form = useForm<ChatSchema>({
        resolver: zodResolver(chatSchema),
        defaultValues: { message: "" },
    })

    async function onSubmit(data: ChatSchema) {
        const userMsg: Message = { id: Date.now().toString(), role: "user", text: data.message }
        setMessages((prev) => [...prev, userMsg])
        form.reset()
        setIsThinking(true)

        try {
            const response = await chatAction(data.message)
            setIsThinking(false)
            const assistantMsg: Message = { id: (Date.now() + 1).toString(), role: "assistant", text: "" }
            setMessages((prev) => [...prev, assistantMsg])

            const chunks = response.split(" ")
            for (let i = 0; i < chunks.length; i++) {
                await new Promise(r => setTimeout(r, 40))
                setMessages((prev) => {
                    const newArr = [...prev]
                    if (newArr[newArr.length - 1]) {
                        newArr[newArr.length - 1].text = chunks.slice(0, i + 1).join(" ")
                    }
                    return newArr
                })
            }
        } catch (e) {
            console.error(e)
            setIsThinking(false)
        }
    }

    return (
        <div className="flex h-full flex-col bg-gradient-to-b from-[#001f3f]/80 to-[#002b54]/60 backdrop-blur-sm">
            {/* Header */}
            <div className="bg-[#002b54]/90 backdrop-blur-md p-4 border-b border-[#DAA520]/30 flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-gradient-to-tr from-[#DAA520] to-[#FFD700] rounded-xl flex items-center justify-center shadow-lg">
                        <Bot className="h-5 w-5 text-[#001f3f]" />
                    </div>
                    <div>
                        <h2 className="font-heading font-bold text-[#F5F5DC] text-base">Assistant Aura</h2>
                        <span className="text-[9px] text-[#DAA520] font-bold uppercase tracking-wider flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#DAA520] animate-pulse"></span>
                            Intelligence Active
                        </span>
                    </div>
                </div>
                {isThinking && (
                    <div className="flex gap-1.5">
                        {[0, 1, 2].map((i) => (
                            <motion.div
                                key={i}
                                animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
                                transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                                className="h-2 w-2 bg-[#DAA520] rounded-full"
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Messages Area - Scrollable with visible content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <AnimatePresence mode="popLayout">
                    {messages.map((m) => (
                        <motion.div
                            key={m.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                        >
                            <div className={`h-9 w-9 rounded-lg shrink-0 flex items-center justify-center shadow-md ${m.role === 'user'
                                    ? 'bg-[#4B0082] text-white'
                                    : 'bg-[#002b54] border border-[#DAA520]/30 text-[#DAA520]'
                                }`}>
                                {m.role === 'user' ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
                            </div>

                            <div className={`max-w-[75%] ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                                <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-md border ${m.role === 'user'
                                        ? 'bg-[#4B0082] border-white/10 text-white rounded-tr-sm'
                                        : 'bg-[#002b54]/80 backdrop-blur-sm border-[#DAA520]/20 text-[#F5F5DC] rounded-tl-sm'
                                    }`}>
                                    {m.text}
                                </div>
                                <span className="text-[8px] text-[#DAA520]/40 uppercase tracking-wider font-bold px-1 mt-1 block">
                                    {m.role === 'user' ? 'Vous' : 'Aura AI'} • {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                        </motion.div>
                    ))}

                    {messages.length === 0 && (
                        <div className="flex h-full flex-col items-center justify-center text-[#F5F5DC]/40 space-y-6 py-12">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", damping: 12 }}
                                className="h-20 w-20 rounded-2xl bg-gradient-to-tr from-[#DAA520]/20 to-transparent border border-[#DAA520]/30 shadow-lg flex items-center justify-center relative"
                            >
                                <Sparkles className="h-10 w-10 text-[#DAA520]" />
                                <div className="absolute -top-2 -right-2 bg-[#4B0082] h-8 w-8 rounded-full flex items-center justify-center border border-white/20 shadow-lg">
                                    <Moon className="h-4 w-4 text-white" />
                                </div>
                            </motion.div>
                            <div className="text-center space-y-3 max-w-xs">
                                <h3 className="font-heading font-bold text-[#DAA520] text-2xl">Bienvenue</h3>
                                <p className="text-xs leading-relaxed text-[#F5F5DC]/60">
                                    Comment puis-je vous aider aujourd&apos;hui ?
                                </p>
                            </div>
                            <div className="grid grid-cols-1 gap-2 w-full max-w-xs">
                                {[
                                    "Calculer ma Zakat",
                                    "Trouver des bénéficiaires",
                                    "Comment fonctionne l'IA ?"
                                ].map((q, i) => (
                                    <button
                                        key={i}
                                        onClick={() => form.setValue("message", q)}
                                        className="text-[9px] text-[#DAA520] font-bold uppercase tracking-wider py-3 px-4 rounded-xl border border-[#DAA520]/20 bg-[#001f3f]/40 hover:bg-[#DAA520]/10 transition-all text-left"
                                    >
                                        {q}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </AnimatePresence>
            </div>

            {/* Input Area - Fixed at bottom */}
            <div className="p-4 bg-[#002b54]/90 backdrop-blur-md border-t border-[#DAA520]/20">
                <form onSubmit={form.handleSubmit(onSubmit)} className="relative">
                    <Input
                        {...form.register("message")}
                        placeholder="Votre message..."
                        autoComplete="off"
                        className="rounded-xl bg-[#001f3f]/80 border-[#DAA520]/30 h-12 pl-4 pr-14 text-sm text-[#F5F5DC] placeholder:text-[#F5F5DC]/30 focus:ring-2 focus:ring-[#DAA520]/20 transition-all border-2 focus:border-[#DAA520]"
                    />
                    <Button
                        type="submit"
                        size="icon"
                        className="absolute right-1.5 top-1.5 h-9 w-9 bg-[#DAA520] hover:bg-[#FFD700] text-[#001f3f] rounded-lg transition-all active:scale-90"
                    >
                        <Send className="h-4 w-4" />
                    </Button>
                </form>
            </div>
        </div>
    )
}
