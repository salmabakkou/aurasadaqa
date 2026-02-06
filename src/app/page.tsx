"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { motion } from "framer-motion"
import { Heart, ShieldCheck, Sparkles, ArrowRight, Menu, Globe, Moon, Star, Zap } from "lucide-react"

export default function LandingPage() {
    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8 }
    }

    const stagger = {
        animate: {
            transition: {
                staggerChildren: 0.15
            }
        }
    }

    return (
        <div className="min-h-screen bg-midnight-blue font-sans selection:bg-sky-blue/30 selection:text-sky-blue overflow-x-hidden text-cloud">
            {/* Ambient Background Effects */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 moroccan-pattern opacity-5"></div>
            </div>

            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 md:px-12 bg-midnight-blue/80 border-b border-white/5">
                <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-10 h-10 bg-sky-blue rounded-lg flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform duration-500 shadow-sky-blue/20">
                        <Moon className="text-midnight-blue h-6 w-6 fill-current" />
                    </div>
                    <span className="text-xl md:text-2xl font-heading font-bold tracking-tight">
                        Aura <span className="text-sky-blue">Sadaqa</span>
                    </span>
                </div>

                <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-cloud/60">
                    <Link href="#mission" className="hover:text-sky-blue transition-colors">Vision</Link>
                    <Link href="#impact" className="hover:text-sky-blue transition-colors">Impact</Link>
                    <Link href="/dashboard" className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all hover:scale-105">
                        Tableau de bord
                    </Link>
                </div>

                <Button variant="ghost" size="icon" className="md:hidden text-sky-blue hover:bg-sky-blue/10">
                    <Menu className="h-6 w-6" />
                </Button>
            </nav>

            {/* Hero Section */}
            <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 overflow-hidden">
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-70"
                        style={{ backgroundImage: 'url("/hero-bg.png")' }}
                    ></div>
                    <div className="absolute inset-0 bg-midnight-blue/40"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1E2C] via-transparent to-transparent"></div>
                </div>

                <motion.div
                    initial="initial"
                    animate="animate"
                    variants={stagger}
                    className="relative z-10 max-w-6xl w-full text-center space-y-8"
                >
                    <motion.div variants={fadeIn} className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 bg-sky-blue/5 border border-sky-blue/20 text-[10px] font-bold uppercase tracking-[0.2em] text-sky-blue animate-float">
                        <Star className="h-3 w-3 fill-current" />
                        Solidarité Augmentée par l&apos;IA
                    </motion.div>

                    <motion.h1 variants={fadeIn} className="text-6xl md:text-8xl lg:text-[10rem] font-heading font-bold leading-[0.9] tracking-tight">
                        Donner avec <br />
                        <span className="text-sky-blue text-glow italic">Excellence.</span>
                    </motion.h1>

                    <motion.p variants={fadeIn} className="max-w-2xl mx-auto text-lg md:text-xl text-cloud/60 font-serif italic leading-relaxed">
                        &quot;Le meilleur des dons est celui fait avec le cœur et guidé par la sagesse.&quot;
                        <span className="block mt-4 text-xs font-sans font-bold uppercase tracking-[0.2em] text-soft-blue opacity-80">Intelligence & Compassion au service de la Oumma</span>
                    </motion.p>

                    <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-10">
                        <Link href="/dashboard">
                            <Button className="h-16 px-12 rounded-full bg-sky-blue hover:bg-soft-blue text-midnight-blue font-bold text-lg shadow-[0_0_40px_rgba(56,189,248,0.2)] hover:shadow-[0_0_60px_rgba(56,189,248,0.4)] transition-all duration-500 hover:scale-105">
                                Participer à l&apos;Action
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
                    <div className="w-[1px] h-20 bg-gradient-to-b from-white to-transparent"></div>
                </div>
            </section>

            {/* Features/Stats Grid */}
            <section className="relative z-10 py-32 px-6 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            title: "Analyse Prédictive",
                            desc: "Notre IA identifie les situations de détresse avant qu&apos;elles ne deviennent critiques.",
                            icon: Zap,
                            color: "text-sky-blue"
                        },
                        {
                            title: "Transparence Royale",
                            desc: "Chaque centime est tracé et son impact visualisé en temps réel.",
                            icon: ShieldCheck,
                            color: "text-sky-blue"
                        },
                        {
                            title: "Cercle d&apos;Élite",
                            desc: "Rejoignez une communauté de donateurs dévoués à l&apos;excellence.",
                            icon: Sparkles,
                            color: "text-soft-blue"
                        }
                    ].map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="glass-card p-10 rounded-3xl border border-white/5 hover:border-sky-blue/20 transition-all duration-500 group"
                        >
                            <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform ${feature.color}`}>
                                <feature.icon className="h-7 w-7" />
                            </div>
                            <h3 className="text-2xl font-heading font-bold mb-4">{feature.title}</h3>
                            <p className="text-cloud/50 leading-relaxed text-sm">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Quote / Mission */}
            <section id="mission" className="py-40 px-6 bg-royal-blue/30 relative">
                <div className="max-w-4xl mx-auto text-center space-y-12">
                    <Moon className="h-12 w-12 text-sky-blue mx-auto opacity-20" />
                    <h2 className="text-4xl md:text-6xl font-heading font-bold leading-tight">
                        Une vision moderne de la <br />
                        <span className="text-sky-blue italic">Solidarité.</span>
                    </h2>
                    <p className="text-xl md:text-2xl font-serif text-cloud/70 leading-relaxed italic">
                        &quot;Aura Sadaqa n&apos;est pas seulement une plateforme de don. C&apos;est un écosystème où l&apos;innovation technologique rencontre la profondeur de nos valeurs spirituelles, pour créer un impact sans précédent.&quot;
                    </p>
                    <div className="flex items-center justify-center gap-4 pt-8">
                        <div className="w-12 h-[1px] bg-sky-blue/30"></div>
                        <span className="text-xs font-bold uppercase tracking-[0.4em] text-sky-blue">L&apos;Esprit Aura</span>
                        <div className="w-12 h-[1px] bg-sky-blue/30"></div>
                    </div>
                </div>
            </section>

            {/* Footer Simplifié */}
            <footer className="py-16 px-6 border-t border-white/5 bg-[#0A1E2C] relative z-10 text-center">
                <div className="max-w-3xl mx-auto space-y-8">
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-10 h-10 bg-sky-blue rounded-xl flex items-center justify-center shadow-lg shadow-sky-blue/20">
                            <Moon className="text-midnight-blue h-6 w-6 fill-current" />
                        </div>
                        <span className="text-2xl font-heading font-bold text-cloud">Aura Sadaqa</span>
                    </div>

                    <p className="text-cloud/40 text-sm max-w-md mx-auto italic">
                        "L'excellence au service de la générosité."
                    </p>

                    <div className="flex justify-center gap-8 text-[11px] font-bold uppercase tracking-[0.2em] text-cloud/60">
                        <Link href="/dashboard" className="hover:text-sky-blue transition-colors">Explorer</Link>
                        <Link href="#mission" className="hover:text-sky-blue transition-colors">Notre Vision</Link>
                        <Link href="/dashboard" className="hover:text-sky-blue transition-colors">Dashboard</Link>
                    </div>

                    <p className="text-[10px] text-cloud/20 uppercase tracking-widest pt-8">
                        © 2026 Aura Sadaqa • Esprit de Ramadan • Maroc
                    </p>
                </div>
            </footer>
        </div>
    )
}
