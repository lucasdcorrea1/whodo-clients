# whodo-clients

[![Next.js](https://img.shields.io/badge/Next.js-14-000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

Public-facing client web app for the **Whodo / Brillify** platform — landing, marketing pages, plan/subscription flows, and the authenticated dashboard area. Built with Next.js App Router, TypeScript, and Tailwind CSS.

> Part of the [Whodo](https://whodo.com.br/) product family. Package name in `package.json` is `Brillify` (v3) — the same client app serves both Whodo and Brillify branding.

## Routes

The app uses the Next.js App Router. Top-level segments under `app/`:

| Route          | Purpose                                          |
| -------------- | ------------------------------------------------ |
| `landing`      | Marketing landing                                |
| `about`        | About / company information                      |
| `blog`         | Blog                                             |
| `careers`      | Careers / hiring                                 |
| `solutions`    | Product solutions / verticals                    |
| `consultoria` / `consultorias` | Consultancy pages              |
| `support`      | Customer support                                 |
| `plan` / `subscription` / `subscriptions` / `assinaturas` | Pricing and subscription flows |
| `orders`       | Order management                                 |
| `profile`      | User profile                                     |
| `dashboard`    | Authenticated dashboard area                     |

## Tech stack

| Layer            | Tool                                                     |
| ---------------- | -------------------------------------------------------- |
| Framework        | Next.js 14 (App Router)                                  |
| Language         | TypeScript 5                                             |
| UI library       | React 18                                                 |
| Styling          | Tailwind CSS + PostCSS                                   |
| Linting          | ESLint                                                   |

## Project structure

```
.
├── app/                # Next.js App Router (routes + layouts)
├── animations/         # Lottie / motion assets
├── components/         # Reusable UI components
├── constants/          # Shared constants
├── contexts/           # React Context providers
├── data/               # Static seed data
├── public/             # Static assets (images, icons)
├── services/           # API clients
├── types/              # TypeScript types
├── utils/              # Helper functions
├── next.config.js      # Next.js configuration
├── tailwind.config.ts  # Tailwind configuration
└── tsconfig.json       # TypeScript configuration
```

## Requirements

- [Node.js](https://nodejs.org/) **18+** (LTS)
- A package manager: `npm`, `pnpm`, or `yarn`

## Getting started

```bash
git clone https://github.com/lucasdcorrea1/whodo-clients.git
cd whodo-clients
npm install
npm run dev
```

The dev server runs on [http://localhost:3000](http://localhost:3000).

## Environment variables

Create a `.env.local` at the project root (git-ignored):

```env
NEXT_PUBLIC_API_URL=https://api.example.com
```

## Available scripts

| Script             | What it does                                  |
| ------------------ | --------------------------------------------- |
| `npm run dev`      | Starts Next.js in development mode.           |
| `npm run build`    | Installs deps and builds the production bundle. |
| `npm start`        | Starts the production server (port from `$PORT`). |
| `npm run lint`     | Runs `next lint`.                             |

## Author

**Lucas Damas Correa**
- GitHub: [@lucasdcorrea1](https://github.com/lucasdcorrea1)
- LinkedIn: [lucas-damas](https://www.linkedin.com/in/lucas-damas/)
