import type { Metadata, Viewport } from 'next'
import { Lato, Lora } from 'next/font/google'
import './globals.css'

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-sans',
})

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-serif',
})

export const metadata: Metadata = {
  title: '내 독서 노트 | My Reading Log',
  description: '읽은 책을 기록하고 별점과 메모를 남기는 개인 독서 노트',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f7f3ec',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" className={`bg-background ${lato.variable} ${lora.variable}`}>
      <body className="antialiased font-sans">{children}</body>
    </html>
  )
}
