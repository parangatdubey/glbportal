# GLB Portal

A static React portal for GL Bajaj placement preparation and GATE study resources.

Live site: `https://parangatdubey.github.io/glbportal/`

## Overview

This project is a Vite + React single-page application styled with Tailwind CSS. It provides:

- student and admin authentication flows
- profile setup for users
- placement preparation resource categories
- GATE subject-wise resource sections
- admin upload and admin-promotion tools
- Firebase Authentication and Firestore-backed data storage

## Tech Stack

- React 19
- Vite 7
- Tailwind CSS 3
- Firebase Auth
- Firestore
- Lucide React

## Project Structure

```text
glb-portal/
|- public/
|- src/
|  |- assets/
|  |- App.jsx
|  |- App.css
|  |- index.css
|  `- main.jsx
|- .github/workflows/deploy.yml
|- index.html
|- package.json
|- tailwind.config.js
`- vite.config.js
```

## Local Development

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment

This repo is configured for GitHub Pages deployment through GitHub Actions.

- workflow file: `.github/workflows/deploy.yml`
- Vite base path: `/glbportal/`
- deploys automatically on pushes to `main`

## Firebase Notes

The app currently initializes Firebase directly inside `src/App.jsx` and reads/writes data from Firestore collections used for:

- accounts
- profiles
- materials

For a cleaner production setup, Firebase config and environment-specific values can later be moved into environment variables or a separate config module.

## Scripts

- `npm run dev` - start development server
- `npm run build` - create production build
- `npm run preview` - preview built app
- `npm run lint` - run ESLint

## Status

This is a frontend-heavy static site hosted on GitHub Pages, with Firebase used as the backend service for auth and data.
