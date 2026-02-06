"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { motion } from "framer-motion"
import { Heart, ShieldCheck, Sparkles, ArrowRight, Menu, Globe, Moon, Star } from "lucide-react"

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
        <div className="min-h-screen bg-[#001f3f] font-sans selection:bg-maroc-gold/30 selection:text-maroc-gold selection:backdrop-blur-md overflow-x-hidden">
            {/* Islamic Pattern Overlay */}
            <div className="fixed inset-0 moroccan-pattern z-0 pointer-events-none"></div>

            {/* Navigation Overlay */}
            <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-[#001f3f]/40 border-b border-maroc-gold/20">
                <div className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-12 h-12 bg-gradient-to-tr from-maroc-gold to-[#FFD700] rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(218,165,32,0.4)] group-hover:rotate-12 transition-transform duration-500">
                        <Moon className="text-[#001f3f] h-6 w-6 fill-current" />
                    </div>
                    <span className="text-2xl font-heading font-bold tracking-tight text-[#F5F5DC]">
                        Aura <span className="text-maroc-gold group-hover:text-white transition-colors">Sadaqa</span>
                    </span>
                </div>
                <div className="hidden md:flex items-center gap-10 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5F5DC]/70">
                    <Link href="#mission" className="hover:text-maroc-gold transition-colors">Notre Mission</Link>
                    <Link href="#impact" className="hover:text-maroc-gold transition-colors">Impact AI</Link>
                    <Link href="/dashboard" className="px-6 py-3 bg-[#4B0082] text-white rounded-xl hover:bg-[#5D00A3] transition-all shadow-xl hover:shadow-[0_0_25px_rgba(75,0,130,0.4)] hover:-translate-y-0.5 border border-white/10">
                        Mon Espace
                    </Link>
                </div>
                <Button variant="ghost" size="icon" className="md:hidden text-maroc-gold">
                    <Menu className="h-6 w-6" />
                </Button>
            </nav>

            {/* Hero Section */}
            <section className="relative min-h-screen pt-24 flex flex-col items-center justify-center overflow-hidden px-6 text-center">
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat scale-105"
                    style={{ backgroundImage: "url('/hero-bg.jpg')" }}
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-[#001f3f]/95 via-[#001f3f]/70 to-[#001f3f]"></div>
                </div>

                <motion.div
                    initial="initial"
                    animate="animate"
                    variants={stagger}
                    className="relative z-10 max-w-5xl space-y-10"
                >
                    <motion.div variants={fadeIn} className="inline-flex items-center gap-3 rounded-full bg-maroc-gold/10 border border-maroc-gold/30 px-8 py-3 text-[10px] font-black uppercase tracking-[0.3em] text-maroc-gold backdrop-blur-xl animate-float">
                        <Sparkles className="h-4 w-4" />
                        Édition Limitée Ramadan
                        <Moon className="h-4 w-4" />
                    </motion.div>

                    <motion.h1 variants={fadeIn} className="text-7xl font-heading font-bold tracking-wide text-[#F5F5DC] md:text-9xl lg:text-[11rem] leading-[0.85] drop-shadow-[0_0_30px_rgba(218,165,32,0.3)]">
                        L&apos;Excellence <br />
                        <span className="gold-gradient-text italic">du Don</span>
                    </motion.h1>

                    <motion.p variants={fadeIn} className="mx-auto max-w-2xl text-xl text-[#F5F5DC]/80 md:text-2xl font-light leading-relaxed drop-shadow-md font-serif italic">
                        &quot;Le meilleur des dons est celui fait pendant le Ramadan.&quot;
                        <br />
                        <span className="text-sm tracking-[0.2em] font-sans font-bold uppercase block mt-4 text-maroc-gold opacity-60">Intelligence & Compassion</span>
                    </motion.p>

                    <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-12">
                        <Link href="/dashboard">
                            <Button className="h-20 rounded-full bg-[#DAA520] hover:bg-[#FFD700] px-16 text-2xl font-black text-[#001f3f] hover:scale-110 transition-all duration-500 group relative overflow-hidden">
                                <span className="relative z-10 flex items-center gap-3 text-[#001f3f]">
                                    Je Participe <ArrowRight className="h-6 w-6 group-hover:translate-x-2 transition-transform" />
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                            </Button>
                        </Link>
                        <Link href="#mission">
                            <Button variant="outline" className="h-20 rounded-full border-2 border-[#DAA520] bg-transparent hover:bg-[#DAA520]/10 px-16 text-2xl font-heading text-[#DAA520] transition-all duration-300">
                                Notre Vision
                            </Button>
                        </Link>
                    </motion.div>
                </motion.div>

                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-40">
                    <Star className="h-4 w-4 text-maroc-gold animate-spin-slow" />
                    <div className="w-[1px] h-16 bg-gradient-to-b from-maroc-gold to-transparent"></div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="relative z-20 py-20 -mt-24">
                <div className="mx-auto max-w-6xl grid grid-cols-2 md:grid-cols-4 gap-6 px-6">
                    {[
                        { label: "Dons Vérifiés", value: "100%", icon: ShieldCheck, color: "text-maroc-emerald" },
                        { label: "Cas Urgents", value: "1.2k+", icon: Sparkles, color: "text-maroc-gold" },
                        { label: "Villes couvertes", value: "12", icon: Globe, color: "text-[#F5F5DC]" },
                        { label: "Impact Oumma", value: "High", icon: Heart, color: "text-maroc-gold" }
                    ].map((stat, i) => (
                        <div key={i} className="glass-card p-10 rounded-[2.5rem] flex flex-col items-center text-center group hover:-translate-y-3 transition-transform duration-700 border-maroc-gold/30">
                            <stat.icon className={`h-10 w-10 mb-6 ${stat.color} filter drop-shadow-[0_0_8px_currentColor]`} />
                            <span className="text-4xl font-heading font-bold text-maroc-gold mb-2">{stat.value}</span>
                            <span className="text-[10px] uppercase tracking-[0.3em] text-[#F5F5DC]/50 font-black">{stat.label}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Mission Section */}
            <section id="mission" className="relative mx-auto max-w-7xl px-6 py-48 overflow-hidden">
                <div className="grid gap-32 lg:grid-cols-2 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                        className="space-y-16"
                    >
                        <div className="space-y-6">
                            <span className="text-maroc-gold font-black tracking-[0.5em] uppercase text-xs opacity-60">Fidélité & Innovation</span>
                            <h2 className="text-6xl font-heading font-bold text-[#F5F5DC] md:text-8xl leading-[0.9]">
                                Au service <br />
                                <span className="text-maroc-gold italic">du Bien.</span>
                            </h2>
                        </div>
                        <p className="text-2xl leading-relaxed text-[#F5F5DC]/70 font-light font-serif">
                            Aura Sadaqa réinvente l&apos;acte de charité. Grâce à une IA éthique, nous identifions les détresses les plus profondes pour y apporter la lumière de votre générosité.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-10">
                            <div className="flex gap-6 p-6 rounded-[2rem] bg-white/5 border border-white/10 hover:border-maroc-gold/50 transition-colors duration-500 group">
                                <div className="h-16 w-16 rounded-2xl bg-maroc-gold/10 flex items-center justify-center shrink-0 group-hover:bg-maroc-gold/20 transition-all">
                                    <ShieldCheck className="text-maroc-gold h-8 w-8" />
                                </div>
                                <div>
                                    <h4 className="font-heading text-xl font-bold text-[#F5F5DC]">Vérification</h4>
                                    <p className="text-sm text-[#F5F5DC]/50 mt-1">Analyse prédictive des besoins vitaux.</p>
                                </div>
                            </div>
                            <div className="flex gap-6 p-6 rounded-[2rem] bg-[#4B0082]/10 border border-[#4B0082]/20 hover:border-white/30 transition-colors duration-500 group">
                                <div className="h-16 w-16 rounded-2xl bg-[#4B0082]/20 flex items-center justify-center shrink-0 group-hover:bg-[#4B0082]/40 transition-all">
                                    <Sparkles className="text-white h-8 w-8" />
                                </div>
                                <div>
                                    <h4 className="font-heading text-xl font-bold text-[#F5F5DC]">Transparence</h4>
                                    <p className="text-sm text-[#F5F5DC]/50 mt-1">Traçabilité complète via notre hub IA.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute -inset-10 bg-gradient-to-tr from-maroc-gold/30 via-transparent to-[#4B0082]/30 rounded-full blur-[120px] animate-pulse"></div>

                        <div className="relative glass-card p-16 rounded-[3rem] border border-maroc-gold/40 overflow-hidden group min-h-[500px] flex flex-col justify-center">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-maroc-gold/10 rounded-full -mr-24 -mt-24 blur-3xl group-hover:bg-maroc-gold/20 transition-all duration-1000"></div>

                            <h3 className="text-5xl font-heading font-bold text-maroc-gold mb-12 flex items-center gap-4">
                                Pourquoi Aura ?
                            </h3>

                            <ul className="space-y-10">
                                {[
                                    "Algorithmes de priorisation communautaire exclusive.",
                                    "Zéro frais : Votre don est reversé à 100%.",
                                    "Certifié par les autorités locales et l'expertise IA.",
                                    "Rapports d'impact hebdomadaires personnalisés."
                                ].map((text, i) => (
                                    <li key={i} className="flex gap-6 items-center group/item hover:translate-x-3 transition-transform duration-500">
                                        <div className="h-4 w-4 rounded-full bg-maroc-gold shadow-[0_0_15px_rgba(218,165,32,0.6)] group-hover/item:scale-150 transition-all"></div>
                                        <span className="text-xl text-[#F5F5DC]/80 font-medium group-hover/item:text-white transition-colors">{text}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="py-48 px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="mx-auto max-w-5xl glass-card rounded-[4rem] p-24 space-y-12 relative overflow-hidden border-maroc-gold/40"
                >
                    <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-maroc-gold/20 rounded-full blur-[100px]"></div>
                    <Star className="h-12 w-12 text-maroc-gold mx-auto mb-8 animate-float" />
                    <h2 className="text-6xl font-heading font-bold text-[#F5F5DC]">Transformez un destin</h2>
                    <p className="text-2xl text-[#F5F5DC]/60 max-w-2xl mx-auto font-light font-serif">Votre générosité est l&apos;investissement le plus précieux pour l&apos;éternité.</p>
                    <Link href="/dashboard" className="inline-block pt-8">
                        <Button className="h-20 px-20 rounded-full bg-maroc-gold text-[#001f3f] text-2xl font-black hover:bg-[#FFD700] hover:scale-110 shadow-[0_0_40px_rgba(218,165,32,0.5)] transition-all">
                            Accéder à mon Espace Luxe
                        </Button>
                    </Link>
                </motion.div>
            </section>

            {/* Footer */}
            <footer className="bg-[#001021] py-32 text-[#F5F5DC] border-t border-maroc-gold/20 relative z-10">
                <div className="mx-auto max-w-7xl px-6 grid gap-20 md:grid-cols-3">
                    <div className="space-y-8">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-maroc-gold rounded-2xl flex items-center justify-center shadow-lg">
                                <Moon className="text-[#001f3f] h-8 w-8 fill-current" />
                            </div>
                            <span className="text-4xl font-heading font-bold">Aura Sadaqa</span>
                        </div>
                        <p className="text-[#F5F5DC]/50 font-light leading-relaxed text-lg italic">
                            &quot;L&apos;IA au service de la Oumma marocaine pour un Ramadan d&apos;exception.&quot;
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-12 md:col-span-2">
                        <div className="space-y-6">
                            <h4 className="font-black text-maroc-gold text-xs uppercase tracking-[0.3em]">Navigation</h4>
                            <ul className="space-y-4 text-[#F5F5DC]/60 text-sm font-bold">
                                <li><Link href="#" className="hover:text-white transition-colors">Notre Vision</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors">Cas d&apos;Urgence</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors">Rapports Impact</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors">S&apos;inscrire</Link></li>
                            </ul>
                        </div>
                        <div className="space-y-6">
                            <h4 className="font-black text-maroc-gold text-xs uppercase tracking-[0.3em]">Légal</h4>
                            <ul className="space-y-4 text-[#F5F5DC]/60 text-sm font-bold">
                                <li><Link href="#" className="hover:text-white transition-colors">Confidentialité</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors">Conditions</Link></li>
                                <li><Link href="/dashboard" className="text-maroc-gold hover:underline">Accès Consultant</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="mx-auto max-w-7xl px-6 mt-32 pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-[#F5F5DC]/30 font-black uppercase tracking-[0.4em]">
                    <p>© 2026 Aura Sadaqa Hub. Royal Edition.</p>
                    <div className="flex gap-12">
                        <span className="hover:text-maroc-gold cursor-pointer">Twitter</span>
                        <span className="hover:text-maroc-gold cursor-pointer">LinkedIn</span>
                        <span className="hover:text-maroc-gold cursor-pointer">Instagram</span>
                    </div>
                </div>
            </footer>
        </div>
    )
}
