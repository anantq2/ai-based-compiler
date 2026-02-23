require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const rateLimit = require('express-rate-limit');

const app = express();

// CORS — allow frontend origin
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
}));
app.use(express.json());

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Rate limiting for AI endpoints (10 req/min per IP)
const aiLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 10,
    message: { error: 'Too many requests. Please wait a minute and try again.' },
    standardHeaders: true,
    legacyHeaders: false,
});

// Rate limiting for code execution (20 req/min per IP)
const runLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 20,
    message: { error: 'Too many execution requests. Please wait a moment.' },
    standardHeaders: true,
    legacyHeaders: false,
});

app.get('/', (req, res) => {
    res.send('AI Compiler Backend Running');
});


app.post('/fix-ai', aiLimiter, async (req, res) => {
    const { code, language, error } = req.body;

    if (!code) {
        return res.status(400).json({ error: 'Code is required' });
    }

    try {
        const prompt = `Act as an expert coding assistant.
        Fix all syntax and logical errors and refactor the code (improve structure/readability) in this ${language || 'programming'} code. Do not focus on performance optimization, just correctness and clean code structure.
        Return ONLY the corrected code without any explanation or markdown.

        Code:
        ${code}

        Error:
        ${error || 'No error provided'}`;

        const response = await axios.post(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
            {
                contents: [{
                    parts: [{ text: prompt }]
                }]
            },
            {
                headers: { 'Content-Type': 'application/json' },
                timeout: 30000
            }
        );

        const text = response.data.candidates[0].content.parts[0].text;
        let fixedCode = text.replace(/```[\w]*\n?/g, '').trim();

        res.json({
            success: true,
            fixedCode: fixedCode
        });

    } catch (err) {
        console.error("AI error:", err.response?.data || err.message);
        res.status(500).json({
            error: "AI service is temporarily unavailable. Please try again.",
        });
    }
});

app.post('/explain-ai', aiLimiter, async (req, res) => {
    const { code, language } = req.body;

    if (!code) {
        return res.status(400).json({ error: 'Code is required' });
    }

    try {
        const prompt = `Explain this ${language || 'programming'} code briefly.

Keep explanation SHORT (max 5-6 lines). Include:
1. What it does (1 line)
2. How it works (2-3 lines)

Code:
${code}`;

        const response = await axios.post(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
            {
                contents: [{
                    parts: [{ text: prompt }]
                }]
            },
            {
                headers: { 'Content-Type': 'application/json' },
                timeout: 30000
            }
        );

        const explanation = response.data.candidates[0].content.parts[0].text;

        res.json({
            success: true,
            explanation: explanation
        });

    } catch (err) {
        console.error("AI error:", err.response?.data || err.message);
        res.status(500).json({
            error: "AI service is temporarily unavailable. Please try again.",
        });
    }
});

// JDoodle API — Code Execution
const JDOODLE_CLIENT_ID = process.env.JDOODLE_CLIENT_ID;
const JDOODLE_CLIENT_SECRET = process.env.JDOODLE_CLIENT_SECRET;

app.post('/run', runLimiter, async (req, res) => {
    const { language, code, input } = req.body;

    if (!code) {
        return res.status(400).json({ error: 'Code is required' });
    }

    try {
        // JDoodle language mapping
        const languageMap = {
            'python': { lang: 'python3', versionIndex: '4' },
            'javascript': { lang: 'nodejs', versionIndex: '4' },
            'cpp': { lang: 'cpp17', versionIndex: '1' },
            'java': { lang: 'java', versionIndex: '4' },
            'c': { lang: 'c', versionIndex: '5' }
        };

        const langConfig = languageMap[language] || { lang: language, versionIndex: '0' };

        const response = await axios.post('https://api.jdoodle.com/v1/execute', {
            clientId: JDOODLE_CLIENT_ID,
            clientSecret: JDOODLE_CLIENT_SECRET,
            script: code,
            language: langConfig.lang,
            versionIndex: langConfig.versionIndex,
            stdin: input || ''
        }, {
            headers: { 'Content-Type': 'application/json' },
            timeout: 15000
        });

        const result = response.data;

        // JDoodle response: { output, error, statusCodesExecutionSuccess, isCompiled }
        if (result.error) {
            // Runtime or compilation error
            res.json({
                success: false,
                output: '',
                error: result.error || result.output || 'Compilation/Runtime error',
            });
        } else {
            res.json({
                success: true,
                output: result.output || '',
                error: '',
            });
        }

    } catch (err) {
        console.error('Execution error:', err.response?.data || err.message);
        res.status(500).json({
            error: 'Code execution failed. Please check your code and try again.',
        });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
