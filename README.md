# 🚀 Makable

> AI-Powered Website Builder  
> Generate complete, production-ready websites from a single prompt.

Makable is a full-stack AI platform that creates entire websites using natural language — similar to tools like Bolt and Lovable.

Instead of manually designing layouts, writing components, and styling everything from scratch, users simply describe what they want, and Makable generates editable, structured frontend code instantly.

---

## ✨ What Makable Does

Makable transforms prompts like:

> "Create a modern SaaS landing page with pricing, testimonials, and a hero section."

Into:

- Structured React components
- Styled UI using Tailwind CSS
- Editable code inside a live Monaco Editor
- Instant preview in the browser

It bridges the gap between:
- ❌ No-code tools (limited customization)
- ❌ Manual coding (time-consuming)
- ✅ AI-assisted development with full control

---

# 🧠 Core Features

## 📝 Prompt → Website Generation
Users provide a natural language prompt.  
The backend processes the prompt using AI and returns structured website code.

---

## 💻 In-Browser Code Editor
Makable integrates Monaco Editor (the same editor that powers VS Code):

- Syntax highlighting
- Code editing
- Type support
- Developer-friendly UI

---

## ⚡ Live Preview
Generated code is rendered instantly, allowing users to see changes in real-time.

---

## 🎨 Modern UI Generation
Websites are generated using:

- React
- TypeScript
- Tailwind CSS
- Component-based structure
- Clean, responsive layouts

---

## 🔐 Secure Backend Processing
The backend:

- Handles AI model communication
- Manages environment variables securely
- Structures AI responses into usable frontend code
- Prevents API key exposure

---

# 🏗 Tech Stack

## Frontend
- React (Vite)
- TypeScript
- Tailwind CSS
- Monaco Editor
- Axios

## Backend
- Node.js
- Express
- TypeScript
- AI SDK (Anthropic integration)
- dotenv
- CORS

---

# 📁 Project Structure

```
makable/
│
├── frontend/          # React + Vite client
│   ├── src/
│   ├── components/
│   ├── editor/
│   └── package.json
│
├── backend/           # Express AI server
│   ├── index.ts
│   ├── package.json/
└── README.md
```

---

# ⚙️ How It Works (Architecture)

```
User Prompt
     ↓
Frontend (React UI)
     ↓
Axios API Call
     ↓
Backend (Express Server)
     ↓
AI Model Processing
     ↓
Generated Website Code
     ↓
Frontend Editor + Live Preview
```

---

# 🚀 Getting Started (Local Development)

## 1️⃣ Clone Repository

```bash
git clone https://github.com/KuNaLcoder2003/makable.git
cd makable
```

---

## 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside `/backend`:

```
PORT=4000
ANTHROPIC_API_KEY=your_api_key_here
```

Start backend:

```bash
npm start
```

Backend runs at:
```
http://localhost:4000
```

---

## 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:
```
http://localhost:5173
```

---

# 🧪 Example Prompts

Try prompts like:

- "Build a portfolio website for a frontend developer."
- "Create a restaurant website with a booking section."
- "Generate a SaaS landing page with pricing cards."
- "Make a minimal blog homepage with a dark theme."

---

# 🎯 Target Users

- Developers prototyping ideas quickly
- Founders building MVP landing pages
- Designers who want editable production code
- Students learning frontend architecture
- Agencies speeding up website creation

---

# 🛣 Future Roadmap

- Multi-page generation support
- Authentication system
- Project saving to database
- One-click deployment (Vercel / Netlify)
- Multi-framework support (Next.js, Vue)
- Custom component memory
- AI fine-tuning for better layout generation

---

# 🔥 Why Makable?

Unlike traditional website builders:

- You own the generated code
- No vendor lock-in
- Fully editable components
- Developer-grade editor
- Faster iteration cycle

Makable combines:
- No-code simplicity
- Developer flexibility
- AI automation

---

# 📌 Security Notes

- API keys are stored securely in environment variables.
- The frontend never exposes AI credentials.
- CORS is configured properly in the backend.

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a new branch
3. Make changes
4. Submit a Pull Request


# 👤 Author

Kunal Singh  
Full-Stack Developer  
Built with ❤️ using TypeScript & AI
