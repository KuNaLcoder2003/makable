import type { JSX } from "react";

interface TerminalSnippetProps {
    currentStep: number;
    totalSteps: number;
    done: boolean;
}

export default function TerminalSnippet({
    currentStep,
    done,
}: TerminalSnippetProps): JSX.Element {
    const trafficLights: string[] = ["#FF5F57", "#FFBD2E", "#28C840"];

    return (
        <div
            style={{
                margin: "12px",
                background: "rgba(0,0,0,0.4)",
                borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.06)",
                padding: "12px",
                animation: "fadeIn 0.4s ease",
            }}
        >
            {/* Traffic lights */}
            <div style={{ display: "flex", gap: "5px", marginBottom: "8px" }}>
                {trafficLights.map((color) => (
                    <div
                        key={color}
                        style={{ width: 8, height: 8, borderRadius: "50%", background: color }}
                    />
                ))}
            </div>

            <div
                style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "11px",
                    color: "#475569",
                    lineHeight: 1.8,
                }}
            >
                <span style={{ color: "#63FCA6" }}>$ </span>
                <span style={{ color: "#94A3B8" }}>npx create-webcraft .</span>

                {currentStep > 3 && (
                    <>
                        <br />
                        <span style={{ color: "#63FCA6" }}>✓ </span>
                        <span style={{ color: "#64748B" }}>dependencies installed</span>
                    </>
                )}

                {currentStep > 5 && (
                    <>
                        <br />
                        <span style={{ color: "#63FCA6" }}>✓ </span>
                        <span style={{ color: "#64748B" }}>components generated</span>
                    </>
                )}

                {done ? (
                    <>
                        <br />
                        <span style={{ color: "#63FCA6" }}>✓ </span>
                        <span style={{ color: "#63FCA6" }}>ready in 6.8s</span>
                    </>
                ) : (
                    <span style={{ animation: "blink 1s step-end infinite" }}>█</span>
                )}
            </div>
        </div>
    );
}