import { type JSX } from "react";
import Editor from "@monaco-editor/react";
import { type SelectedFile } from "../types"

// ─── Helpers ──────────────────────────────────────────────────────────────────

const LANGUAGE_MAP: Record<string, string> = {
    tsx: "typescript",
    ts: "typescript",
    js: "javascript",
    jsx: "javascript",
    css: "css",
    html: "html",
    json: "json",
    md: "markdown",
    ico: "plaintext",
    png: "plaintext",
};

function getLanguage(ext: string | undefined): string {
    return LANGUAGE_MAP[ext ?? ""] ?? "plaintext";
}

// ─── Open Tab bar ─────────────────────────────────────────────────────────────

interface TabBarProps {
    openTabs: SelectedFile[];
    activeFile: SelectedFile | null;
    onSelect: (file: SelectedFile) => void;
    onClose: (path: string) => void;
}

const EXT_COLORS: Record<string, string> = {
    tsx: "#61DAFB",
    ts: "#3178C6",
    css: "#F472B6",
    html: "#F97316",
    js: "#F7DF1E",
    json: "#A3E635",
    md: "#94A3B8",
    ico: "#8B5CF6",
    png: "#EC4899",
};

function TabBar({ openTabs, activeFile, onSelect, onClose }: TabBarProps) {
    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                overflowX: "auto",
                background: "#0D0D14",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                height: "38px",
                flexShrink: 0,
            }}
        >
            {openTabs.map((tab) => {
                const isActive = activeFile?.path === tab.path;
                const color = EXT_COLORS[tab.ext] ?? "#64748B";
                return (
                    <div
                        key={tab.path}
                        onClick={() => onSelect(tab)}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                            padding: "0 14px 0 12px",
                            height: "100%",
                            cursor: "pointer",
                            borderRight: "1px solid rgba(255,255,255,0.05)",
                            background: isActive ? "#0A0A0F" : "transparent",
                            borderBottom: isActive ? `2px solid ${color}` : "2px solid transparent",
                            flexShrink: 0,
                            transition: "background 0.15s",
                            position: "relative",
                        }}
                        onMouseEnter={(e) => {
                            if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                        }}
                        onMouseLeave={(e) => {
                            if (!isActive) e.currentTarget.style.background = "transparent";
                        }}
                    >
                        {/* Dot indicator */}
                        <span
                            style={{
                                width: 6,
                                height: 6,
                                borderRadius: "50%",
                                background: color,
                                flexShrink: 0,
                                opacity: isActive ? 1 : 0.5,
                            }}
                        />
                        <span
                            style={{
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: "12px",
                                color: isActive ? "#E2E8F0" : "#64748B",
                                whiteSpace: "nowrap",
                                userSelect: "none",
                                transition: "color 0.15s",
                            }}
                        >
                            {tab.name}
                        </span>
                        {/* Close button */}
                        <span
                            role="button"
                            onClick={(e) => { e.stopPropagation(); onClose(tab.path); }}
                            style={{
                                marginLeft: "4px",
                                width: 14,
                                height: 14,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                borderRadius: "3px",
                                color: "#475569",
                                fontSize: "12px",
                                lineHeight: 1,
                                cursor: "pointer",
                                transition: "all 0.15s",
                            }}
                            onMouseEnter={(e) => {
                                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.1)";
                                (e.currentTarget as HTMLElement).style.color = "#E2E8F0";
                            }}
                            onMouseLeave={(e) => {
                                (e.currentTarget as HTMLElement).style.background = "transparent";
                                (e.currentTarget as HTMLElement).style.color = "#475569";
                            }}
                        >
                            ×
                        </span>
                    </div>
                );
            })}
        </div>
    );
}

// ─── Empty state ──────────────────────────────────────────────────────────────

function EmptyState() {
    return (
        <div
            style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "16px",
                background: "#0A0A0F",
            }}
        >
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                <rect x="8" y="4" width="32" height="40" rx="3" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.07)" strokeWidth="1.5" />
                <path d="M32 4v10h8" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1.5" />
                <line x1="16" y1="22" x2="32" y2="22" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="16" y1="28" x2="36" y2="28" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="16" y1="34" x2="28" y2="34" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <div style={{ textAlign: "center" }}>
                <p
                    style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "13px",
                        color: "#334155",
                        margin: 0,
                    }}
                >
                    No file open
                </p>
                <p
                    style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "11px",
                        color: "#1E293B",
                        marginTop: "6px",
                    }}
                >
                    Click a file in the explorer to view its contents
                </p>
            </div>
        </div>
    );
}

