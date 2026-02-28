import type { JSX } from "react";
import { type Step, type StepStatus } from "../types";

interface StepsPanelProps {
    currentStep: number;
    steps: Step[];
}

export default function StepsPanel({ currentStep, steps }: StepsPanelProps): JSX.Element {
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {steps.map((step, i) => {
                const status: StepStatus =
                    i + 1 < currentStep ? "done" : i + 1 === currentStep ? "active" : "pending";

                return (
                    <div
                        key={step.title}
                        style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "12px",
                            padding: "12px 16px",
                            borderRadius: "8px",
                            background:
                                status === "active"
                                    ? "rgba(99,252,166,0.06)"
                                    : status === "done"
                                        ? "rgba(255,255,255,0.02)"
                                        : "transparent",
                            border:
                                status === "active"
                                    ? "1px solid rgba(99,252,166,0.2)"
                                    : "1px solid transparent",
                            opacity: status === "pending" ? 0.35 : 1,
                            transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
                        }}
                    >
                        {/* ── Indicator ──────────────────────────────── */}
                        <div
                            style={{
                                width: 22,
                                height: 22,
                                borderRadius: "50%",
                                flexShrink: 0,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "11px",
                                fontFamily: "'JetBrains Mono', monospace",
                                fontWeight: 700,
                                marginTop: "1px",
                                background:
                                    status === "done"
                                        ? "#63FCA6"
                                        : status === "active"
                                            ? "transparent"
                                            : "rgba(255,255,255,0.06)",
                                border:
                                    status === "active"
                                        ? "2px solid #63FCA6"
                                        : status === "done"
                                            ? "none"
                                            : "2px solid rgba(255,255,255,0.1)",
                                color:
                                    status === "done" ? "#0A0A0F" : status === "active" ? "#63FCA6" : "#475569",
                                boxShadow: status === "active" ? "0 0 12px rgba(99,252,166,0.4)" : "none",
                                transition: "all 0.4s",
                            }}
                        >
                            {status === "done" ? (
                                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                                    <path
                                        d="M2 5.5l2.5 2.5 4.5-5"
                                        stroke="#0A0A0F"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            ) : status === "active" ? (
                                <span
                                    style={{
                                        width: 7,
                                        height: 7,
                                        borderRadius: "50%",
                                        background: "#63FCA6",
                                        animation: "pulse 1.4s ease-in-out infinite",
                                        display: "block",
                                    }}
                                />
                            ) : (
                                <span>{i}</span>
                            )}
                        </div>

                        {/* ── Label & detail ─────────────────────────── */}
                        <div style={{ flex: 1 }}>
                            <div
                                style={{
                                    fontFamily: "'JetBrains Mono', monospace",
                                    fontSize: "13px",
                                    color:
                                        status === "done"
                                            ? "#94A3B8"
                                            : status === "active"
                                                ? "#F1F5F9"
                                                : "#475569",
                                    fontWeight: 500,
                                    transition: "color 0.4s",
                                }}
                            >
                                {step.title}
                            </div>

                            {status !== "pending" && (
                                <div
                                    style={{
                                        fontFamily: "'JetBrains Mono', monospace",
                                        fontSize: "11px",
                                        color: status === "active" ? "#63FCA6" : "#475569",
                                        marginTop: "2px",
                                        transition: "color 0.4s",
                                    }}
                                >
                                    {step.title}
                                </div>
                            )}
                        </div>

                        {/* ── Duration badge ─────────────────────────── */}
                        {status === "done" && (
                            <span
                                style={{
                                    fontSize: "10px",
                                    fontFamily: "'JetBrains Mono', monospace",
                                    color: "#334155",
                                    background: "rgba(255,255,255,0.04)",
                                    padding: "2px 6px",
                                    borderRadius: "4px",
                                    flexShrink: 0,
                                }}
                            >
                                {(Math.random() * 0.8 + 0.2).toFixed(2)}s
                            </span>
                        )}
                    </div>
                );
            })}
        </div>
    );
}