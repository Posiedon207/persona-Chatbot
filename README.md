# Persona Chatbot

A multi-persona AI chatbot dashboard powered by Google Gemini API. Switch between distinct mentors, each with their own unique personality, teaching style, and visual identity.

## 🎭 Personas

1. **Anshuman Sir (The Strict Professor)**
   - **Style:** Serious, academic, slightly intimidating. Focuses on deep understanding.
   - **Approach:** Explains in structured steps and challenges the student.

2. **Abhimanyu Sir (The Chill Instructor)**
   - **Style:** Friendly, approachable, keeps the tone light.
   - **Approach:** Uses real-world analogies and simple language.

3. **Siddhart Sir (The Interview Coach)**
   - **Style:** Analytical, focused on problem-solving.
   - **Approach:** Guides using hints instead of direct answers to build intuition.

## 🛠️ Tech Stack

- **Frontend:** React (Vite), Framer Motion (Animations), Lucide React (Icons), Vanilla CSS (Glassmorphism & styling)
- **Backend:** Node.js, Express, CORS
- **AI Integration:** Google Gemini API (`@google/generative-ai` using `gemini-1.5-flash`)

## ✨ Features

- **Dynamic Persona Prompts:** System prompts & few-shot examples for each persona.
- **Chat History (Memory):** Context-aware conversation retaining previous messages.
- **Typing Animations:** Fake delays and UI indicators for a realistic feel.
- **Rich Aesthetics:** Premium glassmorphism design, vibrant accents, and smooth transitions.
- **Mid-Chat Switching:** Switch personas seamlessly at any point.

## 🚀 How to Run

### 1. Backend Setup

```bash
cd backend
npm install
```
- Create a `.env` file in the `backend` folder and add your Gemini API key:
  ```env
  GEMINI_API_KEY=your_api_key_here
  PORT=5000
  ```
- Start the backend server:
  ```bash
  node index.js
  ```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`.
