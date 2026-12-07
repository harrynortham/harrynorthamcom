'use client'

import { usePathname } from 'next/navigation'

// Hides the regular site header/footer on pages that bring their own:
// the homepage, blog, projects, contact and the /redesign previews.
export default function SiteChrome({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    if (pathname === '/' || ['/blog', '/projects', '/contact', '/redesign'].some((p) => pathname?.startsWith(p))) return null
    return <>{children}</>
}
