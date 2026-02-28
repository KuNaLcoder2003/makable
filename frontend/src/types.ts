export interface Step {
    title: string;
    status?: string;
    type?: StepType;
    code?: string;
    path?: string;
}

export enum StepType {
    CreateFile = "CreateFile",
    RunScript = "RunScript",
}

export interface FileNode {
    name: string;
    type: "file" | "folder";
    ext?: string;
    children?: FileNode[];
}

export interface SelectedFile {
    name: string;
    ext: string;
    content: string;
    path: string;
}

export interface FileItem {
    name: string;
    type: 'file' | 'folder';
    children?: FileItem[];
    content?: string;
    path: string;
}

export type WebContainerFile = {
    file: { contents: string };
};

export type WebContainerDirectory = {
    directory: WebContainerFileSystem;
};

export type WebContainerFileSystem = {
    [name: string]: WebContainerFile | WebContainerDirectory;
};
export type PageName = "landing" | "builder";

export type TabName = "files" | "preview";

export type StepStatus = "done" | "active" | "pending";