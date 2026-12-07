import type { Metadata } from "next"
import AskHarry from "./AskHarry"

export const metadata: Metadata = { title: "Redesign A · Ask Harry" }

export default function Page() {
    return <AskHarry />
}
