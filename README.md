# HNG14 Invoice App

A fully functional invoice management application built as part of the HNG14 frontend task.

---

## Live Demo

> https://hng14-invoice-app.vercel.app/

---

## Setup Instructions

### Prerequisites
- Node.js v18+
- npm v9+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/hng14-invoice-app.git
cd hng14-invoice-app

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for production

```bash
npm run build
npm run preview
```

### Linting

```bash
npx biome check .
npx biome check --write .
```

---

## Features

- Create, read, update, and delete invoices
- Save invoices as draft or send as pending
- Mark pending invoices as paid
- Filter invoices by status (draft, pending, paid)
- Toggle between light and dark mode
- Fully responsive layout (mobile, tablet, desktop)
- Form validation with inline error messages
- Confirmation modal before deletion
- Data persisted across sessions via LocalStorage
- Accessible keyboard navigation and focus management

---

## Architecture

### Tech Stack

| Tool | Purpose |
|---|---|
| React 19 | UI framework |
| TypeScript | Type safety |
| Vite | Build tool |
| React Router v7 | Client-side routing |
| CSS Modules | Scoped component styles |
| Tailwind CSS v4 | Utility base layer |
| Biome | Linting and formatting |
| Zod | Form validation |
| LocalStorage | Data persistence |

### Folder Structure
