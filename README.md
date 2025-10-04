# Pro Golfer Gear

A Next.js 14 application for professional golf equipment and gear reviews.

## Features

- **Next.js 14** with App Router and TypeScript
- **TailwindCSS** for styling
- **Prisma** ORM with SQLite database
- **ESLint + Prettier** for code quality
- **Responsive design** with clean navbar and container layout

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd pro-gear-witb
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env
```

4. Generate Prisma client:

```bash
npm run db:generate
```

5. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors automatically
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema changes to database
- `npm run db:migrate` - Create and run database migrations

## Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
└── components/
    └── Navbar.tsx
```

## Environment Variables

- `DATABASE_URL` - Prisma database connection string
- `NEXT_PUBLIC_SITE_NAME` - Site name displayed in the navbar

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Database**: SQLite with Prisma ORM
- **Code Quality**: ESLint + Prettier
