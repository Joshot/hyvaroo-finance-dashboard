# Hyvaroo Finance Dashboard

> A premium fintech analytics dashboard built as a portfolio showcase by **Hyvaroo Labs**.

![Dashboard Preview](https://img.shields.io/badge/Status-Live-22C55E?style=flat-square) ![React](https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react) ![Vite](https://img.shields.io/badge/Vite-5-646cff?style=flat-square&logo=vite) ![TailwindCSS](https://img.shields.io/badge/Tailwind-3-06b6d4?style=flat-square&logo=tailwindcss)

## Overview

Hyvaroo Finance Dashboard is a high-end SaaS-style financial analytics UI built to demonstrate Hyvaroo Labs' capability to deliver enterprise-grade web products. It simulates a real fintech platform using browser `localStorage` — no backend required.

## Features

- **Dashboard Overview** — Revenue, Growth %, Active Users, Transaction count with animated counters
- **Revenue Chart** — Area chart showing revenue over the last 7 months (Recharts)
- **Transaction Volume** — Bar chart with highlighted peak days
- **Full Transactions Table** — Sortable, deletable, with status badges
- **Add Transaction Modal** — Form with live localStorage persistence
- **Analytics Page** — Success rate, avg ticket, category breakdown with progress bars
- **Settings Page** — Company profile, reset/clear data controls
- **Notifications Panel** — Dropdown with dummy alerts
- **Dark / Light Mode** — Fully togglable, persists on body class
- **Fully Responsive** — Mobile sidebar, adaptive grid layouts

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 5 | Build tool |
| TailwindCSS 3 | Styling |
| Recharts | Charts |
| Lucide React | Icons |
| localStorage | Data persistence |

## Getting Started

```bash
# Clone
git clone https://github.com/Joshot/hyvaroo-finance-dashboard.git
cd hyvaroo-finance-dashboard

# Install
npm install

# Dev server
npm run dev

# Build
npm run build
```

## Design System

- **Primary:** Deep Navy `#0B0F1A`
- **Accent:** Blue → Indigo gradient `#3B82F6 → #6366F1`
- **Success:** `#22C55E` | **Danger:** `#EF4444`
- **Font:** Inter (Google Fonts)

## License

MIT — built with precision by [Hyvaroo Labs](https://hyvaroolabs.com)
