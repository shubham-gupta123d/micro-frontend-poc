# 🧩 Micro-Frontend Proof of Concept (POC)
### React 19 + Vite 7 + Module Federation

This project demonstrates a **micro-frontend architecture** using **React**, **Vite**, and **Module Federation**, where multiple independent React apps (Chat, Email) are integrated dynamically into a Host shell at runtime.

---

## 🚀 Overview

The goal of this POC is to:
- Demonstrate **independent development, build, and deployment** of multiple React apps.
- Share common components (like Header, Button, Theme) **without duplication**.
- Prove **runtime integration** using **Module Federation**.
- Enable **fast local dev** and **instant global deploy** via **Vercel**.

---

## 🛠️ Tools & Frameworks Used

| Tool / Framework | Purpose |
|------------------|----------|
| **React 19** | Component-based UI library for building modular frontends. |
| **Vite 7** | Ultra-fast build tool for React apps with hot module replacement. |
| **@originjs/vite-plugin-federation** | Enables Module Federation in Vite (dynamic micro-frontend loading). |
| **React Router DOM 7** | Handles navigation between micro-frontend views. |
| **Custom Events** | Lightweight communication between micro-frontends (no Redux needed). |
| **Vercel** | Simple and free hosting for each independent app (CDN + SSL). |

---

## 🧩 Project Structure

micro-frontend-poc/
├── host/ → Main shell app (container + shared UI)
├── chat/ → Chat micro-frontend (remote)
├── email/ → Email micro-frontend (remote)
└── README.md → Documentation file (this one)




---

## ⚙️ Setup & Run Locally

You’ll need **Node.js 18+** and **npm** installed.

### 1️ Clone the Repository
```bash
git clone https://github.com/yourusername/micro-frontend-poc.git
cd micro-frontend-poc

Install dependencies in each app folder:

cd host && npm install
cd ../chat && npm install
cd ../email && npm install



# Terminal 1
cd chat && npm run dev
# → http://127.0.0.1:5001

# Terminal 2
cd email && npm run dev
# → http://127.0.0.1:5002

# Terminal 3
cd host && npm run dev
# → http://127.0.0.1:5000

