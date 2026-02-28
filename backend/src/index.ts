

import dotenv from "dotenv"
dotenv.config()
import cors from "cors"
import Anthropic from "@anthropic-ai/sdk";
import { getSystemPrompt, BASE_PROMPT } from "./prompts.js";
import express from "express"
import type { TextBlock } from "@anthropic-ai/sdk/resources";
import { BASE_NODE_PROMPT } from "./defaults/node.js";
import { BASE_REACT_PROMPT } from "./defaults/react.js";

type Prompt = {
    role: 'user' | 'assistant',
    content: string
}
const app = express()
app.use(cors())
app.use(express.json())
const anthropic = new Anthropic({
    apiKey: process.env.CLAUDE_API_KEY,
});


app.post('/template', async (req: express.Request, res: express.Response) => {
    try {
        const userPrompt = req.body.prompt as string
        if (!userPrompt) {
            res.status(400).json({
                message: "Cannot parse empty prompt",
                valid: false
            })
            return
        }
        const response = await anthropic.messages.create({
            max_tokens: 20,
            model: 'claude-sonnet-4-6',
            temperature: 0,
            system: "Return either node or react based on what do you think this project should be. Only return a single word either 'node' or 'react'. Do not return anything extra",
            messages: [{
                role: 'user',
                content: userPrompt
            }]
        })

        const answer: string = (response.content[0] as TextBlock).text
        console.log(answer)
        if (answer == "node") {
            res.status(200).json({
                prompts: [BASE_NODE_PROMPT],
                uiPrompts: [`Here is an artifact that contains all files of the project visible to you.\nConsider the contents of ALL files in the project.\n\n${BASE_REACT_PROMPT}Here is a list of files that exist on the file system but are not being shown to you:\n\n  - .gitignore\n  - package-lock.json\n`],
                valid: true
            })
            return
        }
        if (answer == "react") {
            res.status(200).json({
                prompts: [BASE_PROMPT, `Here is an artifact that contains all files of the project visible to you.\nConsider the contents of ALL files in the project.\n\n${BASE_REACT_PROMPT}.Here is a list of files that exist on the file system but are not being shown to you:\n\n  - .gitignore\n  - package-lock.json\n`],
                uiPrompt: [BASE_REACT_PROMPT],
                valid: true
            })
            return
        }
        res.status(403).json({ message: "You cant access this" })
    } catch (error) {
        res.status(500).json({
            message: "Something went wrong",
            valid: false,
            error: error
        })
    }
})

app.post('/chat', async (req: express.Request, res: express.Response) => {
    console.log('Req reached')
    try {
        const messages: Prompt[] = req.body.messages;
        const response = await anthropic.messages.create({
            messages: messages,
            max_tokens: 20000,
            model: "claude-sonnet-4-6",
            system: getSystemPrompt(),
            temperature: 1,
        })
        res.status(200).json({
            response: (response.content[0] as TextBlock).text,
            valid: true
        })
    } catch (error) {
        res.status(500).json({
            message: "Something went wrong",
            valid: false,
            error: error
        })
    }
})
app.listen(3000, () => {
    console.log('App started')
})
