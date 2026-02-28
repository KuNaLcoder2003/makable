import type { JSX } from "react";
import { extColor } from "../util";

// ─── FileIcon ─────────────────────────────────────────────────────────────────
interface FileIconProps {
    ext: string | undefined;
}

export function FileIcon({ ext }: FileIconProps): JSX.Element {
    const color = extColor(ext);
    return (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
            <path d="M2 1h7l3 3v9H2V1z" fill={color + "22"} stroke={color} strokeWidth="1" />
            <path d="M9 1v3h3" fill="none" stroke={color} strokeWidth="1" />
        </svg>
    );
}

// ─── FolderIcon ───────────────────────────────────────────────────────────────
interface FolderIconProps {
    open: boolean;
}

export function FolderIcon({ open }: FolderIconProps): JSX.Element {
    return (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
            <path
                d={open ? "M1 4h12v8H1V4z M1 4l2-2h4l1 2" : "M1 5h12v7H1V5z M1 5l2-3h4l1 3"}
                fill={open ? "#FCD34D33" : "#F59E0B22"}
                stroke={open ? "#FCD34D" : "#F59E0B"}
                strokeWidth="1"
            />
        </svg>
    );
}

// ─── ChevronIcon ──────────────────────────────────────────────────────────────
interface ChevronIconProps {
    open: boolean;
}

export function ChevronIcon({ open }: ChevronIconProps): JSX.Element {
    return (
        <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            style={{
                flexShrink: 0,
                transform: open ? "rotate(90deg)" : "rotate(0deg)",
                transition: "transform 0.2s cubic-bezier(0.4,0,0.2,1)",
            }}
        >
            <path d="M3 2l4 3-4 3" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}