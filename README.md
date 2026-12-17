# JobTrack

A job application tracker with a drag-and-drop Kanban board, stats dashboard, search and filters, and a cream/dark theme toggle.

**Tech:** React 18, Vite, Tailwind CSS, Context API + useReducer, custom hooks, localStorage.

## Features
- Drag and drop cards between Wishlist, Applied, Interview, Offer and Rejected
- Add, edit and delete applications
- Search by company or role, filter by Service / Product / Startup
- Stats: totals, interview response rate, per-stage bar chart
- Theme toggle (CSS variables), data saved in the browser

## Run locally
```bash
npm install
npm run dev
```

## Project structure
```
src/
  components/   Stats, JobCard, Column, JobModal
  context/      JobsContext (reducer + provider)
  hooks/        useLocalStorage
  App.jsx  main.jsx  constants.js  index.css
```
