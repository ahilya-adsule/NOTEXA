<div align="center">

<img src="./client/public/notexa-icon-rounded.png" alt="NOTEXA Logo" width="110" />

# NOTEXA

**AI-Powered Smart Study Notes Generator**

[![GitHub](https://img.shields.io/badge/GitHub-ahilya--adsule-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/ahilya-adsule)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Ahilya_Adsule-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ahilya-adsule-301ab03b8)

Generate structured, exam-ready notes with Markdown, LaTeX math, Mermaid diagrams, interactive charts, and instant PDF export — powered by Google Gemini.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Gemini AI](https://img.shields.io/badge/Google-Gemini_AI-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![Razorpay](https://img.shields.io/badge/Razorpay-Payments-0C2451?style=for-the-badge&logo=razorpay&logoColor=white)](https://razorpay.com/)

[Features](#-features) • [Architecture](#-architecture) • [Tech Stack](#-tech-stack) • [Credit Plans](#-credit-plans) • [Project Structure](#-project-structure) • [Getting Started](#-getting-started) • [API Endpoints](#-api-endpoints) • [Deployment](#-deployment)

</div>

---

## ✨ Features

- **🤖 AI-Generated Notes** — Enter any topic along with your **class level** and **exam type** to generate tailored, structured study notes using Google Gemini with automatic model fallback and retry handling.
- **⚡ Revision Mode** — Toggle concise revision-focused notes for quick last-minute exam prep.
- **📐 Rich Formatting & Math** — Renders GitHub-Flavored Markdown (`remark-gfm`) and LaTeX equations (`remark-math` + `rehype-katex` + `katex`).
- **📊 Diagrams & Charts** — Optionally include **Mermaid** flowcharts/diagrams and **Recharts** data visualizations right inside your notes.
- **📄 Export to PDF** — Download your generated notes as clean, multi-page A4 PDFs powered by `html-to-image` and `jspdf`.
- **🔐 Google Authentication** — One-click Google Sign-In via Firebase Authentication with HTTP-only JWT session cookies.
- **🗂️ Notes History** — Automatically saves generated notes to MongoDB so you can revisit any past note anytime.
- **💳 Credit System & Payments** — Each note generation costs **10 credits**. Top up securely with **Razorpay** (Starter, Popular, and Pro Learner plans) with server-side HMAC-SHA256 signature verification (`crypto.timingSafeEqual`).

---

## 🏗️ Architecture

```mermaid
flowchart LR
    User([User])

    subgraph Client["Frontend: React + Vite (Render)"]
        UI["UI & Redux Toolkit"]
        Render["Mermaid, Recharts & PDF Export"]
    end

    subgraph Server["Backend: Node + Express (Render)"]
        Auth["Auth & User"]
        Notes["Notes & Gemini"]
        Pay["Payments"]
    end

    DB[("MongoDB")]
    Firebase["Firebase Auth"]
    Gemini["Google Gemini API"]
    Razorpay["Razorpay"]

    User --> UI
    UI --> Render
    UI -->|Google sign-in| Firebase
    UI -->|Checkout| Razorpay
    UI -->|HTTPS + JWT cookie| Server

    Auth --> DB
    Notes -->|Prompt| Gemini
    Notes -->|Save notes, deduct credits| DB
    Pay -->|Create order, verify signature| Razorpay
    Pay -->|Add credits| DB
```

---

## 🛠️ Tech Stack

### Frontend (`client/`)
- **Framework:** React 19, Vite 8
- **Styling:** Tailwind CSS 4, Framer Motion (`motion`), React Icons
- **State & Routing:** Redux Toolkit (`@reduxjs/toolkit`, `react-redux`), React Router DOM 7
- **Content Rendering:** `react-markdown`, `remark-gfm`, `remark-math`, `rehype-katex`, `katex`, `mermaid`, `recharts`
- **PDF Export:** `html-to-image`, `jspdf`
- **Auth & HTTP:** Firebase Auth (Google Sign-In), Axios

### Backend (`server/`)
- **Runtime & Framework:** Node.js, Express 5
- **Database:** MongoDB with Mongoose 9
- **Authentication:** JSON Web Tokens (`jsonwebtoken`), `cookie-parser`, CORS
- **AI Engine:** Google Gemini API (`generativelanguage.googleapis.com`)
- **Payments:** Razorpay SDK + Node `crypto` HMAC-SHA256 verification

---

## 💳 Credit Plans

| Plan | Price (INR) | Credits | Notes (10 credits each) |
| :--- | :---: | :---: | :---: |
| **Starter** | ₹100 | 50 | 5 notes |
| **Popular** | ₹200 | 120 | 12 notes |
| **Pro Learner** | ₹500 | 300 | 30 notes |

---

## 📁 Project Structure

```text
NOTEXA/
├── client/                         # React + Vite frontend
│   ├── public/
│   │   ├── notexa-icon-rounded.png # App logo & icon
│   │   └── favicon.svg
│   ├── src/
│   │   ├── assets/                 # Logos & hero illustrations
│   │   ├── components/             # Navbar, SideBar, TopicForm, FinalResult, MermaidSetup, RechartSetup, Footer
│   │   ├── pages/                  # HomePage, Auth, Notes, History, Pricing
│   │   ├── redux/                  # Redux store & userSlice
│   │   ├── services/               # Axios API helpers
│   │   ├── utils/                  # Firebase config & PDF export utility
│   │   └── App.jsx                 # Routes & serverUrl config
│   └── package.json
├── server/                         # Node.js + Express backend
│   ├── controllers/                # Auth, User, Notes, Generate, Payment
│   ├── middleware/                 # JWT auth middleware (isAuth)
│   ├── models/                     # User & Notes schemas
│   ├── routes/                     # Express route modules
│   ├── services/                   # Gemini AI service
│   ├── utils/                      # DB connection, JWT token, prompt builder
│   ├── index.js                    # Server entry point
│   └── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB Atlas](https://www.mongodb.com/atlas) (or local MongoDB)
- [Google Gemini API Key](https://ai.google.dev/)
- [Firebase Project](https://console.firebase.google.com/) with Google Sign-In enabled
- [Razorpay Account](https://razorpay.com/) (test or live keys)

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/NOTEXA.git
cd NOTEXA
```

### 2. Setup the Backend (`server/`)

```bash
cd server
npm install
```

Create a `server/.env` file:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
CLIENT_URL=http://localhost:5173
```

Start the server:

```bash
npm run dev
```

### 3. Setup the Frontend (`client/`)

Open a new terminal:

```bash
cd client
npm install
```

Create a `client/.env` file:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

> [!NOTE]
> For local development, update `serverUrl` in `client/src/App.jsx` to `http://localhost:5000` (and ensure `cors` origin in `server/index.js` allows `http://localhost:5173`).

Start the dev server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## 🔌 API Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :---: | :--- |
| `GET` | `/` | No | Health check |
| `POST` | `/api/auth/google` | No | Sign in / register with Google & set JWT cookie |
| `POST` | `/api/auth/logout` | No | Clear auth cookie |
| `GET` | `/api/user/current` | Yes | Get authenticated user profile & credits |
| `POST` | `/api/notes/generate-notes` | Yes | Generate AI notes via Gemini (costs 10 credits) |
| `GET` | `/api/notes/getnotes` | Yes | List all notes created by the user |
| `GET` | `/api/notes/:id` | Yes | Fetch a single note by ID |
| `POST` | `/api/create-order` | Yes | Create a Razorpay payment order |
| `POST` | `/api/verify-payment` | Yes | Verify payment signature & add credits |

---

## 🌐 Deployment

### Backend (Render Web Service)
- **Root Directory:** `server`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- Set all variables from `server/.env`, with `CLIENT_URL` pointing to your deployed frontend URL.

### Frontend (Render Static Site)
- **Root Directory:** `client`
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- Add `VITE_FIREBASE_API_KEY` and `VITE_RAZORPAY_KEY_ID` in Environment Variables.
- Add a **Redirect/Rewrite** rule: `/*` → `/index.html` (**Rewrite**) so React Router routes work on page refresh.
- Add your deployed frontend domain to **Firebase Console → Authentication → Settings → Authorized domains**.

---

## 📜 License

This project is licensed under the **ISC License**.

<div align="center">

Made with ❤️ for smarter studying — **NOTEXA**

</div>
