# MekongGreen AI - Frontend Web Application

The modern client web application for **MekongGreen AI**, built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

---

## 🚀 Overview

The frontend serves as the public face of MekongGreen AI, featuring:
- **Hero & Value Proposition**: Engaging typography, gradient animations, and direct CTAs.
- **Service Catalog**: Dynamically loaded service cards with clean glassmorphic aesthetic.
- **Portfolio Showcase**: Interactive project filtering and detailed case studies at `/portfolio/[id]`.
- **Consultation Contact Form**: Integrated with Zod validation, React Hook Form, and React Toastify.
- **Theme & Design**: Dark-mode-first aesthetic with custom backdrop filters and modern micro-interactions.

---

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router, Turbopack)
- **UI Library**: React 19
- **Type Checking**: TypeScript 5
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Form Management**: React Hook Form
- **Schema Validation**: Zod
- **HTTP Client**: Axios
- **Notifications**: React Toastify

---

## 📦 Project Structure

```text
src/
├── app/
│   ├── layout.tsx                # Root layout with fonts, Navbar, Footer & BackgroundDecor
│   ├── page.tsx                  # Home landing page with Hero and Services
│   ├── not-found.tsx             # Custom 404 page
│   ├── globals.css               # Global styles, Tailwind directives, theme tokens
│   ├── about/
│   │   └── page.tsx              # Company story, mission, values, milestones & leadership team
│   ├── portfolio/
│   │   ├── page.tsx              # Portfolio catalog with category filter tabs
│   │   └── [id]/page.tsx         # Detailed project case study page
│   └── contact/
│       └── page.tsx              # Contact & consultation page with ContactForm
├── components/
│   ├── ContactForm/              # Lead capture form with real-time validation
│   ├── PortfolioGrid/            # Filterable grid of project case studies
│   ├── ProjectCard/              # Project card component
│   ├── ServiceCard/              # Service feature card component
│   ├── ServiceSection/           # Async service catalog section
│   ├── layout/                   # Navbar, Footer, Logo, BackgroundDecor
│   └── providers/                # ToastProvider configuration
├── services/api/
│   ├── httpClient.ts             # Axios client with centralized error parser
│   ├── serviceApi.ts             # Services API integration
│   ├── projectApi.ts             # Portfolio projects API integration
│   └── contactApi.ts             # Contact inquiry submission API
├── types/                        # TypeScript domain interfaces (IService, IProject, etc.)
└── utils/                        # Utility functions (cn helper, contact validation schema)
```

---

## ⚡ Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create `.env.local` if you need to point to a custom backend address:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8095
```

### 3. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the application.

### 4. Build for Production

```bash
npm run build
npm run start
```

---

## 🧪 Linting

```bash
npm run lint
```
