import { pageMetadata } from "@/lib/seo"
import DropTitle from "@/components/home/DropTitle"
import ContactExperience from "@/components/home/ContactExperience"
import { wrap, MONO_FONT } from "@/components/home/styles"

export const metadata = pageMetadata({
    title: "Contact",
    description: "Get in touch with Harry Northam about CMS, web operations or a web app that should exist. Or just say hello.",
    path: "/contact",
})

export default function Contact() {
    return (
        <>
            <header style={{ ...wrap, paddingTop: "clamp(32px, 6vw, 72px)", paddingBottom: 56, display: "flex", flexDirection: "column", gap: 24 }}>
                <span style={{ fontFamily: MONO_FONT, fontSize: 14 }}>Contact</span>
                <DropTitle text="Say hello" />
                <p style={{ margin: 0, fontSize: "clamp(19px, 2vw, 24px)", lineHeight: 1.5, maxWidth: "44ch", fontWeight: 500 }}>
                    Got a web problem worth solving, an idea for an app, or just want to talk CMS? Pick a topic to get started, or write whatever you like.
                </p>
            </header>
            <section style={{ ...wrap, paddingBottom: 100 }}>
                <ContactExperience />
            </section>
        </>
    )
}
