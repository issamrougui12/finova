import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Finova Solutions - Cabinet Comptable & Fiscal | Tanger, Maroc',
  description: 'Finova Solutions est votre partenaire de confiance pour l\'optimisation financiere de votre entreprise. Services de comptabilite, fiscalite, creation de societe et accompagnement personnalise a Tanger.',
  keywords: 'cabinet comptable, fiscalite, Tanger, Maroc, creation societe, comptabilite, conseil fiscal, Finova',
  authors: [{ name: 'ROUGUITECH' }],
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'Finova Solutions - Cabinet Comptable & Fiscal',
    description: 'Transformez le chaos de votre comptabilite en un systeme qui travaille pour vous.',
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Finova Solutions',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Finova Solutions - Cabinet Comptable & Fiscal',
    description: 'Transformez le chaos de votre comptabilite en un systeme qui travaille pour vous.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  )
}
