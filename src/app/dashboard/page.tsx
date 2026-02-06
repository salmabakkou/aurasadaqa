"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Heart, ShieldCheck, Sparkles, TrendingUp, Users, Calendar, ArrowRight, Wallet, Target } from "lucide-react"

export default function DashboardPage() {
    return (
        <div className="h-full overflow-y-auto p-4 md:p-8 space-y-8 scrollbar-hide">
            {/* Greeting Header */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
            >
                <div>
                    <h1 className="text-3xl md:text-4xl font-heading font-bold">
                        Paix sur vous, <span className="text-gold">Bienfaiteur</span>
                    </h1>
                    <p className="text-cream/40 font-serif italic mt-1 md:text-lg">
                        &quot;Votre générosité est une lumière qui ne s&apos;éteint jamais.&quot;
                    </p>
                </div>
                <Button className="bg-gold hover:bg-gold-light text-midnight-blue rounded-xl px-8 py-6 text-sm font-bold transition-all hover:scale-105 shadow-lg shadow-gold/20">
                    <Heart className="mr-2 h-4 w-4 fill-current" /> Faire un Don
                </Button>
            </motion.div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {[
                    { label: "Total Dons", value: "4,800", unit: "MAD", icon: Wallet, color: "text-gold" },
                    { label: "Impact", value: "24", unit: "Vies", icon: Users, color: "text-electric-blue" },
                    { label: "Projets", value: "5", unit: "Actifs", icon: Target, color: "text-soft-purple" },
                    { label: "Baraka", value: "1.2k", unit: "Pts", icon: Sparkles, color: "text-gold" },
                ].map((stat, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="p-5 md:p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm group hover:border-gold/20 transition-all"
                    >
                        <div className={`p-2 w-fit rounded-lg bg-white/5 mb-4 group-hover:scale-110 transition-transform ${stat.color}`}>
                            <stat.icon className="h-5 w-5 md:h-6 md:w-6" />
                        </div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-cream/40 mb-1">{stat.label}</p>
                        <h3 className="text-xl md:text-2xl font-heading font-bold">
                            {stat.value} <span className="text-[10px] font-sans text-cream/20 font-black">{stat.unit}</span>
                        </h3>
                    </motion.div>
                ))}
            </div>

            {/* Content Body */}
            <div className="grid xl:grid-cols-3 gap-8 pb-8">
                {/* Active Support */}
                <div className="xl:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-heading font-bold text-cream/80">Support Prioritaire</h2>
                        <button className="text-[10px] font-black uppercase tracking-widest text-gold hover:text-white transition-colors">Tout explorer</button>
                    </div>

                    {[1, 2].map((i) => (
                        <div key={i} className="glass-card p-6 md:p-8 rounded-[2rem] border border-white/5 hover:border-white/10 transition-all group overflow-hidden relative">
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <TrendingUp className="h-24 w-24 text-gold rotate-12" />
                            </div>

                            <div className="flex flex-col md:flex-row gap-6 relative z-10 text-glow-none">
                                <div className="w-full md:w-40 h-28 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/5 overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-tr from-gold/10 to-transparent"></div>
                                    <Users className="h-8 w-8 text-white/10" />
                                </div>
                                <div className="flex-1 space-y-4">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <span className="inline-block px-2 py-0.5 rounded-full bg-electric-blue/10 text-electric-blue text-[8px] font-black uppercase tracking-wider mb-2">Impact Direct</span>
                                            <h3 className="text-lg font-bold group-hover:text-gold transition-colors">Soutien Scolaire - Région Atlas</h3>
                                        </div>
                                    </div>
                                    <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                                        <div className="bg-gold h-full rounded-full w-[65%]" style={{ transition: 'width 2s ease' }}></div>
                                    </div>
                                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                                        <span className="text-cream/40">Objectif <span className="text-cream">2,500 MAD</span></span>
                                        <span className="text-gold">65% Progress</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Vertical Sidebar Info */}
                <div className="space-y-6">
                    <div className="p-8 rounded-[2rem] border border-white/5 bg-white/5 space-y-8 relative overflow-hidden">
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-gold/10 rounded-full blur-3xl"></div>

                        <h3 className="text-lg font-heading font-bold flex items-center gap-3">
                            <Calendar className="h-5 w-5 text-gold" /> Événements
                        </h3>

                        <div className="space-y-6">
                            {[
                                { date: "15", month: "OCT", title: "Nuit du Destin", subtitle: "Collecte Spéciale" },
                                { date: "01", month: "NOV", title: "Aïd el-Fitr", subtitle: "Préparatifs" },
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4 group cursor-pointer">
                                    <div className="w-12 h-14 rounded-xl bg-midnight-blue border border-white/10 flex flex-col items-center justify-center shadow-lg group-hover:border-gold transition-colors">
                                        <span className="text-[8px] font-black text-cream/40">{item.month}</span>
                                        <span className="text-lg font-black text-gold leading-none">{item.date}</span>
                                    </div>
                                    <div className="flex flex-col justify-center">
                                        <p className="text-sm font-bold group-hover:text-gold transition-colors">{item.title}</p>
                                        <p className="text-[10px] text-cream/30">{item.subtitle}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Button variant="outline" className="w-full border-white/10 hover:border-gold hover:text-gold bg-transparent transition-all rounded-xl text-[10px] font-black tracking-widest uppercase">
                            Voir plus
                        </Button>
                    </div>

                    <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-gold/20 to-transparent border border-gold/10 text-center space-y-4">
                        <Sparkles className="h-8 w-8 text-gold mx-auto" />
                        <h4 className="text-lg font-heading font-bold italic">Cercle Aura</h4>
                        <p className="text-xs text-cream/50 leading-relaxed">
                            Accédez à des opportunités de don exclusives adaptées à votre profil.
                        </p>
                        <button className="text-[9px] font-black uppercase tracking-[0.3em] text-gold hover:text-white transition-colors underline underline-offset-8 decoration-gold/50 hover:decoration-white">Upgrade membership</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
