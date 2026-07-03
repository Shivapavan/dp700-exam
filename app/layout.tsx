import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DP-700 Practice Exam — Microsoft Fabric Data Engineer',
  description: 'Free DP-700 Microsoft Fabric Data Engineer Associate practice exam with 65 questions, instant feedback, and detailed explanations.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
