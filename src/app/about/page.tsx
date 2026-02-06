import { Button } from '@/components/ui/button'
import Link from "next/link"

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white font-sans text-night-blue">
            {/* Hero Section */}
            <section className="relative flex min-h-[60vh] flex-col items-center justify-center overflow-hidden bg-night-blue px-6 text-center text-white">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900 to-night-blue opacity-50"></div>
                <div className="relative z-10 max-w-3xl space-y-6">
                    <div className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-ramadan-lantern backdrop-blur-sm">
                        Ramadan 2026 Initiative
                    </div>
                    <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
                        Aura Sadaqa
                    </h1>
                    <p className="text-lg text-slate-300 md:text-xl">
                        Connecting hearts with needs through intelligent giving using AI.
                    </p>
                    <div className="pt-4">
                        <Link href="/dashboard">
                            <Button className="h-12 rounded-full bg-ramadan-lantern px-8 text-lg font-semibold text-night-blue hover:bg-yellow-500 shadow-lg hover:shadow-xl transition-all">
                                Start Giving
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-ramadan-lantern/20 blur-3xl"></div>
                <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl"></div>
            </section>

            {/* Mission Section */}
            <section className="mx-auto max-w-5xl px-6 py-20">
                <div className="grid gap-12 md:grid-cols-2">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-night-blue">Our Mission</h2>
                        <p className="text-lg leading-relaxed text-slate-600">
                            Aura Sadaqa bridges the gap between generous donors and families in need across Morocco.
                            By leveraging advanced AI technology, we verify needs and ensure that your Sadaqa reaches
                            the most deserving hands during the holy month of Ramadan.
                        </p>
                    </div>
                    <div className="rounded-2xl border bg-slate-50 p-8 shadow-sm">
                        <h3 className="mb-4 text-xl font-semibold text-ramadan-lantern">
                            Why Aura?
                        </h3>
                        <ul className="space-y-3 text-slate-700">
                            <li className="flex items-start gap-3">
                                <span className="mt-1 block h-2 w-2 rounded-full bg-night-blue"></span>
                                <span>Verified families vetted by local communities.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-1 block h-2 w-2 rounded-full bg-night-blue"></span>
                                <span>Smart matching using AI to identify urgent cases.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-1 block h-2 w-2 rounded-full bg-night-blue"></span>
                                <span>Transparent tracking of your contributions.</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t bg-slate-50 py-12 text-center text-sm text-slate-500">
                <p>© 2026 Aura Sadaqa. All rights reserved.</p>
                <p className="mt-2">Built with ❤️ for the Ummah.</p>
            </footer>
        </div>
    )
}
