export const FILE_CONTENTS: Record<string, string> = {
    "App.tsx": `import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Footer from "./components/Footer";

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  return (
    <div className={\`app theme-\${theme}\`}>
      <Navbar onThemeToggle={() => setTheme(t => t === "dark" ? "light" : "dark")} />
      <main>
        <Hero />
        <Features />
      </main>
      <Footer />
    </div>
  );
}`,

    "main.tsx": `import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/globals.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`,

    "Navbar.tsx": `import { useState } from "react";

interface NavbarProps {
  onThemeToggle: () => void;
}

const links = ["Features", "Pricing", "Docs", "Blog"];

export default function Navbar({ onThemeToggle }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar__logo">
        <span className="logo-mark">⬡</span>
        <span className="logo-text">Acme</span>
      </div>
      <ul className="navbar__links">
        {links.map(link => (
          <li key={link}><a href={\`#\${link.toLowerCase()}\`}>{link}</a></li>
        ))}
      </ul>
      <div className="navbar__actions">
        <button onClick={onThemeToggle} className="btn btn--ghost">Toggle theme</button>
        <button className="btn btn--primary">Get started</button>
      </div>
    </nav>
  );
}`,

    "Hero.tsx": `export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__badge">Now in public beta</div>
      <h1 className="hero__headline">
        Build products your<br />
        <span className="gradient-text">users will love</span>
      </h1>
      <p className="hero__sub">
        The all-in-one platform that turns your ideas into production-ready
        software, faster than ever before.
      </p>
      <div className="hero__cta">
        <button className="btn btn--primary btn--lg">Start for free</button>
        <button className="btn btn--ghost btn--lg">Watch demo →</button>
      </div>
    </section>
  );
}`,

    "Features.tsx": `const features = [
  { icon: "⚡", title: "Blazing fast", desc: "Optimised for performance from day one." },
  { icon: "🔒", title: "Secure by default", desc: "Enterprise-grade security out of the box." },
  { icon: "🧩", title: "Composable", desc: "Mix and match components to fit your needs." },
  { icon: "📦", title: "Zero config", desc: "Sensible defaults that just work." },
];

export default function Features() {
  return (
    <section className="features" id="features">
      <h2>Everything you need</h2>
      <div className="features__grid">
        {features.map(f => (
          <div key={f.title} className="feature-card">
            <span className="feature-card__icon">{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}`,

    "Footer.tsx": `export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__copy">© 2025 Acme Inc. All rights reserved.</p>
      <nav className="footer__links">
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
        <a href="#">Contact</a>
      </nav>
    </footer>
  );
}`,

    "index.tsx": `import Hero from "../components/Hero";
import Features from "../components/Features";

export default function IndexPage() {
  return (
    <>
      <Hero />
      <Features />
    </>
  );
}`,

    "about.tsx": `export default function AboutPage() {
  return (
    <main className="page page--about">
      <h1>About us</h1>
      <p>We're a small team building tools that help developers ship faster.</p>
    </main>
  );
}`,

    "contact.tsx": `import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="page page--contact">
      <h1>Get in touch</h1>
      {sent ? (
        <p className="success">Thanks! We'll be in touch shortly.</p>
      ) : (
        <form onSubmit={e => { e.preventDefault(); setSent(true); }}>
          <input type="email" placeholder="your@email.com" required />
          <textarea placeholder="Your message…" rows={5} />
          <button type="submit" className="btn btn--primary">Send</button>
        </form>
      )}
    </main>
  );
}`,

    "globals.css": `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

:root {
  --color-bg:        #0a0a0f;
  --color-surface:   #13131a;
  --color-border:    rgba(255,255,255,0.08);
  --color-text:      #e2e8f0;
  --color-muted:     #64748b;
  --color-accent:    #63fca6;
  --color-accent-2:  #22d3ee;
  --radius:          8px;
  --font:            'Inter', sans-serif;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: var(--font);
  background: var(--color-bg);
  color: var(--color-text);
  line-height: 1.6;
}

.gradient-text {
  background: linear-gradient(90deg, var(--color-accent), var(--color-accent-2));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}`,

    "theme.ts": `export const theme = {
  colors: {
    bg:       "#0a0a0f",
    surface:  "#13131a",
    border:   "rgba(255,255,255,0.08)",
    text:     "#e2e8f0",
    muted:    "#64748b",
    accent:   "#63fca6",
    accent2:  "#22d3ee",
  },
  radii: {
    sm: "4px",
    md: "8px",
    lg: "16px",
    full: "9999px",
  },
  fonts: {
    sans: "'Inter', sans-serif",
    mono: "'JetBrains Mono', monospace",
  },
} as const;

export type Theme = typeof theme;`,

    "useTheme.ts": `import { useState, useEffect } from "react";

type ThemeMode = "light" | "dark";

export function useTheme(defaultMode: ThemeMode = "dark") {
  const [mode, setMode] = useState<ThemeMode>(() => {
    return (localStorage.getItem("theme") as ThemeMode) ?? defaultMode;
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", mode);
    localStorage.setItem("theme", mode);
  }, [mode]);

  const toggle = () => setMode(m => m === "dark" ? "light" : "dark");

  return { mode, toggle };
}`,

    "useScroll.ts": `import { useState, useEffect } from "react";

export function useScroll(threshold = 80) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handler = () => {
      setScrollY(window.scrollY);
      setScrolled(window.scrollY > threshold);
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [threshold]);

  return { scrolled, scrollY };
}`,

    "index.html": `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/x-icon" href="/favicon.ico" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Acme — Build products your users will love." />
    <title>Acme</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`,

    "vite.config.ts": `import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    target: "esnext",
    sourcemap: true,
  },
  server: {
    port: 3000,
    open: true,
  },
});`,

    "tailwind.config.js": `/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        accent: "#63fca6",
        accent2: "#22d3ee",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};`,

    "package.json": `{
  "name": "my-website",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev":     "vite",
    "build":   "tsc && vite build",
    "preview": "vite preview",
    "lint":    "eslint src --ext ts,tsx"
  },
  "dependencies": {
    "react":     "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@types/react":           "^18.3.1",
    "@types/react-dom":       "^18.3.1",
    "@vitejs/plugin-react":   "^4.3.0",
    "autoprefixer":           "^10.4.19",
    "postcss":                "^8.4.38",
    "tailwindcss":            "^3.4.3",
    "typescript":             "^5.4.5",
    "vite":                   "^5.2.11"
  }
}`,

    "tsconfig.json": `{
  "compilerOptions": {
    "target":           "ES2020",
    "useDefineForClassFields": true,
    "lib":              ["ES2020", "DOM", "DOM.Iterable"],
    "module":           "ESNext",
    "skipLibCheck":     true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules":  true,
    "noEmit":           true,
    "jsx":              "react-jsx",
    "strict":           true,
    "noUnusedLocals":   true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl":          ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}`,

    "README.md": `# my-website

Generated by **Webcraft AI** 🚀

## Getting started

\`\`\`bash
npm install
npm run dev
\`\`\`

## Stack

- **React 18** + **TypeScript**
- **Vite** for blazing-fast builds
- **Tailwind CSS** for styling

## Project structure

\`\`\`
src/
├── components/   Reusable UI components
├── pages/        Route-level page components
├── styles/       Global CSS + theme tokens
├── hooks/        Custom React hooks
├── App.tsx       Root component
└── main.tsx      Entry point
\`\`\`

## Scripts

| Command         | Description              |
|-----------------|--------------------------|
| \`npm run dev\`   | Start dev server          |
| \`npm run build\` | Production build          |
| \`npm run lint\`  | Lint source files         |
`,

    "favicon.ico": `<!-- Binary file: favicon.ico -->`,
    "og-image.png": `<!-- Binary file: og-image.png -->`,
};