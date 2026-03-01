import { useState, useEffect, useRef, type JSX } from "react";
import StepsPanel from "../components/StepsPannel";
import TerminalSnippet from "../components/TerminalSnippet";
import TreeNode from "../components/TreeNode";
import CodeViewer from "../components/CodeViewr";
import { fileItemsToWebContainerFS, flattenTree, parseXMLToSteps, stepsToFileTree } from "../util";
import axios from "axios";
import { type FileItem, type SelectedFile, type Step, type WebContainerFileSystem } from "../types";
import useWebContiner from "../hooks/useWebContainer";
import PreviewFrame from "../components/PreviewFrame";
const BACKEND_URL = `${import.meta.env.VITE_BACKEND_URL}`
type Prompt = {
    role: 'user' | 'assistant',
    content: string
}
interface BuilderPageProps {
    prompt: string;
    onBack: () => void;
}

export default function BuilderPage({ prompt, onBack }: BuilderPageProps): JSX.Element {
    const [currentStep, setCurrentStep] = useState<number>(1);
    const [steps, setSteps] = useState<Step[]>([])
    const [loading, setLoading] = useState<boolean>(false);
    const [revealedFiles, setRevealedFiles] = useState<Set<string>>(new Set());
    const [done, setDone] = useState<boolean>(false);
    const [collapseKey, setCollapseKey] = useState<number>(0);
    const [openTabs, setOpenTabs] = useState<SelectedFile[]>([]);
    const [contentLoading, setContentLoading] = useState<boolean>(false)
    const [files, setFiles] = useState<FileItem[]>([])
    const [activeFile, setActiveFile] = useState<SelectedFile | null>(null);
    const allFiles = useRef<string[]>([]);
    const webcontainer = useWebContiner();
    const [isPreview, setIsPreview] = useState<boolean>(false)
    const [followUp, setFollowup] = useState<string>("");
    const [focused, setFocused] = useState<boolean>(false)
    const [llmmessages, setLLMmessages] = useState<Prompt[]>([])
    useEffect(() => {
        allFiles.current = files.flatMap(flattenTree);  // files is FileItem[], flattenTree takes FileItem
        const originalFiles = files;
        const structuredOutput: WebContainerFileSystem = fileItemsToWebContainerFS(originalFiles);
        console.log(structuredOutput)
        webcontainer?.mount(structuredOutput)
    }, [files]);

    async function handleSubmit() {
        const newMessage: Prompt = {
            role: "user",
            content: followUp
        }
        const stepsResponse = await axios.post(`${BACKEND_URL}/chat`, {
            messages: [
                ...llmmessages, newMessage
            ]
        })
        setLLMmessages((prev) => [...prev, newMessage]);
        setLLMmessages(x => [...x, {
            role: "assistant",
            content: stepsResponse.data.response
        }]);
        setSteps((prev) => [...prev, ...parseXMLToSteps(stepsResponse.data.response)])
    }

    async function init() {
        setLoading(true)
        const resposne = await axios.post(`${BACKEND_URL}/template`, {
            prompt: prompt.trim()
        })
        const { prompts, uiPrompt } = resposne.data;
        // console.log((parseXMLToSteps(uiPrompt[0])))
        setSteps((parseXMLToSteps(uiPrompt[0])))

        setContentLoading(true)

        const stepsResponse = await axios.post(`${BACKEND_URL}/chat`, {
            messages: [...prompts.map((item: string) => {
                return {
                    role: "user",
                    content: item
                }
            }), { role: "user", content: prompt }] as Prompt[]
        })
        setLLMmessages([...prompts.map((item: string) => {
            return {
                role: "user",
                content: item
            }
        }), { role: "user", content: prompt }])
        setLLMmessages((prev) => [...prev, { role: "assistant", content: stepsResponse.data.response }])
        setSteps((prev) => [...prev, ...parseXMLToSteps(stepsResponse.data.response)])
        setLoading(false)
        setContentLoading(false)
    }
    useEffect(() => {
        init()
    }, [])

    useEffect(() => {
        if (steps.length == 0) {
            return
        }
        let step = 1;
        setRevealedFiles(new Set(["Project files"]));

        const tree = stepsToFileTree(steps);
        setFiles(tree);
        const interval = setInterval(() => {
            step++;
            setCurrentStep(step);

            if (step > steps.length) {
                clearInterval(interval);
                setDone(true);
                setRevealedFiles(new Set(allFiles.current));
                return;
            }

            const batch = Math.floor((step / steps.length) * allFiles.current.length);
            setRevealedFiles(new Set(allFiles.current.slice(0, batch)));
        }, 900);

        return () => clearInterval(interval);
    }, [steps]);

    // ── File tab management ────────────────────────────────────────────────────
    const handleFileSelect = (file: SelectedFile): void => {
        // Add to open tabs if not already open
        setOpenTabs((prev) => {
            const exists = prev.some((t) => t.path === file.path);
            return exists ? prev : [...prev, file];
        });
        setActiveFile(file);
    };

    const handleTabClose = (path: string): void => {
        setOpenTabs((prev) => {
            const next = prev.filter((t) => t.path !== path);
            if (activeFile?.path === path) {
                setActiveFile(next.length > 0 ? next[next.length - 1] : null);
            }
            return next;
        });
    };

    const handleTabSelect = (file: SelectedFile): void => {
        setActiveFile(file);
    };
    useEffect(() => {

    }, [])
    return (
        <>
            {
                loading && steps.length == 0 ? <div>Loading</div> : <div
                    style={{
                        height: "100vh",
                        background: "#0A0A0F",
                        display: "flex",
                        flexDirection: "column",
                        overflow: "hidden",
                    }}
                >
                    {/* ── Top Bar ──────────────────────────────────────────────────────────── */}
                    <div
                        style={{
                            height: "48px",
                            borderBottom: "1px solid rgba(255,255,255,0.06)",
                            display: "flex",
                            alignItems: "center",
                            padding: "0 20px",
                            gap: "14px",
                            background: "rgba(255,255,255,0.01)",
                            flexShrink: 0,
                        }}
                    >
                        {/* Back */}
                        <button
                            onClick={onBack}
                            style={{
                                background: "transparent",
                                border: "1px solid rgba(255,255,255,0.08)",
                                borderRadius: "6px",
                                padding: "4px 12px",
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                cursor: "pointer",
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: "12px",
                                color: "#64748B",
                                transition: "all 0.2s",
                            }}
                            onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => {
                                e.currentTarget.style.color = "#94A3B8";
                                e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
                            }}
                            onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => {
                                e.currentTarget.style.color = "#64748B";
                                e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                            }}
                        >
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                <path d="M8 2L4 6l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                            </svg>
                            Back
                        </button>

                        {/* Logo */}
                        <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                            <div
                                style={{
                                    width: 22,
                                    height: 22,
                                    borderRadius: "5px",
                                    background: "linear-gradient(135deg, #63FCA6, #22D3EE)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    flexShrink: 0,
                                }}
                            >
                                <svg width="11" height="11" viewBox="0 0 18 18" fill="none">
                                    <path d="M3 9l4-4 4 4-4 4z" fill="#0A0A0F" />
                                    <path d="M11 5l4 4-4 4" stroke="#0A0A0F" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                            </div>
                            <span
                                style={{
                                    fontFamily: "'JetBrains Mono', monospace",
                                    fontSize: "13px",
                                    fontWeight: 700,
                                    color: "#E2E8F0",
                                    letterSpacing: "-0.01em",
                                }}
                            >
                                webcraft
                            </span>
                        </div>

                        <div
                            style={{
                                width: "1px",
                                height: "16px",
                                background: "rgba(255,255,255,0.08)",
                            }}
                        />

                        {/* Prompt snippet */}
                        <span
                            style={{
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: "11px",
                                color: "#475569",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                                flex: 1,
                                minWidth: 0,
                            }}
                        >
                            {prompt.length > 90 ? `${prompt.slice(0, 90)}…` : prompt}
                        </span>

                        {/* Status badge */}
                        <span
                            style={{
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: "11px",
                                color: done ? "#63FCA6" : "#F59E0B",
                                background: done ? "rgba(99,252,166,0.08)" : "rgba(245,158,11,0.08)",
                                border: `1px solid ${done ? "rgba(99,252,166,0.2)" : "rgba(245,158,11,0.2)"}`,
                                borderRadius: "20px",
                                padding: "2px 10px",
                                flexShrink: 0,
                                transition: "all 0.5s",
                            }}
                        >
                            {done ? "✓ complete" : `building ${currentStep - 1}/${steps.length}`}
                        </span>
                        <span
                            onClick={() => {
                                setIsPreview(!isPreview)
                            }}
                            className="cursor-pointer"
                            style={{
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: "11px",
                                color: done ? "#63FCA6" : "#F59E0B",
                                background: done ? "rgba(99,252,166,0.08)" : "rgba(245,158,11,0.08)",
                                border: `1px solid ${done ? "rgba(99,252,166,0.2)" : "rgba(245,158,11,0.2)"}`,
                                borderRadius: "20px",
                                padding: "2px 10px",
                                flexShrink: 0,
                                transition: "all 0.5s",
                            }}
                        >
                            Preview
                        </span>

                        {/* Download */}
                        {done && (
                            <button
                                style={{
                                    background: "linear-gradient(135deg, #63FCA6, #22D3EE)",
                                    border: "none",
                                    borderRadius: "6px",
                                    padding: "5px 14px",
                                    fontFamily: "'JetBrains Mono', monospace",
                                    fontSize: "12px",
                                    fontWeight: 700,
                                    color: "#0A0A0F",
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "6px",
                                    flexShrink: 0,
                                    animation: "fadeIn 0.5s ease",
                                }}
                            >
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                    <path d="M6 2v6M3 6l3 3 3-3" stroke="#0A0A0F" strokeWidth="1.8" strokeLinecap="round" />
                                    <path d="M2 10h8" stroke="#0A0A0F" strokeWidth="1.8" strokeLinecap="round" />
                                </svg>
                                Download
                            </button>
                        )}
                    </div>

                    {/* ── 3-Panel Body ─────────────────────────────────────────────────────── */}
                    <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>

                        {/* Panel 1 ── Steps (left) ──────────────────────────────────────────── */}
                        <div
                            style={{
                                width: "300px",
                                flexShrink: 0,
                                borderRight: "1px solid rgba(255,255,255,0.06)",
                                display: "flex",
                                flexDirection: "column",
                                overflow: "hidden",
                            }}
                        >
                            {/* Header */}
                            <div
                                style={{
                                    padding: "12px 16px",
                                    borderBottom: "1px solid rgba(255,255,255,0.04)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    flexShrink: 0,
                                }}
                            >
                                <span
                                    style={{
                                        fontFamily: "'JetBrains Mono', monospace",
                                        fontSize: "10px",
                                        fontWeight: 600,
                                        color: "#334155",
                                        textTransform: "uppercase",
                                        letterSpacing: "0.1em",
                                    }}
                                >
                                    Build steps
                                </span>
                            </div>

                            {/* Progress bar */}
                            <div style={{ height: "2px", background: "rgba(255,255,255,0.04)", flexShrink: 0 }}>
                                <div
                                    style={{
                                        height: "100%",
                                        width: `${((currentStep - 1) / steps.length) * 100}%`,
                                        background: "linear-gradient(90deg, #63FCA6, #22D3EE)",
                                        transition: "width 0.5s cubic-bezier(0.4,0,0.2,1)",
                                        boxShadow: "0 0 6px rgba(99,252,166,0.4)",
                                    }}
                                />
                            </div>

                            {/* Steps list */}
                            <div style={{ flex: 1, overflowY: "auto", padding: "8px" }}>
                                <StepsPanel currentStep={currentStep} steps={steps} />
                            </div>

                            {/* ── Follow-up input ───────────────────────────────────────────── */}
                            <div
                                style={{
                                    flexShrink: 0,
                                    borderTop: "1px solid rgba(255,255,255,0.06)",
                                    padding: "12px",
                                    background: "#0A0A0F",
                                }}
                            >
                                <div
                                    style={{
                                        border: `1px solid ${focused ? "rgba(99,252,166,0.35)" : "rgba(255,255,255,0.07)"}`,
                                        borderRadius: "10px",
                                        overflow: "hidden",
                                        background: "rgba(255,255,255,0.02)",
                                        boxShadow: focused
                                            ? "0 0 0 3px rgba(99,252,166,0.07)"
                                            : "none",
                                        transition: "border-color 0.2s, box-shadow 0.2s",
                                    }}
                                >
                                    <textarea
                                        value={followUp}
                                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFollowup(e.target.value)}
                                        onFocus={() => setFocused(true)}
                                        onBlur={() => setFocused(false)}
                                        placeholder="Ask a follow-up or request changes…"
                                        rows={3}
                                        style={{
                                            width: "100%",
                                            background: "transparent",
                                            border: "none",
                                            outline: "none",
                                            resize: "none",
                                            fontFamily: "'JetBrains Mono', monospace",
                                            fontSize: "12px",
                                            color: "#CBD5E1",
                                            lineHeight: 1.6,
                                            padding: "10px 12px 6px",
                                            boxSizing: "border-box",
                                        }}
                                    />

                                    {/* Footer row */}
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            padding: "6px 10px 8px",
                                            borderTop: "1px solid rgba(255,255,255,0.04)",
                                        }}
                                    >
                                        <span
                                            style={{
                                                fontFamily: "'JetBrains Mono', monospace",
                                                fontSize: "10px",
                                                color: "#1E293B",
                                            }}
                                        >
                                            {followUp.length} chars
                                        </span>

                                        <button
                                            onClick={handleSubmit}
                                            disabled={!followUp.trim()}
                                            style={{
                                                background: followUp.trim()
                                                    ? "linear-gradient(135deg, #63FCA6, #22D3EE)"
                                                    : "rgba(255,255,255,0.05)",
                                                border: "none",
                                                borderRadius: "6px",
                                                padding: "5px 12px",
                                                cursor: followUp.trim() ? "pointer" : "not-allowed",
                                                fontFamily: "'JetBrains Mono', monospace",
                                                fontSize: "11px",
                                                fontWeight: 700,
                                                color: followUp.trim() ? "#0A0A0F" : "#334155",
                                                transition: "all 0.2s",
                                                display: "flex",
                                                alignItems: "center",
                                                gap: "5px",
                                            }}
                                            onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => {
                                                if (followUp.trim()) e.currentTarget.style.transform = "scale(1.04)";
                                            }}
                                            onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => {
                                                e.currentTarget.style.transform = "scale(1)";
                                            }}
                                        >
                                            Send
                                            <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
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
                            </div>
                            {/* ─────────────────────────────────────────────────────────────── */}

                            {currentStep > 2 && (
                                <TerminalSnippet
                                    currentStep={currentStep}
                                    totalSteps={steps.length}
                                    done={done}
                                />
                            )}
                        </div>

                        {/* Panel 2 ── File Explorer (middle) */}
                        <div
                            style={{
                                width: "220px",
                                flexShrink: 0,
                                borderRight: "1px solid rgba(255,255,255,0.06)",
                                display: "flex",
                                flexDirection: "column",
                                overflow: "hidden",
                                background: "#0C0C12",
                            }}
                        >
                            {/* Explorer header */}
                            <div
                                style={{
                                    height: "38px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    padding: "0 12px",
                                    borderBottom: "1px solid rgba(255,255,255,0.04)",
                                    flexShrink: 0,
                                }}
                            >
                                <span
                                    style={{
                                        fontFamily: "'JetBrains Mono', monospace",
                                        fontSize: "10px",
                                        fontWeight: 600,
                                        color: "#334155",
                                        textTransform: "uppercase",
                                        letterSpacing: "0.1em",
                                    }}
                                >
                                    Explorer
                                </span>
                                <button
                                    title="Collapse all"
                                    onClick={() => setCollapseKey((k) => k + 1)}
                                    style={{
                                        background: "transparent",
                                        border: "none",
                                        cursor: "pointer",
                                        padding: "3px",
                                        borderRadius: "3px",
                                        display: "flex",
                                        alignItems: "center",
                                        color: "#334155",
                                        transition: "all 0.15s",
                                    }}
                                    onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => {
                                        e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                                        e.currentTarget.style.color = "#94A3B8";
                                    }}
                                    onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => {
                                        e.currentTarget.style.background = "transparent";
                                        e.currentTarget.style.color = "#334155";
                                    }}
                                >
                                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                                        <path d="M2 4h9M2 7h6M2 10h3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                                    </svg>
                                </button>
                            </div>

                            {/* File count */}
                            <div
                                style={{
                                    padding: "4px 12px",
                                    borderBottom: "1px solid rgba(255,255,255,0.03)",
                                    flexShrink: 0,
                                }}
                            >
                                <span
                                    style={{
                                        fontFamily: "'JetBrains Mono', monospace",
                                        fontSize: "10px",
                                        color: "#1E293B",
                                    }}
                                >
                                    {revealedFiles.size}/{allFiles.current.length} files
                                </span>
                            </div>

                            {/* Tree */}
                            {
                                contentLoading ? <div className="text-white w-full h-full flex items-center justify-center">Loading</div> : <div style={{ flex: 1, overflowY: "auto", padding: "4px 0" }}>
                                    {files.map((rootNode) => (
                                        <TreeNode
                                            key={rootNode.path}
                                            node={rootNode}
                                            depth={0}
                                            revealedFiles={revealedFiles}
                                            onFileSelect={handleFileSelect}
                                            collapseKey={collapseKey}
                                        />
                                    ))}
                                </div>
                            }
                        </div>

                        {/* Panel 3 ── Monaco Editor (right)*/}
                        {
                            isPreview ? <PreviewFrame webcontainer={webcontainer!} /> : contentLoading ? <p className="text-white w-full h-full flex items-center justify-center">Content is being loaded</p> : <CodeViewer
                                activeFile={activeFile}
                                openTabs={openTabs}
                                onTabSelect={handleTabSelect}
                                onTabClose={handleTabClose}
                            />
                        }
                    </div>
                </div>
            }
        </>
    );
}