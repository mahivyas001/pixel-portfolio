# 👾 Pixel Art Developer Portfolio

A free, lightweight, single-page pixel-art developer portfolio designed for modern web & mobile browsers. Built with pure HTML5, CSS3, and modern JavaScript—zero frameworks, zero external image files, and sub-second load times.

![Pixel Scene Preview](https://img.shields.io/badge/Style-Pixel%20Art%20Retro-ff8fb8?style=for-the-badge&logoColor=070b16)
![Vanilla JS](https://img.shields.io/badge/Stack-Plain%20HTML%2FCSS%2FJS-22d3ee?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-4ade80?style=for-the-badge)

---

## 🎨 Design & Features

- **Retro Cyberpunk Palette**:
  - Dark navy background (`#070b16`)
  - Elevated panels (`#0b1226`) with pixel borders (`#1f3a5c`)
  - Accents: Cyan (`#22d3ee`), Pink (`#ff8fb8`), Green (`#4ade80`), Gold (`#facc15`)
  - Typography: Google Fonts `Press Start 2P` for headings and `VT323` for body copy.
  - Pixel Perfection: `image-rendering: pixelated` across all canvas elements.
- **Procedural 320x180 Pixel Room Scene**:
  - Warm lamp glow, shelf with potted plant, pink speaker, and digital clock.
  - Pegboard with headphones and tools, plus a flickering pink neon cat sign.
  - White desk with drawer unit, ultrawide monitor with scrolling code lines & blinking cursor.
  - Laptop facing the viewer showing live code lines, and potted plant on the right edge.
  - Anime developer seen from behind in a dark chair, typing on the laptop with 500ms head-bobbing animation and floating pink music notes.
  - Full support for `prefers-reduced-motion`.
- **About Section**:
  - Green `> ABOUT` prompt with bio and metadata.
  - 120px pixel-art avatar with a 3px white border, featuring a front-facing anime girl with long straight black hair, pink headphones, and a violet eye highlight.
- **Projects Grid**:
  - 2-column responsive layout (1 column on mobile).
  - 100px mirrored 8x8 blue identicon procedurally generated from repo names.
  - Star counts, language badges, and direct links to GitHub repositories.
- **Signal Run (GitHub Contribution Canvas)**:
  - 53x7 grid of rounded contribution squares in dark-to-green hues.
  - Animated pixel runner with speed lines and a purple directional arrow looping across the graph.
  - Trail dimming effect (cells behind the runner dim to 30% opacity, cells ahead stay bright).
  - Minimalist layout focused solely on the contribution grid.

---

## 📁 File Structure

```text
pixel-portfolio/
├── index.html              # Clean, semantic single-page markup
├── style.css               # Pixel-art CSS, variables, scanlines & responsive rules
├── script.js               # Procedural canvases, CONFIG object, and API loader
├── data.json               # Pre-built GitHub contributions & project data cache
├── vercel.json             # Vercel deployment configuration
├── api/
│   └── github.js           # Serverless API endpoint (queries GitHub GraphQL with secret token)
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Action: scheduled data refresh & auto-deployment to Pages
└── README.md               # Documentation & setup instructions
```

---

## ⚙️ How to Customize `CONFIG`

Open [`script.js`](./script.js) and update the `CONFIG` object at the top:

```javascript
const CONFIG = {
  name: 'Your Name',
  username: 'your-username',
  role: 'Full-Stack Developer, AI/ML',
  location: 'Bhubaneswar, India',
  bio: 'Building things that learn, and shipping them to the web.',
  followers: 0,
  repos: 13,
  projects: [
    {
      name: 'code-review-agent',
      description: 'Autonomous AI Code Review & Bug-Fixing Agent pairing ReAct reasoning with AST parsing.',
      stars: 0,
      language: 'Python',
      color: '#3572A5',
      url: 'https://github.com/your-username/code-review-agent'
    }
    // Add additional projects as desired...
  ]
};
```

---

## 🔒 Secret Token Handling (Zero Exposure in Client Code)

No GitHub Personal Access Token is ever exposed in frontend client code. Two zero-leak options are built in:

### Option A: GitHub Actions (Default for GitHub Pages)
- The workflow [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) uses the automatic, built-in `${{ secrets.GITHUB_TOKEN }}` provided by GitHub Actions.
- You do **not** need to generate or configure any external token—it runs automatically on every push and daily via cron schedule to write an updated `data.json`.
- *(Optional)* If you want to include private repository contributions in your graph:
  1. Generate a Personal Access Token (PAT) with `read:user` and `repo` scope at [github.com/settings/tokens](https://github.com/settings/tokens).
  2. In your repo, go to **Settings** → **Secrets and variables** → **Actions**.
  3. Create a secret named `GH_PAT` with your token value.

### Option B: Vercel Serverless Function (`/api/github.js`)
- The serverless function runs securely on Vercel's backend edge.
- Set an Environment Variable in your Vercel Project Dashboard:
  - Key: `GITHUB_TOKEN`
  - Value: `ghp_yourPersonalAccessToken`
- The client script calls `/api/github`, which securely talks to GitHub GraphQL and returns sanitized data.

---

## 🚀 Deployment

### Free Deployment on GitHub Pages (Automated)

1. Push this repository to GitHub:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial commit of pixel developer portfolio"
   gh repo create pixel-portfolio --public --source=. --push
   ```
2. Enable GitHub Pages in your repo settings:
   - Navigate to **Settings** → **Pages**.
   - Under **Build and deployment** → **Source**, select **GitHub Actions**.
3. The workflow runs and deploys your site to:
   `https://<username>.github.io/pixel-portfolio/`

### Free Deployment on Vercel (1-Click)

1. Go to [vercel.com/new](https://vercel.com/new).
2. Select your `pixel-portfolio` repository and click **Deploy**.
3. Under **Environment Variables**, add `GITHUB_TOKEN` (optional for private data).
4. Vercel provides a custom domain such as `https://pixel-portfolio.vercel.app`.

---

## 📄 License

MIT License © 2026 Mahi Vyas
