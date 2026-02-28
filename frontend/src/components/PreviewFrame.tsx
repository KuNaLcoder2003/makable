import type { WebContainer } from "@webcontainer/api"
import type React from "react"
import { useEffect, useRef, useState } from "react"

const PreviewFrame: React.FC<{ webcontainer: WebContainer }> = ({ webcontainer }) => {
    const iframeRef = useRef<HTMLIFrameElement | null>(null)
    const [loading, setLoading] = useState<boolean>(false)
    async function startDevServer() {
        setLoading(true)
        const installProcess = await webcontainer.spawn('npm', ['install']);
        installProcess.output.pipeTo(new WritableStream({
            write(data) {
                console.log(data)
            }
        }))

        const installExitCode = await installProcess.exit;
        if (installExitCode !== 0) {
            throw new Error('Unable to run npm install');
        }

        // `npm run dev`
        await webcontainer.spawn('npm', ['run', 'dev']);
        setLoading(false)
    }
    useEffect(() => {
        startDevServer().then(() => {
            webcontainer.on('server-ready', (port, url) => {
                console.log(port)
                if (iframeRef && iframeRef.current) {
                    iframeRef.current.src = url
                }
            })
        })
    }, [])
    return (
        <div className="w-full h-full">
            <div className="w-full h-full">
                {
                    loading ? <div className="w-full h-full flex items-center justify-center text-white">Loading content...</div> : <iframe ref={iframeRef} className="h-full w-full"></iframe>
                }
            </div>
        </div>
    )
}

export default PreviewFrame;