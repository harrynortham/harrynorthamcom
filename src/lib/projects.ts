// Projects shown on /projects. Add one object per project; the newest first.
//
// {
//     name: "Project name",
//     description: "One or two lines on what it does and who it's for.",
//     tag: "Web app",                 // short label, e.g. Web app, CMS tool, Experiment
//     status: "Live",                 // "Live" | "Building" | "Idea"
//     url: "https://example.com",     // optional link
//     stack: ["Next.js", "Claude"],   // optional
// },

export type Project = {
    name: string
    description: string
    tag: string
    status: "Live" | "Building" | "Idea"
    url?: string
    stack?: string[]
}

export const projects: Project[] = []
