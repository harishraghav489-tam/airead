# NexusAI: The Next-Generation Immersive Engineering OS

NexusAI is an elite, futuristic learning ecosystem engineered from the ground up to transform beginners into expert autonomous systems architects. By combining high-fidelity WebGL simulations, a persistent gamified engine, real-time compiler sandboxes, and an integrated AI Cognitive Mentor, users experience software engineering like an immersive operating system.

---

## ⚡ Key Modular Architectures

### 1. 🕹️ 3D Robotics Lab (`/simulator`)
- **Tech Stack**: React Three Fiber + Three.js.
- **Logic**: Real-time manual and automated thrust vectors passed to smooth `THREE.Vector3` linear interpolation hooks.
- **Visuals**: Holographic shader cones simulating active LiDAR telemetry, adaptive ambient/directional neon-lighting configurations.

### 2. 🧪 Neural Playground (`/playground`)
- **Tech Stack**: Monaco Editor + Standard Python Runtime Templates.
- **Logic**: Lightweight virtual sandbox capturing stdin stream buffers and rendering custom CLI tokens back into a simulated Linux tty terminal display.

### 3. 🎓 Deep Core Learning Tracks (`/courses`)
- **Logic**: Progress synchronization matrices stored securely in Postgres via Prisma ORM, rendering track difficulty nodes dynamically with visual locked-state flags.

### 4. 🧠 AI Cognitive Mentor (`/ai-mentor`)
- **Logic**: Simulated Context Injection pipeline. Easily hooks into OpenAI stream routers to process user queries regarding backprop vectors, kinematics, and matrix math.

---

## 🚀 Engineering Quickstart

To compile and run the application locally on your workstation, perform the following commands sequentially in your terminal shell:

### Step 1: Synchronize Core Dependencies
```bash
npm install
```
*(Pulls down modern libraries including Framer Motion, Radix UI, Three.js, Zustand, Monaco, and Tailwind CSS).*

### Step 2: Configure Matrix Environment
Rename `.env.example` to `.env` and update the configuration parameters:
```bash
mv .env.example .env
```
Fill in your Supabase Postgres `DATABASE_URL` and OpenAI credentials.

### Step 3: Initialize Relational Database Structures
Run the Prisma schema migration:
```bash
npx prisma db push
```
*(Automatically maps the relational models for Users, Lessons, and QuizAttempts onto your PostgreSQL instance).*

### Step 4: Boot Local Node Server
```bash
npm run dev
```
The application instance will initialize at [http://localhost:3000](http://localhost:3000).

---

## 🎨 Aesthetic Design Foundations

- **Palette**: #010204 (Cosmic Pitch), #00f3ff (Laser Cyan), #bc13fe (Tech Violet).
- **Components**: Glassmorphism layers (`backdrop-blur-xl` with low-alpha alpha borders).
- **Typography**: Specialized technical sub-headers with spacing expansions (`tracking-[0.2em]`).
