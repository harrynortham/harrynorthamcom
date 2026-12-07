import NotFoundContent from "@/components/home/NotFoundContent"

// Shown when a page inside the main site calls notFound(), e.g. a missing blog post.
// The (site) layout already provides the navigation and footer.
export default function SiteNotFound() {
    return <NotFoundContent />
}