// ─── Breadcrumb ───────────────────────────────────────────────────────────────

function Breadcrumb({ path }: { path: string }) {
    const parts = path.split("/");
    return (
        <div
            style={{
                height: "30px",
                display: "flex",
                alignItems: "center",
                padding: "0 16px",
                gap: "4px",
                borderBottom: "1px solid rgba(255,255,255,0.04)",
                background: "#0C0C12",
                flexShrink: 0,
            }}
        >
            {parts.map((part, i) => (
                <span key={i} style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    {i > 0 && (
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                            <path d="M3 2l4 3-4 3" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                    )}
                    <span
                        style={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: "11px",
                            color: i === parts.length - 1 ? "#64748B" : "#1E293B",
                        }}
                    >
                        {part}
                    </span>
                </span>
            ))}
        </div>
    );
}

// ─── CodeViewer ───────────────────────────────────────────────────────────────

interface CodeViewerProps {
    activeFile: SelectedFile | null;
    openTabs: SelectedFile[];
    onTabSelect: (file: SelectedFile) => void;
    onTabClose: (path: string) => void;
}

export default function CodeViewer({
    activeFile,
    openTabs,
    onTabSelect,
    onTabClose,
}: CodeViewerProps): JSX.Element {
    const isBinary =
        activeFile?.ext === "ico" || activeFile?.ext === "png";

    return (
        <div
            style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                background: "#0A0A0F",
            }}
        >
            {/* Tab bar */}
            {openTabs.length > 0 && (
                <TabBar
                    openTabs={openTabs}
                    activeFile={activeFile}
                    onSelect={onTabSelect}
                    onClose={onTabClose}
                />
            )}

            {/* Breadcrumb */}
            {activeFile && <Breadcrumb path={activeFile.path} />}

            {/* Editor or empty state */}
            {!activeFile || openTabs.length === 0 ? (
                <EmptyState />
            ) : isBinary ? (
                <div
                    style={{
                        flex: 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexDirection: "column",
                        gap: "10px",
                        background: "#0A0A0F",
                    }}
                >
                    <span style={{ fontSize: "32px" }}>
                        {activeFile.ext === "png" ? "🖼️" : "📄"}
                    </span>
                    <span
                        style={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: "12px",
                            color: "#334155",
                        }}
                    >
                        Binary file — no preview available
                    </span>
                </div>
            ) : (
                <div style={{ flex: 1, overflow: "hidden" }}>
                    <Editor
                        key={activeFile.path}
                        height="100%"
                        language={getLanguage(activeFile.ext)}
                        value={activeFile.content}
                        theme="vs-dark"
                        options={{
                            readOnly: true,
                            fontSize: 13,
                            fontFamily: "'JetBrains Mono', monospace",
                            fontLigatures: true,
                            lineNumbers: "on",
                            minimap: { enabled: true, scale: 1 },
                            scrollbar: {
                                verticalScrollbarSize: 4,
                                horizontalScrollbarSize: 4,
                            },
                            renderLineHighlight: "line",
                            cursorStyle: "line",
                            smoothScrolling: true,
                            padding: { top: 16, bottom: 16 },
                            folding: true,
                            wordWrap: "on",
                            bracketPairColorization: { enabled: true },
                            renderWhitespace: "boundary",
                            guides: {
                                indentation: true,
                                bracketPairs: true,
                            },
                        }}
                        beforeMount={(monaco) => {
                            // Tweak vs-dark background to match our palette
                            monaco.editor.defineTheme("webcraft-dark", {
                                base: "vs-dark",
                                inherit: true,
                                rules: [],
                                colors: {
                                    "editor.background": "#0A0A0F",
                                    "editor.lineHighlightBackground": "#13131A",
                                    "editorLineNumber.foreground": "#2D3748",
                                    "editorLineNumber.activeForeground": "#4A5568",
                                    "editor.selectionBackground": "#22D3EE22",
                                    "editorCursor.foreground": "#63FCA6",
                                    "scrollbarSlider.background": "#1E293B",
                                    "scrollbarSlider.hoverBackground": "#334155",
                                    "editorWidget.background": "#0D0D14",
                                    "editorSuggestWidget.background": "#0D0D14",
                                    "editorSuggestWidget.border": "#1E293B",
                                    "minimap.background": "#0D0D14",
                                },
                            });
                        }}
                        //@ts-ignore
                        onMount={(editor, monaco) => {
                            monaco.editor.setTheme("webcraft-dark");
                        }}
                    />
                </div>
            )}
        </div>
    );
}