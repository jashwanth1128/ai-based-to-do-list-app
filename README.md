# 🤖 AI-Based To-Do List App

A smart, AI-powered Progressive Web App (PWA) built with React + Vite — installable on your phone for free!

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)
![PWA](https://img.shields.io/badge/PWA-Ready-5A0FC8?logo=pwa)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)

## ✨ Features

### 🤖 AI-Powered (100% Free, No API Key Needed)
- **Smart Priority Detection** — Automatically detects task priority from keywords (urgent, asap, critical → High)
- **Auto Category Detection** — Classifies tasks into Work, Personal, Shopping, Learning, Finance, Health
- **Smart Due Date Parsing** — Understands "today", "tomorrow", "next week", "in 3 days", weekday names
- **AI Insights Panel** — Real-time productivity tips and overdue task warnings
- **Productivity Score** — Tracks your completion rate with visual analytics

### 📋 Task Management
- ✅ Add, Edit, Delete tasks
- ✅ Mark complete/incomplete
- ✅ Drag & Drop reordering
- ✅ Categories & Tags
- ✅ Priority levels (High 🔴, Medium 🟡, Low 🟢)
- ✅ Due dates with overdue detection
- ✅ Full-text search
- ✅ Filter by category, priority, status
- ✅ Sort by due date, priority, or creation time
- ✅ Clear completed tasks

### 📱 Mobile PWA
- ✅ Install on your phone (Android/iOS)
- ✅ Works offline (Service Worker)
- ✅ Mobile-first responsive design
- ✅ Dark/Light mode toggle
- ✅ Smooth animations

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 📦 Deploy to Vercel (Free)

### Option 1: Vercel CLI
```bash
npm install -g vercel
vercel --prod
```

### Option 2: Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project" → Import from GitHub
3. Select this repository
4. Click Deploy — done! 🎉

## 📱 Install on Phone

After deploying:
1. Open the deployed URL in Chrome (Android) or Safari (iOS)
2. **Android**: Tap the "Add to Home Screen" banner or Menu → Install App
3. **iOS**: Tap Share → "Add to Home Screen"

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI Framework |
| Vite 5 | Build Tool |
| vite-plugin-pwa | PWA / Service Worker |
| @hello-pangea/dnd | Drag & Drop |
| date-fns | Date formatting |
| react-icons | Icons |
| LocalStorage | Data persistence |

## 📂 Project Structure

```
src/
├── components/
│   ├── Header.jsx        # Search + settings
│   ├── StatsBar.jsx      # Task statistics
│   ├── AIInsightPanel.jsx # AI suggestions
│   ├── FilterBar.jsx     # Filters + sorting
│   ├── TaskList.jsx      # Drag & drop list
│   ├── TaskCard.jsx      # Individual task
│   └── AddTaskModal.jsx  # Add/edit form
├── hooks/
│   └── useTasks.js       # Task state management
├── utils/
│   ├── aiEngine.js       # AI logic (free, no API)
│   └── storage.js        # LocalStorage helpers
├── App.jsx               # Main component
└── index.css             # All styles
```

## 🔮 AI Engine (No Cost!)

The AI features use rule-based keyword matching — completely free, no OpenAI API or any paid service needed:

- Priority keywords: `urgent`, `asap`, `critical`, `deadline` → **High Priority**
- Category detection: `meeting`, `email`, `report` → **Work** | `buy`, `shop` → **Shopping**
- Date parsing: `tomorrow`, `next week`, `in 3 days`, `friday` → auto-sets due date

---

Made with ❤️ by jashwanth1128
