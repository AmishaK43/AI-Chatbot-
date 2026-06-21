# Terminal-Based AI Chat System using Groq & Gemini

## Objective
A terminal-based AI chatbot that can communicate with both Groq and Gemini models with model switching and automatic fallback support.

---

## Features
- Terminal chat interface
- Groq integration
- Gemini integration
- Runtime model switching
- Automatic fallback between Groq and Gemini
- Error handling
- `/help`, `/clear`, `/exit` commands

---

## Project Structure

project/
├── services/
│   ├── groq.js
│   └── gemini.js
│
├── utils/
│   └── fallback.js
│
├── index.js
├── .env
├── .gitignore
├── package.json
└── README.md

---

## Installation

1. Clone the repository
2. Install dependencies

```bash
npm install