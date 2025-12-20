# Cartel Pirogue - AI Museum Guide

## 📖 About
**Cartel Pirogue** is an interactive, AI-powered digital exhibit guide designed for the **Musée du Quai Branly**. It specifically enhances the visitor experience for the **Yami (Tao) Canoe Model** ("peikavangan"), an artifact from Taiwan.

Unlike traditional static placards, this project features a **conversational AI agent** that acts as a virtual museum guide. Visitors can ask questions naturally in French or Traditional Chinese and receive accurate, culturally rich explanations about the canoe's history, construction, and the Yami people's maritime traditions.

## ✨ Features
- **Interactive Chat Interface**: A clean, glassmorphism-styled chat UI integrated directly into the exhibit page.
- **AI-Powered Responses**: Uses **GPT-4o-mini** to provide dynamic, context-aware answers based on curated ethnographic data.
- **Multi-Language Support**: Automatically detects and responds in the user's language (Français / 正體中文).
- **Suggestion Chips**: Quick-start questions to help visitors explore key topics (Origin, Usage, Material).
- **Secure Architecture**: API keys are protected using a serverless backend proxy, ensuring security even on public deployments.

## 🛠️ Tech Stack
- **Frontend**: HTML5, CSS3 (Glassmorphism), Vanilla JavaScript (ES6 Modules).
- **Backend / Security**: **Cloudflare Workers** (Serverless Proxy) to securely handle OpenAI API requests.
- **AI Model**: OpenAI **GPT-4o-mini**.
- **Hosting**: GitHub Pages.

## 🚀 How it Works
1. **Frontend**: The static site is hosted on GitHub Pages. When a user asks a question, `main.js` sends the request to the secure backend.
2. **Backend Proxy**: A Cloudflare Worker intercepts the request, attaches the private `OPENAI_API_KEY`, and forwards it to OpenAI.
3. **Response**: The AI generates a response based on the "System Prompt" containing detailed exhibit information, which is then streamed back to the user.

## 📂 Project Structure
```
Cartel_Pirogue/
├── index.html      # Main entry point
├── style.css       # Styling (Animations, Ocean background, Chat UI)
├── main.js         # Frontend logic & API communication
├── images/         # Asset folder (Canoe images, icons)
└── README.md       # Project documentation
```

## 🔒 Security Note
This project uses a **Backend-for-Frontend (BFF)** pattern. The OpenAI API Key is **never** exposed in the client-side code. All API calls are routed through a secured Cloudflare Worker.

---
*Created by [Campbell730233]*
