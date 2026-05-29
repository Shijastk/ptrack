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
import { SITE_URL } from '@/lib/constants'
import Script from 'next/script'

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Parceler',
  description: 'Track your parcels in real time.',
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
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
          <Footer />
          <PendingImportModal />
        </QueryProvider>
        {process.env.NODE_ENV === 'production' && (
          <>
            <Script
              src="https://www.googletagmanager.com/gtag/js?id=G-LVW9FTBZ85"
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">{`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-LVW9FTBZ85');
            `}</Script>
            <Script id="microsoft-clarity" strategy="afterInteractive">{`
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "wqxiu5fa25");
            `}</Script>
          </>
        )}
      </body>
    </html>
  )
}
