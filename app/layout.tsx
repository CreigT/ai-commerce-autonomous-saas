import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Autonomous AI Commerce SaaS',
  description: 'Fully autonomous AI-native commerce platform. Add variables and deploy. No routine human involvement.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">{children}</body>
    </html>
  )
}