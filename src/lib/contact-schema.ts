import { z } from "zod"

// Rules for the contact form, shared by the browser (instant feedback) and the server (the real check).
export const contactSchema = z.object({
    name: z.string().trim()
        .min(2, { message: "Name must be at least 2 characters." })
        .max(100, { message: "Name must be 100 characters or fewer." }),
    email: z.string().trim()
        .max(254, { message: "Email address is too long." })
        .pipe(z.email({ message: "Please enter a valid email address." })),
    message: z.string().trim()
        .min(30, { message: "Message must be at least 30 characters." })
        .max(5000, { message: "Message must be 5,000 characters or fewer." }),
})

export type ContactValues = z.infer<typeof contactSchema>
