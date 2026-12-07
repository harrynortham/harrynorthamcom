import type { Metadata } from "next"
import ConsentManager from "@/components/ConsentManager"
import { HOME_DESCRIPTION, HOME_TITLE, NAME, OG_IMAGE, RSS_ALTERNATE, SITE_URL, X_HANDLE } from "@/lib/seo"
import "./globals.css"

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
  alternates: { types: RSS_ALTERNATE },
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
      <body style={{ display: "flex", flexDirection: "column", minHeight: "100dvh" }}>
        {children}
        {/* Google Tag Manager and Analytics only load after the visitor accepts cookies */}
        <ConsentManager gtmId="GTM-KCZFGG4V" gaId="G-BFZBM0LK5M" />
      </body>
    </html>
  )
}
