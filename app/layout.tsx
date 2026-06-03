import type { Metadata } from 'next'
import './globals.css'
import content from '../content.json'

export const metadata: Metadata = {
  title: (content as Record<string, string>).name || '스마택트 템플릿',
  description: (content as Record<string, string>).tagline || '',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  )
}
