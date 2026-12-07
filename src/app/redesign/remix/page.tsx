import { redirect } from "next/navigation"

// Remix is now the real homepage.
export default function Page() {
    redirect("/")
}
