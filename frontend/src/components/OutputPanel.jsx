import { useState } from "react";

export default function OutputPanel({ output, loading, onFix, onExplain, onClear }) {
    const [copied, setCopied] = useState(false);

    const copyOutput = async () => {
        if (!output) return;
        try {
            await navigator.clipboard.writeText(output);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Fallback for older browsers
            const textarea = document.createElement("textarea");
            textarea.value = output;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand("copy");
            document.body.removeChild(textarea);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const dotClass = loading ? "loading" : output.includes("❌") ? "error" : "";

    return (
        <div className="output-panel">
            <div className="output-header">
                <div className="output-tab">
                    <span className={`tab-dot ${dotClass}`}></span>
                    Output
                </div>

                <div className="output-actions">
                    <button
                        onClick={onFix}
                        disabled={loading}
                        className="btn-action btn-fix"
                        title="AI will fix errors in your code"
                    >
                        <span className="btn-icon">🔧</span>
                        <span>AI Fix</span>
                    </button>
                    <button
                        onClick={onExplain}
                        disabled={loading}
                        className="btn-action btn-explain"
                        title="AI will explain your code"
                    >
                        <span className="btn-icon">💡</span>
                        <span>Explain</span>
                    </button>
                    <button
                        onClick={copyOutput}
                        disabled={!output}
                        className={`btn-action btn-copy ${copied ? "copied" : ""}`}
                        title="Copy output"
                    >
                        <span className="btn-icon">{copied ? "✓" : "📋"}</span>
                        <span>{copied ? "Copied!" : "Copy"}</span>
                    </button>
                    <button
                        onClick={onClear}
                        className="btn-action btn-clear"
                        title="Clear output"
                    >
                        <span className="btn-icon">✕</span>
                        <span>Clear</span>
                    </button>
                </div>
            </div>

            <div className="output-content">
                {loading && <div className="loading-bar"></div>}
                <pre>
                    {output || (
                        <span className="output-placeholder">
                            Click "Run Code" or press Ctrl+Enter to execute your code...
                        </span>
                    )}
                </pre>
            </div>
        </div>
    );
}
