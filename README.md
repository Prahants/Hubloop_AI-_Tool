# 🧠 AI Text Summarizer

A simple full-stack AI tool that takes raw text input, generates a concise summary, extracts key points, and identifies the overall tone — all in a structured format.

---

## 🚀 Why this project?

Recruiters and ATS systems process large volumes of text (resumes, job descriptions, documents). Manually understanding and optimizing content is time-consuming.

This tool helps by:
- Quickly summarizing long text
- Highlighting important points
- Giving a structured output that can be easily used or improved further

It demonstrates how AI can be used to **process, structure, and enhance textual data efficiently**.

---

## ⚙️ Features

- 📝 Input any text
- ⚡ Generate:
  - Summary (concise paragraph)
  - Key Points (bullet format)
  - Tone (positive / neutral / negative)
- 📋 Copy output easily
- ⏳ Loading state for better UX
- 💡 Clean and minimal UI

---

## 🛠️ Tech Stack

**Frontend:**
- React (Vite)
- Tailwind CSS

**Backend:**
- Node.js
- Express

**AI Layer:**
- OpenRouter (OpenAI-compatible API)
- Models used: `openai/gpt-4o-mini` (configurable)

---

## 🧠 How it works

1. **User enters text** in the UI.
2. **Request is sent** to the Node.js/Express backend API.
3. **Backend calls OpenRouter** with a structured prompt designed to force a JSON response.
4. **AI processes the text** and returns a strictly formatted JSON object containing the summary, key points, and tone.
5. **Backend forwards the structured data** back to the React frontend.
6. **UI displays the results** instantly with options to copy to clipboard for further use.

---

## 🛠️ Getting Started

### 1. Clone the repository
```bash
git clone <repository-url>
cd ai-summarizer
```

### 2. Setup the Backend
Navigate to the `server` directory, install dependencies, and configure environment variables.
```bash
cd server
npm install
cp .env.example .env
```
Edit `.env` and add your `OPENROUTER_API_KEY`.

Start the server:
```bash
node index.js
```

### 3. Setup the Frontend
Open a new terminal, navigate to the `client` directory, and install dependencies.
```bash
cd client
npm install
npm run dev
```

The app will be running at [http://localhost:5173](http://localhost:5173).

---

## 🌐 Deployment

This project is configured for easy deployment using **Render** (Backend) and **Vercel** (Frontend).

### 1. Deploy the Backend (Node.js) to Render

- Create a new **Web Service** on [Render](https://render.com/).
- Connect this repository.
- **Root Directory**: `server`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Environment Variables**:
  - `PORT`: `5000`
  - `OPENROUTER_API_KEY`: `your_api_key_here`

### 2. Deploy the Frontend (React/Vite) to Vercel

- Create a new project on [Vercel](https://vercel.com/).
- Connect this repository.
- **Root Directory**: `client`
- **Framework Preset**: `Vite`
- **Environment Variables**:
  - `VITE_API_BASE_URL`: `https://your-backend-url.onrender.com` (use your Render deployment URL)

---

## 📖 License

This project is open-source and available under the [MIT License](LICENSE).
