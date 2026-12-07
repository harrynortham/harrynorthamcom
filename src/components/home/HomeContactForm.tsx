"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { useEffect, useState, type CSSProperties } from "react"
import { submitContactForm } from "@/lib/contact-action"

// Same rules as the server action, so anything that passes here is accepted.
const formSchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters." }),
    email: z.string().email({ message: "Please enter a valid email address." }),
    message: z.string().min(30, { message: "Message must be at least 30 characters." }),
})
type Values = z.infer<typeof formSchema>

// Colours come from the theme's CSS variables (set by SiteShell).
const FG = "var(--rd-fg)"
const ACCENT = "var(--rd-accent)"
const ON_ACCENT = "var(--rd-on-accent)"

export default function HomeContactForm({ prefill, idPrefix = "hc" }: { prefill?: { text: string; key: number }; idPrefix?: string }) {
    const [sending, setSending] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [sent, setSent] = useState(false)
    const { register, handleSubmit, reset, setValue, setFocus, formState: { errors } } = useForm<Values>({
        resolver: zodResolver(formSchema),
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
            const result = await submitContactForm(values)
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
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 18 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <label htmlFor={`${idPrefix}-name`} style={label}>Name</label>
                    <input id={`${idPrefix}-name`} autoComplete="name" aria-invalid={!!errors.name} {...register("name")} style={field} />
                    {errors.name && <span role="alert" style={err}>⚠ {errors.name.message}</span>}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <label htmlFor={`${idPrefix}-email`} style={label}>Email</label>
                    <input id={`${idPrefix}-email`} type="email" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} style={field} />
                    {errors.email && <span role="alert" style={err}>⚠ {errors.email.message}</span>}
                </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <label htmlFor={`${idPrefix}-message`} style={label}>Message</label>
                <textarea id={`${idPrefix}-message`} rows={6} aria-invalid={!!errors.message} {...register("message")} style={{ ...field, resize: "vertical" }} />
                {errors.message && <span role="alert" style={err}>⚠ {errors.message.message}</span>}
            </div>
            {error && <div role="alert" style={{ ...err, border: `2px solid ${FG}`, borderRadius: 12, padding: "12px 16px" }}>⚠ {error}</div>}
            <button type="submit" disabled={sending} className="rd-pop" style={{ alignSelf: "flex-start", minHeight: 56, padding: "0 30px", borderRadius: 999, border: "none", background: ACCENT, color: ON_ACCENT, fontWeight: 700, fontSize: 17, cursor: sending ? "wait" : "pointer", opacity: sending ? 0.7 : 1 }}>
                {sending ? "Sending…" : "Send message"}
            </button>
        </form>
    )
}
