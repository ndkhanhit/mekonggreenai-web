# MekongGreen AI - Corporate Website & AI Platform

[![Next.js](https://img.shields.io/badge/Next.js-15.0-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.3.4-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16.0-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Redis](https://img.shields.io/badge/Redis-7.0-DC382D?style=for-the-badge&logo=redis&logoColor=white)](https://redis.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

Enterprise software and AI solutions website for **MekongGreen AI**. Built with modern architecture featuring **Next.js 15 (App Router)** on the frontend and **Spring Boot 3 + PostgreSQL + Redis** on the backend, styled with an immersive glassmorphism dark aesthetic.

---

## 📑 Table of Contents

- [Overview & Highlights](#-overview--highlights)
- [System Architecture & Tech Stack](#-system-architecture--tech-stack)
- [Key Features](#-key-features)
- [Project Directory Structure](#-project-directory-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [1. Infrastructure Setup (Docker Compose)](#1-infrastructure-setup-docker-compose)
  - [2. Backend Setup (Spring Boot)](#2-backend-setup-spring-boot)
  - [3. Frontend Setup (Next.js)](#3-frontend-setup-nextjs)
- [API Reference](#-api-reference)
- [Database Migrations](#-database-migrations)
- [Environment Variables](#-environment-variables)
- [Contributing & License](#-license)

---

## 🌟 Overview & Highlights

- **Corporate Showcase**: Highlights core services including AI Consulting, Cloud Native Engineering, IoT & Big Data, and Custom Enterprise Software.
- **Dynamic Portfolio**: Interactive project showcases with category filters, technology tags, measurable business impacts, and dedicated case-study detail pages.
- **Conversion-Optimized Contact Lead Capture**: Robust consultation inquiry form with client-side (Zod + React Hook Form) and server-side validation, database persistence, and toast feedback.
- **Ultra-Modern Glassmorphism UI**: Sleek dark theme with radiant gradient accents, backdrop blurs, and smooth Framer Motion micro-interactions.
- **Production-Ready Backend**: Spring Boot 3 with layered Clean Architecture, HikariCP connection pooling, Flyway database version control, and standardized RFC-compliant error responses.

---

## 🏗 System Architecture & Tech Stack

```mermaid
graph TD
    Client["Client Browser (Next.js 15 App)"]
    API["Spring Boot 3 REST API (:8095)"]
    DB[("PostgreSQL 16 (:5442)")]
    Cache[("Redis 7 (:6392)")]

    Client -->|Axios REST / JSON| API
    API -->|Spring Data JPA + HikariCP| DB
    API -->|Spring Data Redis| Cache
    Flyway["Flyway Migrations (V1..V5)"] -->|Schema & Seed Data| DB
```

### Frontend
- **Framework**: Next.js 15 (App Router, React 19)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4, Lucide React Icons
- **Animation**: Framer Motion
- **State & Form**: React Hook Form, Zod schema validation
- **HTTP Client**: Axios with interceptors and typed error models
- **Notifications**: React Toastify

### Backend
- **Framework**: Spring Boot 3.3.4 (Java 21)
- **Persistence**: Spring Data JPA, Hibernate, HikariCP
- **Database**: PostgreSQL 16
- **Caching**: Redis 7, Spring Cache abstraction
- **Database Migration**: Flyway (versioned migrations V1 to V5)
- **Validation**: Jakarta Validation API & Hibernate Validator
- **Security & Network**: Configurable CORS, unified `GlobalExceptionHandler`

### Infrastructure
- **Containerization**: Docker & Docker Compose (PostgreSQL 16 Alpine, Redis 7 Alpine with persistent volumes and health checks)

---

## ✨ Key Features

| Feature | Description | Status |
| :--- | :--- | :---: |
| **Hero & Navigation** | Dynamic hero section with Call-To-Actions, responsive navbar with blur backdrop | ✅ Ready |
| **About Us Page** | Company mission, vision, core values, milestones, and leadership team (`/about`) | ✅ Ready |
| **Services Grid** | Interactive cards fetching real-time service offerings from backend API | ✅ Ready |
| **Portfolio & Detail** | Filterable project showcase and deep-dive case study pages (`/portfolio/[id]`) | ✅ Ready |
| **Contact Inquiries** | Validated lead collection form storing submissions directly in PostgreSQL | ✅ Ready |
| **Error Handling** | Uniform API error responses (`ApiErrorBody`) and friendly user-facing messages | ✅ Ready |
| **Database Migrations** | Automatic Flyway migration pipeline seeding enterprise projects and services | ✅ Ready |

---

## 📂 Project Directory Structure

```text
mekonggreenai/
├── docker-compose.yml          # Container configuration for PostgreSQL & Redis
├── docs/                       # Project documentation & WBS tracking
│   ├── Tien_Do_Du_An_...xlsx
│   └── wbs.md
├── backend/                    # Spring Boot 3 REST API
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/company/
│       │   ├── config/         # CORS and application configurations
│       │   ├── controller/     # REST Endpoints (Service, Project, Contact)
│       │   ├── dto/            # Data Transfer Objects
│       │   ├── entity/         # JPA Entities (Service, Project, Contact)
│       │   ├── exception/      # Global exception handler & custom exceptions
│       │   ├── repository/     # Spring Data JPA repositories
│       │   └── service/        # Business logic services
│       └── resources/
│           ├── application.yml # Central backend configuration
│           └── db/migration/   # Flyway SQL migrations (V1 through V5)
└── frontend/                   # Next.js 15 Web Application
    ├── package.json
    ├── tsconfig.json
    ├── public/images/          # High-resolution project & leadership team imagery
    └── src/
        ├── app/                # Next.js App Router (Home, About, Portfolio, Contact)
        ├── components/         # Reusable UI components (Cards, Forms, Navbar, Footer)
        ├── services/api/       # Axios API client modules
        ├── types/              # TypeScript interface definitions
        └── utils/              # Tailwind merge & Zod validation schemas
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed locally:
- **Node.js**: `v20.x` or higher
- **Java Development Kit (JDK)**: `21`
- **Maven**: `3.9+` (or use the included wrapper)
- **Docker & Docker Compose**: latest desktop or CLI engine

---

### 1. Infrastructure Setup (Docker Compose)

Start the PostgreSQL database and Redis cache instances:

```bash
docker-compose up -d
```

Verify that the containers are healthy:
```bash
docker-compose ps
```
- **PostgreSQL**: `localhost:5442` (Database: `company_db`, User: `company`)
- **Redis**: `localhost:6392`

---

### 2. Backend Setup (Spring Boot)

Navigate to the `backend/` directory:

```bash
cd backend
```

Build and run the Spring Boot application:

```bash
mvn clean spring-boot:run
```

The backend server will automatically run Flyway migrations and start listening on:
👉 **`http://localhost:8095`**

---

### 3. Frontend Setup (Next.js)

Navigate to the `frontend/` directory in a new terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Launch the development server:

```bash
npm run dev
```

Open your browser at:
👉 **`http://localhost:3000`**

---

## 📡 API Reference

Base URL: `http://localhost:8095/api/v1`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/services` | List all active software and AI services |
| `GET` | `/projects` | Retrieve all portfolio projects with details |
| `GET` | `/projects/{id}` | Get detailed case study for a specific project |
| `POST` | `/contacts` | Submit a customer consultation inquiry |

### Example Contact Request:
```bash
curl -X POST http://localhost:8095/api/v1/contacts \
  -H "Content-Type: application/json" \
  -d '{
    "customer_name": "Nguyen Van A",
    "email": "vana@example.com",
    "phone": "0987654321",
    "requirements": "We need consultation on an enterprise AI system."
  }'
```

---

## 🗄 Database Migrations

Database evolution is managed via **Flyway**:

- `V1__Create_services_table.sql`: Creates core services definition table.
- `V2__Create_projects_table.sql`: Creates portfolio projects and technical metadata table.
- `V3__Create_contacts_table.sql`: Creates client consultation leads table.
- `V4__Add_results_to_projects.sql`: Adds measurable KPI/outcome metrics column to projects.
- `V5__Seed_sample_data.sql`: Seeds enterprise-grade software services and real-world case studies.

---

## ⚙️ Environment Variables

### Backend (`backend/src/main/resources/application.yml`)
| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `SERVER_PORT` | `8095` | HTTP port for the backend server |
| `DB_HOST` | `localhost` | PostgreSQL host |
| `DB_PORT` | `5442` | PostgreSQL port |
| `DB_NAME` | `company_db` | Database name |
| `DB_USERNAME` | `company` | Database user |
| `DB_PASSWORD` | `company_secret` | Database password |
| `REDIS_HOST` | `localhost` | Redis host |
| `REDIS_PORT` | `6392` | Redis port |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:3000,http://localhost:3010` | Allowed origins for CORS |

### Frontend (`frontend/.env.local` optional)
| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_API_BASE_URL` | `http://localhost:8095` | Base backend API URL |

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).  
Developed by **MekongGreen AI Team**.
