# 🤖 AI Compiler

An AI-powered online code editor with intelligent code fixing, explanation, and multi-language execution — built with React and Node.js.

![AI Compiler](https://img.shields.io/badge/AI-Powered-14b8a6?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js)

## ✨ Features

- 🎨 **Monaco Editor** — VS Code editing experience in the browser
- 🌐 **Multi-Language Support** — Python, JavaScript, C++, Java, C
- 🤖 **AI Code Fixing** — Automatically fix syntax and logical errors using Google Gemini
- 💡 **AI Code Explanation** — Get brief, clear explanations of any code
- ⚡ **Real-time Execution** — Run code instantly via JDoodle API
- ⌨️ **Keyboard Shortcuts** — Ctrl+Enter to run code
- 💾 **Code Persistence** — Code auto-saves per language using localStorage
- 📋 **Copy Output** — One-click copy of execution results
- 🔒 **Rate Limiting** — API abuse prevention with express-rate-limit
- 📱 **Responsive Design** — Works on desktop and mobile

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite, Tailwind CSS, Monaco Editor |
| **Backend** | Node.js, Express, express-rate-limit |
| **AI** | Google Gemini API (code fixing & explanation) |
| **Execution** | JDoodle API (multi-language code execution) |
| **Fonts** | Plus Jakarta Sans, Space Grotesk, JetBrains Mono |

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Google Gemini API Key ([Get one here](https://makersuite.google.com/app/apikey))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/ai-compiler.git
   cd ai-compiler
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env and add your GEMINI_API_KEY
   ```

3. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   ```

### Running Locally

1. **Start Backend** (Terminal 1)
   ```bash
   cd backend
   npm run dev
   ```

2. **Start Frontend** (Terminal 2)
   ```bash
   cd frontend
   npm run dev
   ```

3. Open `http://localhost:5173` in your browser

## 📝 Environment Variables

### Backend (`backend/.env`)
```env
PORT=5000
GEMINI_API_KEY=your_gemini_api_key_here
CLIENT_URL=http://localhost:5173
```

### Frontend (`frontend/.env`) — Optional
```env
VITE_API_URL=http://localhost:5000
```

## 📁 Project Structure

```
ai-compiler/
├── backend/
│   ├── index.js           # Express server with API routes
│   ├── .env               # Environment variables
│   ├── .env.example       # Template for env variables
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx         # App header with logo & language selector
│   │   │   ├── CodeEditor.jsx     # Monaco editor wrapper
│   │   │   └── OutputPanel.jsx    # Output display with AI action buttons
│   │   ├── App.jsx        # Main application logic
│   │   ├── App.css        # Component styles
│   │   ├── index.css      # Design system & global styles
│   │   └── main.jsx       # React entry point
│   ├── index.html
│   └── package.json
└── README.md
```

## 🔌 API Endpoints

| Method | Endpoint | Description | Rate Limit |
|--------|----------|-------------|------------|
| `POST` | `/run` | Execute code via JDoodle API | 20 req/min |
| `POST` | `/fix-ai` | AI fix code errors via Gemini | 10 req/min |
| `POST` | `/explain-ai` | AI explain code via Gemini | 10 req/min |

## 📄 License

MIT License — feel free to use this project for learning and portfolio purposes.
