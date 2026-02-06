"use client"

import { useState, useRef, useEffect } from "react"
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
    const scrollRef = useRef<HTMLDivElement>(null)

    const form = useForm<ChatSchema>({
        resolver: zodResolver(chatSchema),
        defaultValues: { message: "" },
    })

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [messages, isThinking])

    async function onSubmit(data: ChatSchema) {
        if (!data.message.trim()) return

        const userMsg: Message = { id: Date.now().toString(), role: "user", text: data.message }
        setMessages((prev) => [...prev, userMsg])
        form.reset()
        setIsThinking(true)

        try {
            const response = await chatAction(data.message)
            setIsThinking(false)

            // Stream simulation for UX
            const assistantMsg: Message = { id: (Date.now() + 1).toString(), role: "assistant", text: "" }
            setMessages((prev) => [...prev, assistantMsg])

            const chunks = response.split(" ")
            for (let i = 0; i < chunks.length; i++) {
                // Slightly faster typing for better feel
                await new Promise(r => setTimeout(r, 30))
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
            setMessages((prev) => [...prev, {
                id: Date.now().toString(),
                role: "assistant",
                text: "Désolé, une erreur est survenue. Veuillez réessayer."
            }])
        }
    }

    return (
        <div className="flex h-full flex-col bg-midnight-blue relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-deep-purple/5 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/2"></div>

            {/* Header - Simple & Clean */}
            <div className="bg-royal-blue/80 backdrop-blur-md p-6 border-b border-sky-blue/10 flex items-center justify-between z-10">
                <div className="flex items-center gap-4">
                    <div className="h-10 w-10 bg-sky-blue/10 rounded-full flex items-center justify-center border border-sky-blue/20 shadow-[0_0_15px_rgba(56,189,248,0.1)]">
                        <Sparkles className="h-5 w-5 text-sky-blue" />
                    </div>
                    <div>
                        <h2 className="font-heading font-medium text-cloud text-lg tracking-wide">Assistant Aura</h2>
                        <span className="text-[10px] text-sky-blue/60 uppercase tracking-[0.2em] flex items-center gap-2">
                            Ramadan Spirit 2026
                        </span>
                    </div>
                </div>
            </div>

            {/* Messages Area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-8 scroll-smooth z-0">
                <AnimatePresence mode="popLayout">
                    {messages.length === 0 && (
                        <div className="flex h-full flex-col items-center justify-center text-cream/30 space-y-8 min-h-[400px]">
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8 }}
                                className="flex flex-col items-center text-center gap-6"
                            >
                                <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-sky-blue to-soft-blue p-[1px] shadow-sky-blue/20 shadow-xl">
                                    <div className="h-full w-full rounded-full bg-midnight-blue flex items-center justify-center">
                                        <Moon className="h-8 w-8 text-sky-blue" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <h3 className="font-heading text-2xl text-cloud">Salam Alaykum</h3>
                                    <p className="text-sm text-cloud/50 max-w-xs mx-auto font-light">
                                        Posez vos questions sur la Zakat, les bénéficiaires ou le Sadaqa.
                                    </p>
                                </div>
                            </motion.div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg px-4">
                                {["✨ Calculer ma Zakat", "🤝 Trouver un besoin urgent", "🕌 Horaires de prière"].map((q, i) => (
                                    <motion.button
                                        key={i}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 + (i * 0.1) }}
                                        onClick={() => form.setValue("message", q.replace(/^[✨🤝🕌]\s/, ""))}
                                        className="text-xs text-cloud/70 hover:text-sky-blue hover:bg-sky-blue/5 border border-white/5 hover:border-sky-blue/30 rounded-xl py-4 px-5 transition-all duration-300 text-left"
                                    >
                                        {q}
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    )}

                    {messages.map((m) => (
                        <motion.div
                            key={m.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex gap-4 ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                        >
                            {/* Avatar */}
                            <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 border ${m.role === 'user'
                                ? 'bg-sky-blue text-midnight-blue border-sky-blue/30'
                                : 'bg-royal-blue border-sky-blue/20 text-sky-blue'
                                }`}>
                                {m.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                            </div>

                            {/* Message Bubble */}
                            <div className={`max-w-[80%] space-y-1`}>
                                <div className={`p-5 text-sm leading-7 font-light tracking-wide rounded-2xl ${m.role === 'user'
                                    ? 'bg-gradient-to-br from-sky-blue to-soft-blue text-midnight-blue shadow-lg rounded-tr-none font-medium'
                                    : 'bg-royal-blue/80 border border-white/5 text-cloud/90 shadow-md rounded-tl-none backdrop-blur-sm'
                                    }`}>
                                    {m.text}
                                </div>
                                <span className={`text-[9px] uppercase tracking-[0.2em] px-1 opacity-40 font-bold block ${m.role === 'user' ? 'text-right' : 'text-left'
                                    }`}>
                                    {m.role === 'user' ? 'Vous' : 'Aura'}
                                </span>
                            </div>
                        </motion.div>
                    ))}

                    {/* Thinking Indicator Styles as a Message Bubble */}
                    {isThinking && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex gap-4"
                        >
                            <div className="h-8 w-8 rounded-full bg-gold/10 border border-gold/30 text-gold flex items-center justify-center shrink-0 animate-pulse">
                                <Sparkles className="h-4 w-4" />
                            </div>
                            <div className="bg-royal-blue/50 border border-sky-blue/10 p-5 rounded-2xl rounded-tl-none backdrop-blur-sm flex items-center gap-3">
                                <div className="flex gap-1">
                                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut", delay: 0 }} className="h-1.5 w-1.5 bg-sky-blue rounded-full" />
                                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut", delay: 0.2 }} className="h-1.5 w-1.5 bg-sky-blue/70 rounded-full" />
                                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut", delay: 0.4 }} className="h-1.5 w-1.5 bg-sky-blue/40 rounded-full" />
                                </div>
                                <span className="text-xs text-sky-blue/80 font-medium tracking-wider uppercase">Analyse en cours...</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Input Area */}
            <div className="p-6 bg-midnight-blue/90 border-t border-white/5 backdrop-blur-xl z-20">
                <form onSubmit={form.handleSubmit(onSubmit)} className="relative max-w-4xl mx-auto group">
                    <div className="absolute inset-0 bg-gold/5 rounded-2xl blur-xl group-hover:bg-gold/10 transition-all duration-500"></div>
                    <Input
                        {...form.register("message")}
                        placeholder="Écrivez votre message..."
                        autoComplete="off"
                        disabled={isThinking}
                        className="relative z-10 rounded-2xl bg-royal-blue/50 border-white/10 h-16 pl-6 pr-16 text-sm text-cloud placeholder:text-cloud/20 focus:ring-1 focus:ring-sky-blue/50 focus:border-sky-blue/50 transition-all shadow-inner"
                    />
                    <Button
                        type="submit"
                        disabled={isThinking || !form.watch("message")}
                        className="absolute right-3 top-3 h-10 w-10 bg-sky-blue hover:bg-soft-blue text-midnight-blue rounded-xl transition-all shadow-lg hover:shadow-sky-blue/20 disabled:opacity-0 disabled:scale-75 z-20"
                    >
                        <Send className="h-4 w-4" />
                    </Button>
                </form>
                <div className="text-center mt-3">
                    <p className="text-[9px] text-cream/20 uppercase tracking-[0.3em] font-light">Aura Sadaqa AI • Ramadan Edition</p>
                </div>
            </div>
        </div>
    )
}
