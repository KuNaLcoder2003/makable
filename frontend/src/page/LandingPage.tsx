import { useState, useEffect, type JSX } from "react";
import { EXAMPLE_PROMPTS } from "../constants";

interface LandingPageProps {
    onGenerate: (prompt: string) => void;
}

export default function LandingPage({ onGenerate }: LandingPageProps): JSX.Element {
    const [prompt, setPrompt] = useState<string>("");
    const [focused, setFocused] = useState<boolean>(false);
    const [mounted, setMounted] = useState<boolean>(false);

    useEffect(() => {
        const timer = setTimeout(() => setMounted(true), 50);
        return () => clearTimeout(timer);
    }, []);

    const handleSubmit = (): void => {
        if (prompt.trim()) onGenerate(prompt);
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#0A0A0F",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "40px 20px",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Grid background */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage:
                        "linear-gradient(rgba(99,252,166,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(99,252,166,0.03) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                    pointerEvents: "none",
                }}
            />

            {/* Radial glow */}
            <div
                style={{
                    position: "absolute",
                    top: "20%",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "600px",
                    height: "300px",
                    background: "radial-gradient(ellipse, rgba(99,252,166,0.07) 0%, transparent 70%)",
                    pointerEvents: "none",
                    filter: "blur(40px)",
                }}
            />

            {/* ── Hero ───────────────────────────────────────────── */}
            <div
                style={{
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? "translateY(0)" : "translateY(-20px)",
                    transition: "all 0.7s cubic-bezier(0.4,0,0.2,1)",
                    marginBottom: "48px",
                    textAlign: "center",
                }}
            >
                {/* Logo lockup */}
                <div
                    style={{ display: "inline-flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}
                >
                    <div
                        style={{
                            width: 36,
                            height: 36,
                            borderRadius: "8px",
                            background: "linear-gradient(135deg, #63FCA6, #22D3EE)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                            <path d="M3 9l4-4 4 4-4 4z" fill="#0A0A0F" />
                            <path d="M11 5l4 4-4 4" stroke="#0A0A0F" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                    </div>
                    <span
                        style={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: "18px",
                            fontWeight: 700,
                            color: "#F1F5F9",
                            letterSpacing: "-0.02em",
                        }}
                    >
                        webcraft
                    </span>
                    <span
                        style={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: "11px",
                            color: "#63FCA6",
                            background: "rgba(99,252,166,0.1)",
                            border: "1px solid rgba(99,252,166,0.2)",
                            padding: "2px 7px",
                            borderRadius: "20px",
                        }}
                    >
                        AI
                    </span>
                </div>

                <h1
                    style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "clamp(28px, 5vw, 52px)",
                        fontWeight: 700,
                        color: "#F1F5F9",
                        margin: 0,
                        letterSpacing: "-0.03em",
                        lineHeight: 1.1,
                    }}
                >
                    Describe your website.
                    <br />
                    <span
                        style={{
                            background: "linear-gradient(90deg, #63FCA6, #22D3EE)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                    >
                        We'll build it.
                    </span>
                </h1>

                <p
                    style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "14px",
                        color: "#475569",
                        marginTop: "16px",
                        lineHeight: 1.6,
                    }}
                >
                    Type a description → watch it generate → get your code instantly
                </p>
            </div>

            {/* ── Prompt card ────────────────────────────────────── */}
            <div
                style={{
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? "translateY(0)" : "translateY(20px)",
                    transition: "all 0.7s cubic-bezier(0.4,0,0.2,1) 0.15s",
                    width: "100%",
                    maxWidth: "680px",
                }}
            >
                <div
                    style={{
                        background: "rgba(255,255,255,0.03)",
                        border: `1px solid ${focused ? "rgba(99,252,166,0.3)" : "rgba(255,255,255,0.08)"}`,
                        borderRadius: "16px",
                        padding: "24px",
                        boxShadow: focused
                            ? "0 0 0 4px rgba(99,252,166,0.06), 0 20px 60px rgba(0,0,0,0.4)"
                            : "0 20px 60px rgba(0,0,0,0.3)",
                        transition: "all 0.3s",
                    }}
                >
                    <textarea
                        value={prompt}
                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setPrompt(e.target.value)}
                        onFocus={() => setFocused(true)}
                        onBlur={() => setFocused(false)}
                        placeholder="e.g. A modern SaaS landing page with pricing tiers, feature highlights, and a dark hero section..."
                        rows={4}
                        style={{
                            width: "100%",
                            background: "transparent",
                            border: "none",
                            outline: "none",
                            resize: "none",
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: "14px",
                            color: "#E2E8F0",
                            lineHeight: 1.7,
                            boxSizing: "border-box",
                        }}
                    />

                    <div
                        style={{
                            marginTop: "16px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                        }}
                    >
                        <span
                            style={{
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: "11px",
                                color: "#334155",
                            }}
                        >
                            {prompt.length} chars
                        </span>

                        <button
                            onClick={handleSubmit}
                            disabled={!prompt.trim()}
                            style={{
                                background: prompt.trim()
                                    ? "linear-gradient(135deg, #63FCA6, #22D3EE)"
                                    : "rgba(255,255,255,0.06)",
                                border: "none",
                                borderRadius: "8px",
                                padding: "10px 24px",
                                cursor: prompt.trim() ? "pointer" : "not-allowed",
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: "13px",
                                fontWeight: 700,
                                color: prompt.trim() ? "#0A0A0F" : "#334155",
                                transition: "all 0.25s",
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                            }}
                            onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => {
                                if (prompt.trim()) e.currentTarget.style.transform = "scale(1.03)";
                            }}
                            onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => {
                                e.currentTarget.style.transform = "scale(1)";
                            }}
                        >
                            Generate website
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <path
                                    d="M2 7h10M8 3l4 4-4 4"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Example prompts */}
                <div style={{ marginTop: "20px" }}>
                    <p
                        style={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: "11px",
                            color: "#334155",
                            marginBottom: "10px",
                            textAlign: "center",
                        }}
                    >
                        try an example
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center" }}>
                        {EXAMPLE_PROMPTS.map((ex) => (
                            <button
                                key={ex}
                                onClick={() => setPrompt(ex)}
                                style={{
                                    background: "rgba(255,255,255,0.03)",
                                    border: "1px solid rgba(255,255,255,0.07)",
                                    borderRadius: "20px",
                                    padding: "6px 14px",
                                    fontFamily: "'JetBrains Mono', monospace",
                                    fontSize: "11px",
                                    color: "#64748B",
                                    cursor: "pointer",
                                    transition: "all 0.2s",
                                }}
                                onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => {
                                    e.currentTarget.style.borderColor = "rgba(99,252,166,0.25)";
                                    e.currentTarget.style.color = "#94A3B8";
                                    e.currentTarget.style.background = "rgba(99,252,166,0.04)";
                                }}
                                onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => {
                                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                                    e.currentTarget.style.color = "#64748B";
                                    e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                                }}
                            >
                                {ex}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}