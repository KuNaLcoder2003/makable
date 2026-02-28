
import { EXT_COLORS } from "./constants";
import { StepType, type FileItem, type WebContainerFileSystem } from "./types";

export const extColor = (ext: string | undefined): string =>
    EXT_COLORS[ext ?? ""] ?? EXT_COLORS["default"];

export function flattenTree(node: FileItem): string[] {
    if (node.type === "file") return [node.path];
    return [node.path, ...(node.children ?? []).flatMap(flattenTree)];
}

/*
    Parse Input XML and convert it into steps
    Eg : Input : <boltAction type=\"file\" filePath=\"src/App.tsx\">
    import React from 'react';\n\n
    function App() {\n  
    return (\n    
    <div className=\"min-h-screen bg-gray-100 flex items-center justify-center\">\n      
    <p>Start prompting (or editing) to see magic happen :)</p>\n    
    </div>\n 
     );
     \n}\n\n
     export default App;\n
    </boltAction>
         Output : 
         [{
         title : "Create App.tsx",
         code : ".....",
         }]
 */



interface Step {
    title: string;
    status?: string;
    type?: StepType;
    code?: string;
    path?: string;
}

interface ParsedTag {
    name: string;
    attributes: Record<string, string>;
    content: string;
}

// ─── Attribute Parser ────────────────────────────────────────────────────────

function parseAttributes(attrString: string): Record<string, string> {
    const attrs: Record<string, string> = {};
    // Matches: key="value" or key='value'
    const attrRegex = /(\w[\w-]*)=["']([^"']*)["']/g;
    let match;
    while ((match = attrRegex.exec(attrString)) !== null) {
        attrs[match[1]] = match[2];
    }
    return attrs;
}

// ─── Core Tag Extractor 
// Finds the FIRST occurrence of <tagName ...>...</tagName> in a string,
// correctly handling nested tags of the same name.

function extractTag(input: string, tagName: string): ParsedTag | null {
    const openPattern = new RegExp(`<${tagName}(\\s[^>]*)?>`, "s");
    const openMatch = openPattern.exec(input);
    if (!openMatch) return null;

    const attrString = openMatch[1] ?? "";
    const attributes = parseAttributes(attrString);

    let searchFrom = openMatch.index + openMatch[0].length;
    let depth = 1;
    let contentStart = searchFrom;
    let contentEnd = -1;

    // Walk through the string tracking open/close tags to handle nesting
    while (depth > 0 && searchFrom < input.length) {
        const nextOpen = input.indexOf(`<${tagName}`, searchFrom);
        const nextClose = input.indexOf(`</${tagName}>`, searchFrom);

        if (nextClose === -1) break; // Malformed — no closing tag found

        if (nextOpen !== -1 && nextOpen < nextClose) {
            // Another opening tag found before the closing — go deeper
            depth++;
            searchFrom = nextOpen + `<${tagName}`.length;
        } else {
            // Closing tag is next
            depth--;
            if (depth === 0) {
                contentEnd = nextClose;
            }
            searchFrom = nextClose + `</${tagName}>`.length;
        }
    }

    if (contentEnd === -1) return null; // Malformed — unmatched tag

    const content = input.slice(contentStart, contentEnd);
    return { name: tagName, attributes, content };
}

// ─── All Tags Extractor 
// Repeatedly extracts all occurrences of a tag from within a string.

function extractAllTags(input: string, tagName: string): ParsedTag[] {
    const results: ParsedTag[] = [];
    let remaining = input;

    while (true) {
        const openPattern = new RegExp(`<${tagName}[\\s>]`, "s");
        const startIndex = remaining.search(openPattern);
        if (startIndex === -1) break;

        const tag = extractTag(remaining.slice(startIndex), tagName);
        if (!tag) break;

        results.push(tag);


        const fullTagLength =
            remaining.slice(startIndex).indexOf(`</${tagName}>`) +
            `</${tagName}>`.length;
        remaining = remaining.slice(startIndex + fullTagLength);
    }

    return results;
}

// ─── Main Parser 

export function parseXMLToSteps(input: string): Step[] {
    const steps: Step[] = [];

    // Step 1: Find the boltArtifact wrapper (ignores all text before/after it)
    const artifact = extractTag(input, "boltArtifact");
    if (!artifact) return steps;

    // Step 2: The artifact itself becomes the first "header" step
    steps.push({
        title: artifact.attributes["title"] ?? "Project Files",
        status: "Pending",
    });

    // Step 3: Extract all boltAction tags from within the artifact
    const actions = extractAllTags(artifact.content, "boltAction");

    for (const action of actions) {
        const type = action.attributes["type"];
        const filePath = action.attributes["filePath"];
        const content = action.content.trim();

        if (type === "file" && filePath) {
            steps.push({
                title: `Create ${filePath}`,
                type: StepType.CreateFile,
                path: filePath,
                code: content,
            });
        } else if (type === "shell") {
            steps.push({
                title: "Run command",
                type: StepType.RunScript,
                code: content,
            });
        }
    }

    return steps;
}

// ─── Steps → FileItem Tree 
// Converts a flat list of CreateFile steps into a nested FileItem tree.
// e.g. [{path: "src/App.tsx", code: "..."}] →
//      [{ name: "src", type: "folder", children: [{ name: "App.tsx", type: "file" }] }]

export function stepsToFileTree(steps: Step[]): FileItem[] {
    const root: FileItem[] = [];

    for (const step of steps) {
        if (step.type !== StepType.CreateFile || !step.path) continue;

        const parts = step.path.split("/");         // ["src", "components", "App.tsx"]
        let currentLevel = root;
        let builtPath = "";

        for (let i = 0; i < parts.length; i++) {
            const part = parts[i];
            const isFile = i === parts.length - 1;
            builtPath = builtPath ? `${builtPath}/${part}` : part;

            const existing = currentLevel.find((n) => n.name === part);

            if (existing) {
                // Node already exists — update content if it's the file leaf
                if (isFile && existing.type === "file") {
                    existing.content = step.code;
                }
                // Descend into existing folder
                if (!isFile && existing.children) {
                    currentLevel = existing.children;
                }
            } else {
                // Create new node
                const newNode: FileItem = isFile
                    ? {
                        name: part,
                        type: "file",
                        path: builtPath,
                        content: step.code,
                    }
                    : {
                        name: part,
                        type: "folder",
                        path: builtPath,
                        children: [],
                    };

                currentLevel.push(newNode);

                if (!isFile && newNode.children) {
                    currentLevel = newNode.children;
                }
            }
        }
    }

    return root;
}

export function fileItemsToWebContainerFS(items: FileItem[]): WebContainerFileSystem {
    const result: WebContainerFileSystem = {};

    for (const item of items) {
        if (item.type === "file") {
            result[item.name] = {
                file: {
                    contents: item.content ?? "",
                },
            };
        } else if (item.type === "folder" && item.children) {
            result[item.name] = {
                directory: fileItemsToWebContainerFS(item.children), // recurse
            };
        }
    }

    return result;
}