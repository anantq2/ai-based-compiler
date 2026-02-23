import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import Header from "./components/Header";
import CodeEditor from "./components/CodeEditor";
import OutputPanel from "./components/OutputPanel";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const LANGUAGES = [
  { value: "python", label: "Python", icon: "🐍" },
  { value: "javascript", label: "JavaScript", icon: "🟨" },
  { value: "cpp", label: "C++", icon: "⚙️" },
  { value: "java", label: "Java", icon: "☕" },
  { value: "c", label: "C", icon: "🔷" },
];

const CODE_TEMPLATES = {
  python: `# Python Program\nprint("Hello, World!")`,
  javascript: `// JavaScript Program\nconsole.log("Hello, World!");`,
  cpp: `// C++ Program\n#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, World!" << endl;\n    return 0;\n}`,
  java: `// Java Program\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}`,
  c: `// C Program\n#include <stdio.h>\n\nint main() {\n    printf("Hello, World!\\n");\n    return 0;\n}`,
};

export default function App() {
  const [language, setLanguage] = useState(
    () => localStorage.getItem("ai-compiler-lang") || "python"
  );
  const [code, setCode] = useState(() => {
    const saved = localStorage.getItem(`ai-compiler-code-${language}`);
    return saved || CODE_TEMPLATES[language];
  });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  // Save code to localStorage whenever it changes
  useEffect(() => {
    if (code) {
      localStorage.setItem(`ai-compiler-code-${language}`, code);
    }
  }, [code, language]);

  // Handle language switch — save current, load saved or template for new
  const handleLanguageChange = (newLang) => {
    if (code) localStorage.setItem(`ai-compiler-code-${language}`, code);
    setLanguage(newLang);
    localStorage.setItem("ai-compiler-lang", newLang);
    const saved = localStorage.getItem(`ai-compiler-code-${newLang}`);
    setCode(saved || CODE_TEMPLATES[newLang]);
  };

  // ── API Calls ──
  const runCode = useCallback(async () => {
    if (loading || !code) return;
    setLoading(true);
    setOutput("⏳ Running your code...");
    try {
      const res = await axios.post(`${API_URL}/run`, { language, code });
      const out = res.data.output || "";
      const err = res.data.error || "";
      setOutput(out + (err ? "\n" + err : "") || "✅ No output");
    } catch (err) {
      const msg = err.response?.data?.error || "Server error";
      setOutput(`❌ ${msg}`);
    }
    setLoading(false);
  }, [language, code, loading]);

  const fixCode = async () => {
    if (loading || !code) return;
    setLoading(true);
    setOutput("🔧 AI is fixing your code...");
    try {
      const res = await axios.post(`${API_URL}/fix-ai`, {
        language,
        code,
        error: output,
      });
      setCode(res.data.fixedCode);
      setOutput("✅ Code fixed successfully!");
    } catch (err) {
      const msg = err.response?.data?.error || "AI service error";
      setOutput(`❌ ${msg}`);
    }
    setLoading(false);
  };

  const explainCode = async () => {
    if (loading || !code) return;
    setLoading(true);
    setOutput("💡 AI is analyzing your code...");
    try {
      const res = await axios.post(`${API_URL}/explain-ai`, {
        language,
        code,
      });
      setOutput(res.data.explanation);
    } catch (err) {
      const msg = err.response?.data?.error || "AI service error";
      setOutput(`❌ ${msg}`);
    }
    setLoading(false);
  };

  // ── Keyboard Shortcut: Ctrl+Enter to Run ──
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        runCode();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [runCode]);

  return (
    <div className="app">
      <Header
        language={language}
        onLanguageChange={handleLanguageChange}
        languages={LANGUAGES}
      />
      <main className="main-content">
        <CodeEditor
          code={code}
          setCode={setCode}
          language={language}
          onRun={runCode}
          loading={loading}
        />
        <div className="panel-divider" />
        <OutputPanel
          output={output}
          loading={loading}
          onFix={fixCode}
          onExplain={explainCode}
          onClear={() => setOutput("")}
        />
      </main>
    </div>
  );
}
