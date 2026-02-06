"use client"

import { ReactNode } from "react"
import Link from "next/link"
import { SadaqaProvider } from "@/components/context/sadaqa-context"
import { motion } from "framer-motion"
import { LogOut, Home, Settings, Sparkles, Moon, LayoutDashboard } from "lucide-react"

export default function DashboardLayout({
    chat,
    explorer,
}: {
    chat: ReactNode
    explorer: ReactNode
}) {
    return (
        <SadaqaProvider>
            <div className="min-h-screen bg-midnight-blue font-sans text-cream overflow-hidden relative">
                {/* Background Textures */}
                <div className="absolute inset-0 moroccan-pattern opacity-5 pointer-events-none"></div>
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"></div>

                <div className="flex flex-col h-screen w-full mx-auto p-4 md:p-6 lg:p-6 gap-6 relative z-10">
                    <header className="flex-none flex items-center justify-between px-2">
                        <div className="flex items-center gap-6">
                            <Link href="/" className="group flex items-center gap-4">
                                <div className="h-10 w-10 bg-sky-blue rounded-lg flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform duration-500 shadow-sky-blue/20">
                                    <Moon className="text-midnight-blue h-6 w-6 fill-current" />
                                </div>
                                <div className="hidden sm:block">
                                    <h1 className="text-xl font-heading font-bold tracking-tight text-cloud leading-none">
                                        Aura <span className="text-sky-blue">Sadaqa</span>
                                    </h1>
                                    <p className="text-[8px] text-sky-blue/60 uppercase tracking-[0.3em] font-bold mt-1">Espace Privé</p>
                                </div>
                            </Link>

                            <nav className="hidden xl:flex items-center gap-6 ml-8 text-[9px] font-bold uppercase tracking-[0.2em] text-cloud/40 px-5 py-2 rounded-full border border-white/5 bg-white/5 backdrop-blur-md">
                                <Link href="/" className="hover:text-sky-blue transition-colors flex items-center gap-2">
                                    <Home className="h-3 w-3" /> Accueil
                                </Link>
                                <span className="text-sky-blue flex items-center gap-2 font-black bg-sky-blue/10 px-3 py-1 rounded-full border border-sky-blue/20">
                                    <LayoutDashboard className="h-3 w-3" /> Tableau de bord
                                </span>
                            </nav>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="px-4 py-1.5 bg-electric-blue/10 rounded-full border border-electric-blue/20 text-[9px] font-black uppercase tracking-[0.2em] text-electric-blue flex items-center gap-2">
                                <span className="relative flex h-1.5 w-1.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric-blue opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-electric-blue"></span>
                                </span>
                                Système Actif
                            </div>
                        </div>
                    </header>

                    {/* Main Content Grid */}
                    <div className="flex-1 min-h-0">
                        <motion.main
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full min-h-0"
                        >
                            {/* Chat Section */}
                            <section className="lg:col-span-7 h-full flex flex-col overflow-hidden rounded-[2rem] border border-white/5 bg-deep-navy/20 backdrop-blur-xl shadow-2xl relative">
                                {chat}
                            </section>

                            {/* Explorer Section */}
                            <section className="lg:col-span-5 h-full flex flex-col overflow-hidden rounded-[2rem] border border-white/5 bg-midnight-blue/40 backdrop-blur-xl shadow-2xl relative">
                                {explorer}
                            </section>
                        </motion.main>
                    </div>

                    {/* Minimal Footer */}
                    <footer className="mt-4 flex justify-between items-center px-4 text-[9px] text-cream/20 font-bold uppercase tracking-[0.3em]">
                        <p>© 2026 Aura Sadaqa</p>
                        <div className="flex gap-8">
                            <span className="hover:text-gold cursor-pointer transition-colors text-[8px]">Sécurité</span>
                            <span className="hover:text-gold cursor-pointer transition-colors text-[8px]">Assistance</span>
                        </div>
                    </footer>
                </div>
            </div>
        </SadaqaProvider>
    )
}
