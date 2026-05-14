# Implementation Plan: NexusAI learning ecosystem

## 1. Architectural Overview

NexusAI is designed as a high-performance, visually immersive AI engineering operating system. It combines advanced web capabilities (Next.js, WebGL via Three.js) with scalable cloud architecture.

### 1.1. Tech Stack
- **Frontend Core**: Next.js 14+ (App Router), TypeScript, React 18+
- **Styling & UI**: Tailwind CSS, Radix UI (via shadcn/ui), Framer Motion (animations)
- **Immersive Components**: Three.js & React Three Fiber (for 3D robotics simulations)
- **State Management**: Zustand (lightweight, transient UI state)
- **Rich Text & Visuals**: MDX for lessons, Monaco Editor for interactive playgrounds, Recharts for ML graphs
- **Backend & APIs**: Next.js API Routes / Edge Functions, Supabase (PostgreSQL + Realtime)
- **Database ORM**: Prisma ORM for type-safe schema and queries
- **Authentication**: NextAuth.js / Auth.js with GitHub/Google OAuth & Credentials
- **AI Layer**: OpenAI API + LangChain, vector embeddings for RAG (AI Mentor)

---

## 2. Folder Structure Planning

We maintain a modular, scalable folder structure:

```text
/c:/Users/RAGHAV/airead
├── app/                      # Next.js App Router pages & API routes
│   ├── (auth)/               # Auth group (login, register, profile)
│   ├── (dashboard)/          # Main Dashboard, Leaderboard, Streak Tracker
│   ├── courses/              # Core Tracks: AI, ML, Robotics
│   ├── simulator/            # 3D Robotics Playground
│   ├── playground/           # Python & ML Interactive Code Editor
│   ├── ai-mentor/            # Conversational Contextual Assistant
│   └── api/                  # Backend API endpoints (chat, run-code, etc.)
├── components/               # Reusable UI and Domain Components
│   ├── ui/                   # Design system primitives (buttons, cards, dialogs)
│   ├── layouts/              # Shared shells (Navbar, Sidebar)
│   ├── landing/              # Landing page micro-components & animations
│   ├── robotics/             # Three.js / R3F scenes & robot models
│   ├── visualization/        # Recharts and training charts
│   └── shared/               # Tooltips, Loaders, Glowing Effects
├── lib/                      # Core library wrappers (prisma, supabase, openai)
├── hooks/                    # Custom React hooks (auth, streak, editor)
├── store/                    # Zustand stores (userState, activeLessonStore)
├── prisma/                   # Prisma database schemas & migrations
├── content/                  # Markdown/MDX lesson data templates
├── styles/                   # Global CSS and Tailwind configuration
├── public/                   # Assets, 3D models, logos
└── types/                    # Global TypeScript interfaces
```

---

## 3. Database Schema Design (Prisma & Postgres)

A relational design is highly effective for tracks, lessons, user progression, streaks, and achievements.

- `User`: Stores user profile, XP, rank, and global configuration.
- `Course` & `Lesson`: Hierarchical tree for the learning tracks (AI, ML, Robotics).
- `Progress`: Many-to-many mapping of User to Lesson status.
- `Streak`: Tracks daily activity bursts, freezing mechanics, and historic milestones.
- `Quiz` & `QuizAttempt`: Tracks user answers and dynamic scoring for weak topic detection.
- `AIChatMessage`: Maintains history for context injection into the Mentor API.
- `ProjectSubmission`: Stores user project architectures and source code snippets.

---

## 4. Detailed Feature Implementation Strategy

### Phase 1: Base Infrastructure & Design System
- Initialize package metadata (`package.json`, `tsconfig.json`, `tailwind.config.js`).
- Set up absolute imports (`@/*`).
- Define visual theme: Dark cyberpunk, custom colors (Deep Black, Galactic Blue, Neon Purple, Cyber Yellow).
- Build the Core Glassmorphic & Holographic Card design systems using Tailwind and CSS filters.

### Phase 2: Authenticated Shell & Dynamic Landing Page
- Implement responsive layout shell with high-fidelity Sidebar & Top Navigation.
- Build Landing Page with a futuristic, simulated 3D grid and high-impact Framer Motion typography.

### Phase 3: Learning Engine & Adaptive Dashboard
- Create Course/Lesson listing architecture.
- Set up UI for Lesson Viewer with dual-pane layout: Interactive markdown (left) & Interactive Playground/Demo (right).
- Implement the Analytics & Streaks Dashboard with XP gain micro-animations.

### Phase 4: 3D Robotics Simulator
- Implement a 3D Canvas using React Three Fiber.
- Construct a modular "Autonomous Rover" model with sensor cones (represented by meshes and shaders).
- Create a "Lab Controls" console that sends instructions to the 3D model (e.g., "Move Forward", "Rotate").

### Phase 5: Python Playground & AI Mentor
- Set up the Monaco Editor for full syntax highlighting.
- Scaffold an AI Mentor component using streaming APIs and Markdown formatting for response bubbles.
- Write prompt templates for code explanation and debugging tasks.

---

## 5. Optimization & Security Strategies

- **Server Actions & Suspense**: Utilize Next.js server components for fast core content loads.
- **Route-Based Dynamic Imports**: Code-split heavy libraries like Monaco and React Three Fiber.
- **Content Caching**: Use Vercel Edge caching for lesson metadata while dynamic states (user progress) bypass cache.
- **AI Security**: Set limits on input token lengths and use rate limiting on Chat API to prevent DDoS or excessive API billing.

---

## 6. Setup Instructions for User

As we cannot automatically run system commands due to environment restrictions, I will provide all exact code files. The user will then need to execute:
1. `npm install` (to pull down Next.js, React Three Fiber, Tailwind, Prisma, Zustand, Framer Motion, Monaco)
2. `npx prisma db push` (to initialize the database)
3. `npm run dev` (to boot the local production-ready system)
