import Remix from "@/components/home/Remix"
import JsonLd from "@/components/JsonLd"
import { HOME_DESCRIPTION, HOME_TITLE, pageMetadata, profilePageSchema } from "@/lib/seo"

export const metadata = pageMetadata({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: "/", absoluteTitle: true })

export default function Home() {
  return (
    <>
      <JsonLd data={profilePageSchema} />
      <Remix />
    </>
  )
}
