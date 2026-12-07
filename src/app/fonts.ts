import {
    Bricolage_Grotesque,
    IBM_Plex_Mono,
    Inter,
    JetBrains_Mono,
    Space_Grotesk,
    Space_Mono,
} from "next/font/google"

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter", display: "swap" })
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-space-grotesk", display: "swap" })
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-jetbrains", display: "swap" })
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-plex-mono", display: "swap" })
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["500", "800"], variable: "--font-bricolage", display: "swap" })
const spaceMono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-space-mono", display: "swap" })

// CSS variables. The main site uses three families; the /redesign previews use all six.
export const siteFontVariables = [inter, bricolage, spaceMono].map((f) => f.variable).join(" ")
export const previewFontVariables = [inter, spaceGrotesk, jetbrains, plexMono, bricolage, spaceMono].map((f) => f.variable).join(" ")
