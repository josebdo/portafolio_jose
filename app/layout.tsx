import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Jose Rivas — Desarrollador Web Full Stack',
  description: 'Desarrollador Web Full Stack especializado en Next.js, React y TypeScript. Construyo productos web modernos y escalables.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
