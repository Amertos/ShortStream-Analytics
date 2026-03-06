<div align="center">

  <img src="public/assets/banner.png" alt="ShortStream Banner" width="100%" style="border-radius: 10px;" />

  # ShortStream Analytics
  
  **Next-Gen URL Shortening & Real-Time Analytics Platform**

  [![Netlify Status](https://api.netlify.com/api/v1/badges/b5ec4425-46aa-4648-831d-289528f8f262/deploy-status)](https://app.netlify.com/sites/shortstream/deploys)
  [![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

  <p align="center">
    <a href="#features">Features</a> •
    <a href="#architecture">Architecture</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#roadmap">Roadmap</a>
  </p>
</div>

---

## 🚀 Overview

**ShortStream** is not just another URL shortener. It is a high-performance **System Design Simulator** and Analytics Dashboard. While running entirely in the browser for demonstration purposes, it faithfully simulates a production-grade backend architecture involving **Redis Write-Through Caching**, **PostgreSQL Persistence**, and **Asynchronous Analytics Pipes**.

> "A masterclass in modern web architecture, visualized."

---

## ✨ Features

### ⚡ **Ultra-Low Latency Redirects**
Simulating a "Hot Path" architecture where 99% of read traffic hits the cache layer.
- **Cache Hit (Redis)**: <50ms latency (simulated)
- **Cache Miss (DB)**: ~800ms latency (simulated)

### 📊 **Real-Time Analytics**
Visualize your reach with stunning, interactive charts.
- **Click Velocity**: Track spikes in traffic instantly.
- **Device Breakdown**: Detailed user agent parsing.
- **Geolocation Estimates**: IP-based region tracking simulation.

### 🛡️ **Robust Validation**
Enterprise-grade URL validation logic.
- Support for `http`, `https`, and `localhost` for dev testing.
- Smart protocol appending (automatically adds `https://` if missing).
- Malicious pattern detection.

### 🧩 **Interactive Backend Inspector**
Unique "Glass Box" mode lets you see the code that *would* be running on the server.
- View actual **Prisma Schemas**.
- Inspect **Redis Controller** logic.
- Review **Docker Compose** configurations.

---

## 🏗️ Architecture

ShortStream simulates a dual-layer storage strategy maximizing read throughput.

```mermaid
graph TD
    User[User Clicks Link] -->|Get /:shortCode| API{API Gateway}
    API -->|1. Check Cache| Redis[(Redis Cache)]
    Redis -->|Hit| Redirect[Redirect 302]
    Redis -->|Miss| DB[(PostgreSQL DB)]
    DB -->|Found| CacheWrite[Write to Redis]
    CacheWrite --> Redirect
    Redirect -.->|Async| Analytics[Analytics Service]
    Analytics -->|Batch Write| DB
```

1.  **Read Path**: First lookup is always against the in-memory store.
2.  **Write Path**: New URLs are persisted to Disk (DB) immediately.
3.  **Analytics Path**: Decoupled from the critical request path to ensure zero latency penalty for users.

---

## 💻 Tech Stack

-   **Frontend**: React 19, TypeScript
-   **Styling**: Tailwind CSS, Lucide Icons
-   **Visualization**: Recharts
-   **Build Tool**: Vite
-   **Deployment**: Netlify

---

## 🛠️ Getting Started

### Prerequisites

-   Node.js 18+
-   npm 9+

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/shortstream-analytics.git
    cd shortstream-analytics
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start the development server**
    ```bash
    npm run dev
    ```

4.  **Open your browser**
    Navigate to `http://localhost:3000` to see the app in action.

---

## 📸 Screenshots

| Dashboard | Analytics |
|:---------:|:---------:|
| <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=500&q=80" alt="Dashboard Mockup" /> | <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=500&q=80" alt="Analytics Mockup" /> |

*(Note: Replace with actual application screenshots)*

---

<div align="center">
  <sub>Built with ❤️ by AMER. Distributed under the MIT License.</sub>
</div>
