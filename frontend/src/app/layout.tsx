import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '智能计算器',
  description: '使用 Next.js 和 ConnectRPC 构建的现代计算器应用',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
