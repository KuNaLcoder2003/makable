

// export const STEPS_TEMPLATE: Step[] = [
//     { id: 1, label: "Analysing prompt", detail: "Parsing intent and requirements" },
//     { id: 2, label: "Designing architecture", detail: "Planning component structure" },
//     { id: 3, label: "Scaffolding project", detail: "Creating base file structure" },
//     { id: 4, label: "Generating components", detail: "Building React components" },
//     { id: 5, label: "Styling & theming", detail: "Applying CSS and design tokens" },
//     { id: 6, label: "Writing logic", detail: "Implementing interactivity" },
//     { id: 7, label: "Optimising bundle", detail: "Tree-shaking and code splitting" },
//     { id: 8, label: "Ready to preview", detail: "Your website is ready!" },
// ];

// export const FILE_TREE_TEMPLATE: FileNode = [
//     name: "my-website",
//     type: "folder",
//     children: [
//         {
//             name: "src",
//             type: "folder",
//             children: [
//                 {
//                     name: "components",
//                     type: "folder",
//                     children: [
//                         { name: "Navbar.tsx", type: "file", ext: "tsx" },
//                         { name: "Hero.tsx", type: "file", ext: "tsx" },
//                         { name: "Features.tsx", type: "file", ext: "tsx" },
//                         { name: "Footer.tsx", type: "file", ext: "tsx" },
//                     ],
//                 },
//                 {
//                     name: "pages",
//                     type: "folder",
//                     children: [
//                         { name: "index.tsx", type: "file", ext: "tsx" },
//                         { name: "about.tsx", type: "file", ext: "tsx" },
//                         { name: "contact.tsx", type: "file", ext: "tsx" },
//                     ],
//                 },
//                 {
//                     name: "styles",
//                     type: "folder",
//                     children: [
//                         { name: "globals.css", type: "file", ext: "css" },
//                         { name: "theme.ts", type: "file", ext: "ts" },
//                     ],
//                 },
//                 {
//                     name: "hooks",
//                     type: "folder",
//                     children: [
//                         { name: "useTheme.ts", type: "file", ext: "ts" },
//                         { name: "useScroll.ts", type: "file", ext: "ts" },
//                     ],
//                 },
//                 { name: "App.tsx", type: "file", ext: "tsx" },
//                 { name: "main.tsx", type: "file", ext: "tsx" },
//             ],
//         },
//         {
//             name: "public",
//             type: "folder",
//             children: [
//                 { name: "favicon.ico", type: "file", ext: "ico" },
//                 { name: "og-image.png", type: "file", ext: "png" },
//             ],
//         },
//         { name: "index.html", type: "file", ext: "html" },
//         { name: "vite.config.ts", type: "file", ext: "ts" },
//         { name: "tailwind.config.js", type: "file", ext: "js" },
//         { name: "package.json", type: "file", ext: "json" },
//         { name: "tsconfig.json", type: "file", ext: "json" },
//         { name: "README.md", type: "file", ext: "md" },
//     ],
// ]

export const EXT_COLORS: Record<string, string> = {
    tsx: "#61DAFB",
    ts: "#3178C6",
    css: "#F472B6",
    html: "#F97316",
    js: "#F7DF1E",
    json: "#A3E635",
    md: "#94A3B8",
    ico: "#8B5CF6",
    png: "#EC4899",
    default: "#64748B",
};

export const EXAMPLE_PROMPTS: string[] = [
    "A SaaS landing page for a project management tool",
    "Personal portfolio for a UI/UX designer",
    "E-commerce store for handmade jewelry",
    "Blog platform with dark mode",
];