# Mohamed Suhail — Professional Portfolio

A clean, responsive React + TypeScript portfolio built with Vite.

## Requirements
- Node.js 20.19+ or 22.12+ (recommended current LTS)
- npm

## Run locally
1. Extract this ZIP.
2. Open the extracted `mohamed-suhail-portfolio` folder in VS Code.
3. Open a terminal in that folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Build check

```bash
npm run build
npm run preview
```

## Before publishing
Edit `src/App.tsx`:
- Replace `ADD_YOUR_EMAIL_HERE` with your real email address.
- Replace the LinkedIn and GitHub placeholder URLs with your profiles.
- Add a resume PDF to `public/` and add a download link only after the final resume is approved.
- Confirm every project responsibility reflects your actual contribution.
- Do not add confidential client names, internal URLs, credentials, screenshots, database records or proprietary source code.

## Deploy to Vercel
1. Create a GitHub repository and push this project.
2. Sign in to Vercel using GitHub.
3. Choose **Add New → Project** and import the repository.
4. Framework preset: Vite (normally detected automatically).
5. Build command: `npm run build`; output directory: `dist`.
6. Click Deploy. Vercel will provide a public `*.vercel.app` URL.
7. Open the URL on desktop and mobile and test every link.

This project is a frontend-only portfolio; it does not require a backend server or database.
