# StartupVerse Frontend

StartupVerse is now a frontend-only React application.

## Tech Stack

- HTML
- CSS
- JavaScript
- React
- Bootstrap

No Node.js backend/API server is required for app features.

## How Data Works

- Startup list data is seeded in browser localStorage on first load.
- New submissions are saved to localStorage.
- Favorites are saved to localStorage.

## Run Locally

1. Install dependencies

```bash
npm install
```

2. Start development server

```bash
npm run dev
```

3. Build production bundle

```bash
npm run build
```

## Notes

- The old backend folder has been removed.
- If you want to reset all startup and favorite data, clear localStorage in your browser.
