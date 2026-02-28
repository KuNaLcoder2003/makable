import { useState, type JSX } from "react";
import { FileIcon, FolderIcon, ChevronIcon } from "./Icons";
import { extColor } from "../util";
import { type FileItem, type SelectedFile } from "../types"; // ← FileItem, not FileNode

interface TreeNodeProps {
    node: FileItem;                                          // ← FileItem
    depth?: number;
    revealedFiles: Set<string>;
    onFileSelect: (file: SelectedFile) => void;
    /** Controlled collapse-all counter — increment to collapse all folders */
    collapseKey?: number;
}

// ── Helper: derive extension from filename ─────────────────────────────────
function getExt(name: string): string {
    const parts = name.split(".");
    return parts.length > 1 ? parts[parts.length - 1] : "";
}

export default function TreeNode({
    node,
    depth = 0,
    revealedFiles,
    onFileSelect,
    collapseKey = 0,
}: TreeNodeProps): JSX.Element {
    const [open, setOpen] = useState<boolean>(depth < 2);
    const [prevCollapseKey, setPrevCollapseKey] = useState<number>(collapseKey);

    // React to external collapse-all signal
    if (collapseKey !== prevCollapseKey) {
        setPrevCollapseKey(collapseKey);
        setOpen(false);
    }

    const isFolder = node.type === "folder";
    const isRevealed = revealedFiles.has(node.path);        // ← use node.path (was node.name)
    const ext = getExt(node.name);                          // ← derive ext from name

    const handleClick = (): void => {
        if (isFolder) {
            setOpen((prev) => !prev);
        } else {
            onFileSelect({
                name: node.name,
                ext,
                content: node.content ?? `// ${node.name}\n// Content not available`, // ← node.content
                path: node.path,                            // ← node.path directly
            });
        }
    };

    return (
        <div style={{ overflow: "hidden" }}>
            {/* ── Node Row ────────────────────────────────────────── */}
            <div
                onClick={handleClick}
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                    paddingLeft: `${depth * 16 + 8}px`,
                    paddingTop: "3px",
                    paddingBottom: "3px",
                    paddingRight: "8px",
                    cursor: "pointer",
                    borderRadius: "4px",
                    opacity: isRevealed ? 1 : 0,
                    transform: isRevealed ? "translateX(0)" : "translateX(-8px)",
                    transition: "opacity 0.3s ease, transform 0.3s ease, background 0.15s",
                    userSelect: "none",
                }}
                onMouseEnter={(e: React.MouseEvent<HTMLDivElement>) => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                }}
                onMouseLeave={(e: React.MouseEvent<HTMLDivElement>) => {
                    e.currentTarget.style.background = "transparent";
                }}
            >
                {isFolder ? (
                    <>
                        <ChevronIcon open={open} />
                        <FolderIcon open={open} />
                    </>
                ) : (
                    <>
                        <span style={{ width: 10 }} />
                        <FileIcon ext={ext} />                 {/* ← derived ext */}
                    </>
                )}

                <span
                    style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "12px",
                        color: isFolder ? "#E2E8F0" : extColor(ext), // ← derived ext
                        fontWeight: isFolder ? 500 : 400,
                    }}
                >
                    {node.name}
                </span>

                {isFolder && node.children && (
                    <span
                        style={{
                            marginLeft: "auto",
                            fontSize: "10px",
                            color: "#475569",
                            fontFamily: "'JetBrains Mono', monospace",
                        }}
                    >
                        {node.children.length}
                    </span>
                )}
            </div>

            {/* ── Children (collapsible) ───────────────────────────── */}
            {isFolder && node.children && (
                <div
                    style={{
                        maxHeight: open ? "2000px" : "0px",
                        overflow: "hidden",
                        transition: open
                            ? "max-height 0.4s cubic-bezier(0.4,0,0.2,1)"
                            : "max-height 0.25s cubic-bezier(0.4,0,0.2,1)",
                    }}
                >
                    {node.children.map((child) => (
                        <TreeNode
                            key={child.path}               // ← path is stable & unique
                            node={child}
                            depth={depth + 1}
                            revealedFiles={revealedFiles}
                            onFileSelect={onFileSelect}
                            collapseKey={collapseKey}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}