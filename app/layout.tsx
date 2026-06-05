import type { Viewport } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ScrollbarVisibility } from '@/components/layout/ScrollbarVisibility'
import { RevealOnScroll } from '@/components/layout/RevealOnScroll'
import { WebVitals } from '@/components/layout/WebVitals'
import { JsonLd } from '@/components/seo/JsonLd'
import { FAQ } from '@/components/sections/FAQ'
import { QueryProvider } from '@/lib/query/QueryProvider'
import { DeviceBootstrap } from '@/components/bootstrap/DeviceBootstrap'
import { PendingImportModal } from '@/components/bootstrap/PendingImportModal'
import { rootMetadata } from '@/lib/seo/metadata'
import { organizationLd, websiteLd } from '@/lib/seo/jsonLd'
import Script from 'next/script'

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata = rootMetadata

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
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
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <JsonLd data={organizationLd} />
        <JsonLd data={websiteLd} />
        {process.env.NODE_ENV !== 'production' && <WebVitals />}
        <QueryProvider>
          <ScrollbarVisibility />
          <RevealOnScroll />
          <DeviceBootstrap />
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <FAQ />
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
