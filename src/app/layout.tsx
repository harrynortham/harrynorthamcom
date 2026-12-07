import type { Metadata } from "next"
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google"
import { Roboto } from 'next/font/google'
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import SiteChrome from "@/components/SiteChrome"
import "./globals.css"

const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    template: `%s | Harry Northam`,
    default: `Harry Northam | Web Operations Manager in Gibraltar`,
  },
  description: "Harry Northam is a Senior Web Operations Manager in Gibraltar. He runs a CMS team at DigitalBeat and builds web apps with Claude.",
  icons: {
    apple: '/apple-touch-icon.png',
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
  },

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <GoogleTagManager gtmId="GTM-KCZFGG4V" />
      <body className={`${roboto.className} flex flex-col min-h-dvh `}>

        <SiteChrome><Header /></SiteChrome>
        {children}
        <SiteChrome><Footer /></SiteChrome>
      </body>
      <GoogleAnalytics gaId="G-BFZBM0LK5M" />
    </html>
  )
}

