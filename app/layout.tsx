import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '차량관리',
  description: '나의 차량을 효율적으로 관리하세요',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className="bg-gray-50">
        <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center">
            <h1 className="text-2xl font-bold text-blue-600">🚗 차량관리</h1>
          </div>
        </nav>
        <main className="max-w-6xl mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  )
}
