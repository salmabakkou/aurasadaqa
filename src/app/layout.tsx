import type { Metadata } from 'next'
import { Inter, Amiri, Cinzel } from 'next/font/google'
import './globals.css'
import { cn } from '@/lib/utils'

import { AuthProvider } from '@/components/providers/auth-provider'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const amiri = Amiri({ weight: ['400', '700'], subsets: ['arabic'], variable: '--font-amiri' })
const cinzel = Cinzel({ subsets: ['latin'], variable: '--font-cinzel' })

export const metadata: Metadata = {
    title: 'Aura Sadaqa - Ramadan Edition Luxe',
    description: 'Une expérience de solidarité raffinée et intelligente.',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="fr" className="scroll-smooth">
            <body className={cn(
                "min-h-screen bg-[#001f3f] font-sans antialiased selection:bg-[#DAA520]/30 selection:text-[#DAA520]",
                inter.variable,
                amiri.variable,
                cinzel.variable
            )}>

                <AuthProvider>
                    {children}
                </AuthProvider>
            </body>
        </html>
    )
}

