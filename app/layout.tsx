import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ScrollbarVisibility } from '@/components/layout/ScrollbarVisibility'
import { RevealOnScroll } from '@/components/layout/RevealOnScroll'
import { FAQ } from '@/components/sections/FAQ'
import { QueryProvider } from '@/shared/query/QueryProvider'
import { DeviceBootstrap } from '@/shared/bootstrap/DeviceBootstrap'
import { PendingImportModal } from '@/shared/bootstrap/PendingImportModal'

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Parceler',
  description: 'Track your parcels in real time.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <QueryProvider>
          <ScrollbarVisibility />
          <RevealOnScroll />
          <DeviceBootstrap />
          <Navbar />
          <main className="flex-1">{children}</main>
          <FAQ />
          <Footer />
          <PendingImportModal />
        </QueryProvider>
      </body>
    </html>
  )
}
