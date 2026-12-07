"use client"

import { useForm } from "react-hook-form"
import { useEffect, useRef, useState, type CSSProperties } from "react"
import { submitContactForm } from "@/lib/contact-action"
import type { ContactValues as Values } from "@/lib/contact-schema"

// Quick checks in the browser, matching the server's rules in lib/contact-schema.ts.
// (The server re-checks everything; doing it this way keeps the zod library out of the page.)
const rules = {
    name: {
        validate: (v: string) => {
            const t = v.trim()
            if (t.length < 2) return "Name must be at least 2 characters."
            if (t.length > 100) return "Name must be 100 characters or fewer."
            return true
        },
    },
    email: {
        validate: (v: string) => {
            const t = v.trim()
            if (t.length > 254) return "Email address is too long."
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t) || "Please enter a valid email address."
        },
    },
    message: {
        validate: (v: string) => {
            const t = v.trim()
            if (t.length < 30) return "Message must be at least 30 characters."
            if (t.length > 5000) return "Message must be 5,000 characters or fewer."
            return true
        },
    },
}

// Colours come from the theme's CSS variables (set by SiteShell).
const FG = "var(--rd-fg)"
const ACCENT = "var(--rd-accent)"
const ON_ACCENT = "var(--rd-on-accent)"

export default function HomeContactForm({ prefill, idPrefix = "hc" }: { prefill?: { text: string; key: number }; idPrefix?: string }) {
    const [sending, setSending] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [sent, setSent] = useState(false)
    const honeypot = useRef<HTMLInputElement>(null)  // hidden field only bots fill in
    const startedAt = useRef(0)                      // when the form appeared, for the speed check
    useEffect(() => { startedAt.current = Date.now() }, [sent])
    const { register, handleSubmit, reset, setValue, setFocus, formState: { errors } } = useForm<Values>({
        defaultValues: { name: "", email: "", message: "" },
    })

    // A topic chip on the contact page starts the message off.
    useEffect(() => {
        if (!prefill) return
        setSent(false)
        setValue("message", prefill.text)
        setFocus("message")
    }, [prefill, setValue, setFocus])

    const onSubmit = async (values: Values) => {
        setSending(true)
        setError(null)
        try {
            const result = await submitContactForm({
                ...values,
                website: honeypot.current?.value ?? "",
                elapsedMs: Date.now() - startedAt.current,
            })
            if (result?.success) {
                reset()
                setSent(true)
            } else {
                setError(result?.error || "An unexpected error occurred")
            }
        } catch (e) {
            console.error(e)
            setError("There was a problem submitting your message")
        } finally {
            setSending(false)
        }
    }

    const label: CSSProperties = { fontFamily: "var(--font-space-mono), monospace", fontSize: 13, textTransform: "uppercase" }
    const field: CSSProperties = { width: "100%", boxSizing: "border-box", background: "transparent", color: FG, border: `2px solid ${FG}`, borderRadius: 16, padding: "14px 16px", fontSize: 17, fontFamily: "inherit" }
    const err: CSSProperties = { fontSize: 14, fontWeight: 600 }

    if (sent) {
        return (
            <div role="status" className="rd-rise-in" style={{ border: `2px solid ${FG}`, borderRadius: 24, padding: 32, background: ACCENT, color: ON_ACCENT, display: "flex", flexDirection: "column", gap: 8 }}>
                <span style={{ fontFamily: "var(--rd-display)", fontWeight: 800, fontSize: 32 }}>Message sent.</span>
                <span style={{ fontSize: 17 }}>Thanks for getting in touch. I&apos;ll get back to you soon.</span>
                <button type="button" onClick={() => setSent(false)} style={{ alignSelf: "flex-start", marginTop: 8, minHeight: 44, padding: "0 18px", borderRadius: 999, border: `2px solid ${ON_ACCENT}`, background: "transparent", color: ON_ACCENT, fontWeight: 600, cursor: "pointer" }}>Send another</button>
            </div>
        )
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {/* Honeypot: invisible to people and screen readers. Bots fill it in and get ignored. */}
            <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
                <label htmlFor={`${idPrefix}-website`}>Leave this empty</label>
                <input id={`${idPrefix}-website`} ref={honeypot} name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 18 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <label htmlFor={`${idPrefix}-name`} style={label}>Name</label>
                    <input id={`${idPrefix}-name`} autoComplete="name" aria-invalid={!!errors.name} {...register("name", rules.name)} style={field} />
                    {errors.name && <span role="alert" style={err}>⚠ {errors.name.message}</span>}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <label htmlFor={`${idPrefix}-email`} style={label}>Email</label>
                    <input id={`${idPrefix}-email`} type="email" autoComplete="email" aria-invalid={!!errors.email} {...register("email", rules.email)} style={field} />
                    {errors.email && <span role="alert" style={err}>⚠ {errors.email.message}</span>}
                </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <label htmlFor={`${idPrefix}-message`} style={label}>Message</label>
                <textarea id={`${idPrefix}-message`} rows={6} aria-invalid={!!errors.message} {...register("message", rules.message)} style={{ ...field, resize: "vertical" }} />
                {errors.message && <span role="alert" style={err}>⚠ {errors.message.message}</span>}
            </div>
            {error && <div role="alert" style={{ ...err, border: `2px solid ${FG}`, borderRadius: 12, padding: "12px 16px" }}>⚠ {error}</div>}
            <button type="submit" disabled={sending} className="rd-pop" style={{ alignSelf: "flex-start", minHeight: 56, padding: "0 30px", borderRadius: 999, border: "none", background: ACCENT, color: ON_ACCENT, fontWeight: 700, fontSize: 17, cursor: sending ? "wait" : "pointer", opacity: sending ? 0.7 : 1 }}>
                {sending ? "Sending…" : "Send message"}
            </button>
        </form>
    )
}
