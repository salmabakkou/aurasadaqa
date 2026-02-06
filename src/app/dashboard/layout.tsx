"use client"

import { ReactNode } from "react"
import Link from "next/link"
import { SadaqaProvider } from "@/components/context/sadaqa-context"
import { motion } from "framer-motion"
import { LogOut, Home, Settings, Sparkles, Moon } from "lucide-react"

export default function DashboardLayout({
    chat,
    explorer,
}: {
    chat: ReactNode
    explorer: ReactNode
}) {

    return (
        <SadaqaProvider>
            <div className="min-h-screen bg-[#001f3f] font-sans text-[#F5F5DC] overflow-hidden relative">
                {/* Background Textures */}
                <div className="absolute inset-0 moroccan-pattern opacity-[0.05] pointer-events-none"></div>
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-maroc-gold via-[#FFD700] to-maroc-gold"></div>

                <div className="flex flex-col h-screen max-w-[1700px] mx-auto p-4 md:p-6 lg:p-10">
                    {/* Header */}
                    <header className="mb-10 flex items-center justify-between px-2 animate-in fade-in slide-in-from-top-4 duration-700">
                        <div className="flex items-center gap-6">
                            <Link href="/" className="group flex items-center gap-4">
                                <div className="h-12 w-12 bg-gradient-to-tr from-maroc-gold to-[#FFD700] rounded-xl flex items-center justify-center shadow-gold group-hover:rotate-12 transition-transform">
                                    <Moon className="text-[#001f3f] h-6 w-6 fill-current" />
                                </div>
                                <h1 className="text-3xl font-heading font-bold tracking-tight text-[#F5F5DC]">
                                    Aura <span className="text-maroc-gold">Sadaqa</span>
                                </h1>
                            </Link>
                            <div className="h-8 w-[1px] bg-maroc-gold/20 hidden md:block"></div>
                            <nav className="hidden md:flex items-center gap-8 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5F5DC]/40">
                                <Link href="/" className="hover:text-maroc-gold transition-colors flex items-center gap-2">
                                    <Home className="h-4 w-4" /> Accueil
                                </Link>
                                <span className="text-maroc-gold flex items-center gap-2 font-black">
                                    <Sparkles className="h-4 w-4" /> IA Dashboard Luxe
                                </span>
                            </nav>
                        </div>

                        <div className="flex items-center gap-6">
                            <div className="px-6 py-2.5 bg-maroc-gold/10 rounded-full border border-maroc-gold/20 text-[10px] font-black uppercase tracking-[0.2em] text-maroc-gold flex items-center gap-3">
                                <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
                                Ramadan Ed. 2026
                            </div>
                        </div>
                    </header>

                    {/* Main Content Grid */}
                    <div className="flex-1 min-h-0">
                        <motion.main
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="grid grid-cols-1 gap-8 lg:grid-cols-12 h-full"
                        >
                            {/* Chat Section */}
                            <section className="lg:col-span-7 h-full overflow-hidden rounded-[2.5rem] border border-maroc-gold/20 bg-[#001f3f]/40 backdrop-blur-xl shadow-luxe relative">
                                {chat}
                            </section>

                            {/* Explorer Section */}
                            <section className="lg:col-span-5 h-full overflow-hidden rounded-[2.5rem] border border-maroc-gold/20 bg-[#002b54]/40 backdrop-blur-md shadow-luxe relative">
                                {explorer}
                            </section>
                        </motion.main>
                    </div>

                    {/* Minimal Footer */}
                    <footer className="mt-8 flex justify-between items-center px-6 text-[10px] text-[#F5F5DC]/20 font-black uppercase tracking-[0.3em]">
                        <p>© 2026 Aura Sadaqa • Royal Moroccan Edition</p>
                        <div className="flex gap-8">
                            <span className="hover:text-maroc-gold cursor-pointer transition-colors">Assistance Luxe</span>
                            <span className="hover:text-maroc-gold cursor-pointer transition-colors">Vie Privée</span>
                        </div>
                    </footer>
                </div>
            </div>
        </SadaqaProvider>
    )
}


