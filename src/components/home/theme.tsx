'use client'

import { createContext, useContext, useEffect, useRef, useState } from "react"

export type ThemeKey = "night" | "sunny" | "mint" | "term"
export type Theme = { label: string; bg: string; fg: string; accent: string; onAccent: string; display: string; body: string }

const BRICOLAGE = "var(--font-bricolage), sans-serif"
export const MONO = "var(--font-space-mono), monospace"
const INTER = "var(--font-inter), sans-serif"

export const THEMES: Record<ThemeKey, Theme> = {
    night: { label: "Night", bg: "#0D0B26", fg: "#F3F1FF", accent: "#9D8CFF", onAccent: "#0D0B26", display: BRICOLAGE, body: INTER },
    sunny: { label: "Sunny", bg: "#FFE14D", fg: "#141414", accent: "#FF4F8B", onAccent: "#141414", display: BRICOLAGE, body: INTER },
    mint: { label: "Mint", bg: "#D9F2E2", fg: "#0E2A1B", accent: "#D6451B", onAccent: "#FFFFFF", display: BRICOLAGE, body: INTER },
    term: { label: "Terminal", bg: "#050505", fg: "#3BFF8A", accent: "#3BFF8A", onAccent: "#050505", display: MONO, body: MONO },
}
export const DEFAULT_THEME: ThemeKey = "night"
const STORAGE_KEY = "hn-theme"

type Ctx = { t: Theme; themeKey: ThemeKey; pickTheme: (k: ThemeKey) => void; wipe: string | null }
const ThemeContext = createContext<Ctx | null>(null)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [themeKey, setThemeKey] = useState<ThemeKey>(DEFAULT_THEME)
    const [wipe, setWipe] = useState<string | null>(null)
    const timeouts = useRef<ReturnType<typeof setTimeout>[]>([])

    // Remember the visitor's pick between pages and visits.
    useEffect(() => {
        try {
            const saved = window.localStorage.getItem(STORAGE_KEY) as ThemeKey | null
            if (saved && saved in THEMES) setThemeKey(saved)
        } catch { /* storage unavailable */ }
        const pending = timeouts.current
        return () => pending.forEach(clearTimeout)
    }, [])

    const pickTheme = (k: ThemeKey) => {
        if (k === themeKey || wipe) return
        setWipe(THEMES[k].bg)
        timeouts.current.push(setTimeout(() => {
            setThemeKey(k)
            try { window.localStorage.setItem(STORAGE_KEY, k) } catch { /* ignore */ }
        }, 480))
        timeouts.current.push(setTimeout(() => setWipe(null), 920))
    }

    return <ThemeContext.Provider value={{ t: THEMES[themeKey], themeKey, pickTheme, wipe }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
    const ctx = useContext(ThemeContext)
    if (!ctx) throw new Error("useTheme must be used inside ThemeProvider")
    return ctx
}
