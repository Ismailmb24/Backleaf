# Backleaf

**Backleaf** is a lightweight Library Management System web app that digitizes core library operations.

## What it is

Backleaf is a single-page application for managing books, members, and loans. Librarians can catalog books, register members, track borrow/return activity with due dates, and view a dashboard overview — all in the browser with no backend required.

## What it does

- **Books:** Add, search, and delete books (title, author, ISBN, category, total copies)
- **Members:** Add, search, and delete members (name, email, phone)
- **Loans:** Record new loans, mark items as returned, track due dates and overdue items
- **Dashboard:** Overview of inventory, members, and active loans
- **Search:** Filter books and loans by title, author, ISBN, or member name
- **Navigation:** Client-side routing (Dashboard / Books / Members / Loans) with a responsive sidebar drawer

## Why it's important

- Replaces manual or paper-based tracking with a digital workflow
- Reduces administrative overhead and human error
- Makes book availability and overdue loans easy to monitor at a glance
- Runs entirely client-side — no server, database, or hosting costs

## Tech behind it

- **Vanilla JavaScript** (ES modules) with a custom MVC pattern
- **Tailwind CSS** via CDN for styling
- **Lucide** icons
- **localStorage** for data persistence (books, members, loans)
- **Custom History-API router** for client-side navigation
- **Zero build step** — just `index.html` opens in any modern browser

## Getting Started

Clone the repo and open `index.html` in a browser. No install or build step required.

```bash
git clone https://github.com/your-username/backleaf.git
cd backleaf
open index.html
```

## Project Structure

```
src/
  app.js          # App entry point, state & controller wiring
  router.js       # Client-side History API router
  repository.js   # localStorage-backed persistence layer
  models/         # LibraryModel, LoansModel, MembersModel (+ entity classes)
  views/          # BooksView, DashboardView, LoansView, MembersView
  controllers/    # BooksController, DashboardController, LoansController, MembersController
  components/     # metricCard.js
  utils.js        # ID generation helper
index.html        # Single HTML entry point
```

## Color Palette

Primary color: #06203B
Secondary color: #f3f1ee
Accent color: #FF5E32
