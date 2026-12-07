import type { Metadata } from "next"
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google"
import { Roboto } from 'next/font/google'
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import SiteChrome from "@/components/SiteChrome"
import { HOME_DESCRIPTION, HOME_TITLE, NAME, OG_IMAGE, SITE_URL, X_HANDLE } from "@/lib/seo"
import "./globals.css"

const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: `%s | ${NAME}`,
    default: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  applicationName: NAME,
  authors: [{ name: NAME, url: SITE_URL }],
  creator: NAME,
  openGraph: { type: "website", siteName: NAME, locale: "en_GB", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", creator: X_HANDLE, site: X_HANDLE, images: [OG_IMAGE.url] },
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
    <html lang="en-GB">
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

