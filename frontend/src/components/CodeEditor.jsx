import Editor from "@monaco-editor/react";

const FILE_EXTENSIONS = {
    python: "py",
    javascript: "js",
    cpp: "cpp",
    java: "java",
    c: "c",
};

export default function CodeEditor({ code, setCode, language, onRun, loading }) {
    return (
        <div className="editor-panel">
            <div className="editor-tab-bar">
                <div className="file-tab">
                    <span className="file-dot"></span>
                    <span>main.{FILE_EXTENSIONS[language] || "txt"}</span>
                </div>
                <button onClick={onRun} disabled={loading} className="run-btn">
                    {loading ? (
                        <span className="loading-spinner"></span>
                    ) : (
                        <span className="run-icon">▶</span>
                    )}
                    {loading ? "Running..." : "Run Code"}
                </button>
            </div>
            <Editor
                height="calc(100% - 44px)"
                language={language === "cpp" ? "cpp" : language}
                theme="vs-dark"
                value={code}
                onChange={(value) => setCode(value || "")}
                options={{
                    fontSize: 14,
                    fontFamily: "'JetBrains Mono', monospace",
                    minimap: { enabled: false },
                    padding: { top: 16, bottom: 16 },
                    scrollBeyondLastLine: false,
                    smoothScrolling: true,
                    cursorBlinking: "smooth",
                    cursorSmoothCaretAnimation: "on",
                    renderLineHighlight: "all",
                    bracketPairColorization: { enabled: true },
                    guides: { bracketPairs: true },
                }}
            />
        </div>
    );
}
