# Ravindi Sandali Perera — Professional Portfolio

**Live website:** [ravindi-professional-portfolio.vercel.app](https://ravindi-professional-portfolio.vercel.app)  
**GitHub:** [github.com/ravindi5387/MyPortfolio](https://github.com/ravindi5387/MyPortfolio)

## About

A responsive portfolio for Ravindi Sandali Perera, a Software Engineering undergraduate interested in software development, UI/UX design, artificial intelligence, and workflow automation. It introduces her background and skills, highlights selected projects, and provides contact and CV links.

## Features

- Responsive layout with light and dark themes
- Profile, About, skills, projects, experience, education, and contact sections
- Searchable project cards with category filtering and project details
- Project images, technology badges, and GitHub links where a repository is available
- Downloadable CV and contact form that opens an email draft
- Public GitHub repository data fetched without a private API token

## Featured project

**AI-Powered Telegram Chatbot Automation** — an n8n workflow connecting Telegram messages to an AI Agent using Groq and Simple Memory for contextual replies. The project card includes the supplied workflow screenshot and does not link to a repository or live demo.

## Technology

- React 19 and TypeScript
- Vite
- CSS
- Lucide icons
- Vercel

## Run locally

Requirements: Node.js 20 or later and npm.

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
```

Vite writes the static production site to `dist/`. The Vercel project uses `npm install`, `npm run build`, and `dist`.

## Project images

Project visuals are in `public/images/projects/`. The SPHEREx and Telegram workflow previews are based on supplied project screenshots; other project visuals are illustrative concepts. Replace concept images with real application screenshots when available.

## Security

Environment files, Vercel local configuration, dependencies, and build output are excluded through `.gitignore`. The site’s GitHub repository integration uses the public GitHub API and does not require a private token.
