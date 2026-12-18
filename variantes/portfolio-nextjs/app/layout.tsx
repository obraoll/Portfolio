import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Dawn-Smith Obraoll - Portfolio BTS SIO SLAM',
  description: 'Portfolio de Dawn-Smith Obraoll Nzonzolhot Maleka, Développeur Web & Étudiant en BTS SIO (SLAM). Projets, compétences, parcours et contact.',
  keywords: ['développeur web', 'BTS SIO', 'SLAM', 'React', 'TypeScript', 'Next.js'],
  authors: [{ name: 'Dawn-Smith Obraoll' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#2563eb',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}
