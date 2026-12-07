import type { Metadata } from "next"
import ControlRoom from "./ControlRoom"

export const metadata: Metadata = { title: "Redesign B · Control Room" }

export default function Page() {
    return <ControlRoom />
}
