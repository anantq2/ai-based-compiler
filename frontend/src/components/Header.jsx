export default function Header({ language, onLanguageChange, languages }) {
    return (
        <header className="header">
            <div className="header-left">
                <div className="logo">
                    <div className="logo-icon">⚡</div>
                    <h1>AI Compiler</h1>
                </div>
                <div className="status-badge">
                    <span className="status-dot"></span>
                    <span>Ready</span>
                </div>
            </div>

            <div className="header-right">
                <select
                    value={language}
                    onChange={(e) => onLanguageChange(e.target.value)}
                    className="lang-select"
                >
                    {languages.map((lang) => (
                        <option key={lang.value} value={lang.value}>
                            {lang.icon} {lang.label}
                        </option>
                    ))}
                </select>

                <div className="shortcut-hint">
                    <kbd>Ctrl</kbd>
                    <span>+</span>
                    <kbd>Enter</kbd>
                    <span>to Run</span>
                </div>
            </div>
        </header>
    );
}
