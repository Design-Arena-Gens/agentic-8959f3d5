import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Nauka Islandzkiego - Interaktywne Ćwiczenia',
  description: 'Aplikacja do nauki języka islandzkiego z interaktywnymi ćwiczeniami',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  )
}
