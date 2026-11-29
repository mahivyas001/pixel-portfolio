/**
 * Pixel Art Developer Portfolio
 * Plain HTML/CSS/JS - Zero Frameworks
 */

// CONFIG: Default profile details & fallback data
const CONFIG = {
  name: 'Mahi Vyas',
  username: 'mahivyas001',
  role: 'Full-Stack Developer, AI/ML',
  location: 'Bhubaneswar, India',
  bio: 'Building things that learn, and shipping them to the web. Specialized in Autonomous AI Agents, Code Analysis & Full-Stack Systems.',
  followers: 0,
  repos: 13,
  projects: [
    {
      name: 'code-review-agent',
      description: 'Autonomous AI Code Review & Bug-Fixing Agent pairing ReAct reasoning with AST parsing.',
      stars: 0,
      language: 'Python',
      color: '#3572A5',
      url: 'https://github.com/mahivyas001/code-review-agent'
    },
    {
      name: 'diffsmith',
      description: 'AI Patch Security & Prompt-Injection Audit CLI for AI-generated code patches.',
      stars: 0,
      language: 'Python',
      color: '#3572A5',
      url: 'https://github.com/mahivyas001/diffsmith'
    },
    {
      name: 'FinCue',
      description: 'Personal finance analytics and tracking engine with FastAPI.',
      stars: 0,
      language: 'Python',
      color: '#3572A5',
      url: 'https://github.com/mahivyas001/FinCue'
    },
    {
      name: 'K1000',
      description: 'High-performance TypeScript & developer tooling suite.',
      stars: 0,
      language: 'TypeScript',
      color: '#3178c6',
      url: 'https://github.com/mahivyas001/K1000'
    }
  ]
};

const $ = id => document.getElementById(id);

// Deterministic Pseudo-Random Number Generator
const createRNG = s => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;

// String hash for identicon generation
function hashString(str) {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

// Check for reduced motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ==========================================================================
   Section 1: Header & Static Bindings
   ========================================================================== */
$('hi').textContent = "Hi, I'm " + CONFIG.name;
$('role').textContent = CONFIG.role + ' · building things that learn';
$('rt').textContent = 'SIGNAL RUN · @' + CONFIG.username.toUpperCase();
$('abn').textContent = CONFIG.name;
$('abb').textContent = CONFIG.bio;
$('abm').textContent = `${CONFIG.location} · ${CONFIG.followers} followers · ${CONFIG.repos} repositories`;

/* ==========================================================================
   Section 2: Procedural Pixel Room Scene (320x180 Canvas)
   ========================================================================== */
const sceneCanvas = $('scene');
const sCtx = sceneCanvas.getContext('2d');
const drawPixelRect = (x, y, w, h, fill) => {
  sCtx.fillStyle = fill;
  sCtx.fillRect(x | 0, y | 0, w, h);
};

// Pre-generated code line patterns for the ultrawide monitor
const codeRng = createRNG(42);
const codeLines = [...Array(24)].map(() => ({
  offset: (codeRng() * 3 | 0) * 3,
  width: 6 + (codeRng() * 22 | 0),
  color: ['#ff7aa8', '#4ade80', '#22d3ee', '#e6edf3'][codeRng() * 4 | 0]
}));

function drawScene(timestamp) {
  const t = prefersReducedMotion ? 0 : timestamp;

  // Background walls
  drawPixelRect(0, 0, 320, 180, '#16203a');
  drawPixelRect(0, 0, 320, 60, '#1a2748');

  // Warm lamp glow at the top left
  const lampGlow = sCtx.createRadialGradient(58, 40, 2, 58, 40, 92);
  lampGlow.addColorStop(0, 'rgba(255, 210, 122, 0.45)');
  lampGlow.addColorStop(1, 'rgba(22, 32, 58, 0)');
  sCtx.fillStyle = lampGlow;
  sCtx.fillRect(0, 0, 320, 180);

  // Shelf with plant, pink speaker, and digital clock
  // Shelf plank
  drawPixelRect(14, 40, 92, 3, '#e8e2d8');
  // Small plant on shelf
  drawPixelRect(22, 30, 8, 10, '#d6a086'); // pot
  drawPixelRect(20, 22, 4, 8, '#4ade80');
  drawPixelRect(26, 18, 4, 12, '#22c55e');
  drawPixelRect(30, 24, 4, 6, '#4ade80');
  drawPixelRect(18, 30, 3, 12, '#22c55e');
  // Pink speaker
  drawPixelRect(44, 30, 12, 10, '#ff8fb8');
  drawPixelRect(48, 34, 4, 4, '#c0678a');
  // Digital clock (showing 00:42 / yellow digits)
  drawPixelRect(66, 32, 18, 8, '#2a2a3a');
  drawPixelRect(69, 34, 3, 4, '#fbbf24');
  drawPixelRect(74, 34, 3, 4, '#fbbf24');
  drawPixelRect(79, 34, 3, 4, '#fbbf24');
  // Lamp fixture top left
  drawPixelRect(92, 28, 10, 12, '#ffd27a');
  drawPixelRect(94, 26, 6, 2, '#fff1c4');

  // Pegboard on the right
  drawPixelRect(254, 14, 58, 50, '#2b3760');
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 5; j++) {
      drawPixelRect(258 + i * 6, 18 + j * 9, 1, 1, '#4b5a8c');
    }
  }
  // Pink headphones hanging on pegboard
  drawPixelRect(262, 20, 12, 14, '#ff8fb8');
  drawPixelRect(264, 22, 8, 10, '#16203a');
  // Small items on pegboard
  drawPixelRect(282, 22, 14, 10, '#4ade80');
  drawPixelRect(300, 28, 8, 8, '#ff8fb8');
  drawPixelRect(268, 44, 18, 6, '#22d3ee');

  // Flickering pink neon cat sign
  const catColor = (!prefersReducedMotion && (t / 650 | 0) % 9 === 0) ? '#7a3a55' : '#ff5fa2';
  drawPixelRect(240, 76, 18, 2, catColor);
  drawPixelRect(240, 76, 2, 10, catColor);
  drawPixelRect(256, 76, 2, 10, catColor);
  drawPixelRect(240, 86, 18, 2, catColor);
  drawPixelRect(240, 72, 3, 5, catColor);
  drawPixelRect(255, 72, 3, 5, catColor);
  drawPixelRect(245, 80, 2, 2, catColor);
  drawPixelRect(251, 80, 2, 2, catColor);

  // White desk with drawer unit
  drawPixelRect(0, 170, 320, 10, '#0e1530'); // floor shadow
  drawPixelRect(10, 118, 300, 6, '#efeae4'); // desk surface top
  drawPixelRect(10, 124, 300, 2, '#bdb5ab'); // desk bevel
  drawPixelRect(18, 126, 5, 46, '#cfc8bf'); // left leg
  // Drawer unit on right
  drawPixelRect(246, 126, 58, 46, '#ddd6cd');
  drawPixelRect(250, 132, 50, 16, '#cfc8bf');
  drawPixelRect(270, 138, 10, 3, '#8a8378');
  drawPixelRect(250, 152, 50, 16, '#cfc8bf');
  drawPixelRect(270, 158, 10, 3, '#8a8378');

  // Ultrawide monitor
  drawPixelRect(130, 102, 10, 16, '#222a3c'); // stand neck
  drawPixelRect(112, 116, 46, 3, '#222a3c'); // stand base
  drawPixelRect(28, 50, 198, 54, '#05070d');  // monitor bezel
  drawPixelRect(31, 53, 192, 48, '#0c1220');  // screen background
  // Right side of ultrawide monitor (IDE sidebar & minimap)
  drawPixelRect(151, 53, 72, 48, '#1e293b');
  drawPixelRect(163, 62, 24, 4, '#38bdf8');
  drawPixelRect(172, 58, 16, 4, '#a855f7');
  drawPixelRect(190, 80, 26, 4, '#4ade80');

  // Scrolling colored code lines on ultrawide monitor
  for (const colX of [36, 92]) {
    drawPixelRect(colX, 56, 52, 42, '#0a0d17');
    const scroll = prefersReducedMotion ? 0 : (t / 260 | 0);
    for (let k = 0; k < 9; k++) {
      const line = codeLines[(k + scroll + colX) % 24];
      drawPixelRect(colX + 3 + line.offset, 59 + k * 4.4, line.width, 2, line.color);
    }
  }

  // Blinking cursor on ultrawide monitor
  if (prefersReducedMotion || (t / 500 | 0) % 2 === 0) {
    drawPixelRect(38, 94, 3, 3, '#ffffff');
  }

  // Potted plant on the right edge
  drawPixelRect(286, 96, 8, 20, '#4ade80');
  drawPixelRect(290, 88, 6, 28, '#22c55e');
  drawPixelRect(280, 104, 6, 12, '#22c55e');
  drawPixelRect(282, 114, 16, 6, '#e5ded4'); // pot

  // Laptop on the desk to the right (facing the viewer, showing code lines)
  drawPixelRect(206, 90, 52, 24, '#1a1f2e'); // laptop bezel
  drawPixelRect(208, 92, 48, 20, '#0e2a3a'); // laptop screen
  for (let k = 0; k < 6; k++) {
    drawPixelRect(210, 94 + k * 3, 8 + ((k * 11) % 30), 1, k % 2 === 0 ? '#4ade80' : '#ff8fb8');
  }
  drawPixelRect(202, 114, 60, 3, '#c9a98f'); // laptop base

  // Mousepad + pink keyboard on desk
  drawPixelRect(84, 114, 134, 6, '#23232c'); // mousepad
  drawPixelRect(96, 112, 62, 5, '#ff8fb8');  // pink keyboard
  for (let k = 0; k < 12; k++) {
    drawPixelRect(98 + k * 5, 113, 3, 1, '#ffffff');
  }
  drawPixelRect(176, 113, 5, 3, '#e6e0dc'); // mouse

  // Anime girl SEEN FROM BEHIND, sitting in a dark chair facing the laptop
  const headBob = prefersReducedMotion ? 0 : ((t / 500 | 0) % 2);
  const typeAlt = prefersReducedMotion ? 0 : ((t / 140 | 0) % 2);

  const HAIR_COLOR = '#14101c';
  const SKIN_COLOR = '#f6d0b0';
  const PINK_ACCENT = '#ff8fb8';
  const HOODIE_COLOR = '#c9d2e6';

  // Chair base and back
  drawPixelRect(166, 156, 8, 13, '#1a1a24');
  drawPixelRect(150, 168, 40, 3, '#1a1a24');

  // Light grey hoodie & shoulders
  drawPixelRect(146, 112, 48, 30, HOODIE_COLOR);
  drawPixelRect(142, 118, 10, 20, HOODIE_COLOR); // left arm
  drawPixelRect(188, 118, 10, 20, HOODIE_COLOR); // right arm reaching to laptop
  drawPixelRect(146, 112, 48, 3, '#e3e8f4');   // hoodie seam highlight

  // Right arm and typing hand animation reaching to laptop
  drawPixelRect(196, 122, 10, 5, SKIN_COLOR);
  drawPixelRect(204, 114 + typeAlt, 8, 5, SKIN_COLOR);

  // Chair back cushion
  drawPixelRect(144, 134, 52, 22, '#34283f');
  drawPixelRect(144, 134, 52, 2, PINK_ACCENT);

  // Long straight black hair down her back
  drawPixelRect(152, 78 + headBob, 36, 12, HAIR_COLOR);
  drawPixelRect(150, 90 + headBob, 40, 48, HAIR_COLOR);
  drawPixelRect(152, 138 + headBob, 36, 4, HAIR_COLOR);
  // Hair strands/sheen
  drawPixelRect(160, 92 + headBob, 3, 40, '#2e2640');
  drawPixelRect(176, 94 + headBob, 3, 38, '#2e2640');

  // Small hair clip
  drawPixelRect(176, 96 + headBob, 9, 3, '#e8e8f0');
  drawPixelRect(178, 94 + headBob, 3, 2, PINK_ACCENT);

  // Neck hint
  drawPixelRect(189, 92 + headBob, 3, 12, SKIN_COLOR);
  drawPixelRect(186, 104 + headBob, 5, 4, SKIN_COLOR);

  // Pink over-ear headphones (band over head, cups at sides)
  drawPixelRect(150, 76 + headBob, 40, 3, PINK_ACCENT); // headband
  drawPixelRect(148, 79 + headBob, 3, 12, PINK_ACCENT);
  drawPixelRect(189, 79 + headBob, 3, 12, PINK_ACCENT);
  // Left ear cup
  drawPixelRect(143, 88 + headBob, 9, 16, PINK_ACCENT);
  drawPixelRect(145, 90 + headBob, 3, 12, '#ffd1e3');
  // Right ear cup
  drawPixelRect(188, 88 + headBob, 9, 16, PINK_ACCENT);
  drawPixelRect(193, 90 + headBob, 3, 12, '#ffd1e3');

  // Floating pink music notes rising from headphones
  if (!prefersReducedMotion) {
    for (let i = 0; i < 3; i++) {
      const noteX = 200 + i * 8 + Math.sin(t / 400 + i) * 3;
      const noteY = 76 - ((t / 32 + i * 18) % 36);
      drawPixelRect(noteX, noteY, 3, 2, '#ffd1e3');
      drawPixelRect(noteX + 2, noteY - 4, 1, 5, '#ffd1e3');
    }
  }
}

/* ==========================================================================
   Section 3: About Pixel Avatar (32x32 Canvas)
   ========================================================================== */
function drawAboutAvatar() {
  const av = $('av');
  const aCtx = av.getContext('2d');
  const P = (x, y, w, h, fill) => {
    aCtx.fillStyle = fill;
    aCtx.fillRect(x, y, w, h);
  };

  const HAIR = '#14101c';
  const SKIN = '#f6d0b0';
  const PINK = '#ff8fb8';
  const PINK_LIGHT = '#ffd1e3';
  const VIOLET = '#8b5cf6';

  // Yellow background
  P(0, 0, 32, 32, '#f7d98a');

  // Long straight black hair base & shoulders
  P(6, 6, 20, 22, HAIR);
  P(14, 23, 4, 3, SKIN);      // neck
  P(8, 26, 16, 6, '#c9d2e6');  // grey hoodie collar
  P(6, 22, 4, 8, HAIR);       // hair down left side
  P(22, 22, 4, 8, HAIR);      // hair down right side

  // Face
  P(10, 10, 12, 13, SKIN);
  P(8, 6, 16, 6, HAIR);       // hair top
  P(10, 10, 5, 3, HAIR);      // bangs left
  P(17, 10, 5, 3, HAIR);      // bangs right

  // Big violet eyes with white highlights
  // Left eye
  P(12, 15, 3, 4, HAIR);
  P(12, 15, 1, 1, '#ffffff'); // white highlight
  P(13, 17, 2, 2, VIOLET);    // violet iris
  // Right eye
  P(18, 15, 3, 4, HAIR);
  P(18, 15, 1, 1, '#ffffff'); // white highlight
  P(19, 17, 2, 2, VIOLET);    // violet iris

  // Blush & subtle smile
  P(10, 19, 3, 1, '#ff9fb0');
  P(19, 19, 3, 1, '#ff9fb0');
  P(15, 21, 2, 1, '#a14a62');

  // Pink over-ear headphones
  P(6, 4, 20, 2, PINK);       // headband
  P(4, 11, 4, 8, PINK);       // left cup
  P(24, 11, 4, 8, PINK);      // right cup
  P(5, 12, 2, 6, PINK_LIGHT); // cushion
  P(25, 12, 2, 6, PINK_LIGHT);
}

/* ==========================================================================
   Section 4: Mirrored 8x8 Identicon & Projects Cards
   ========================================================================== */
function drawIdenticon(canvas, repoName) {
  const g = canvas.getContext('2d');
  const seed = hashString(repoName);
  const rng = createRNG(seed);

  // Background
  g.fillStyle = '#15355f';
  g.fillRect(0, 0, 8, 8);

  // Mirrored 8x8 pattern (generate left half 0..3, mirror to 7-x)
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 4; x++) {
      if (rng() > 0.42) {
        g.fillStyle = rng() > 0.5 ? '#2b7de0' : '#4a9bff';
        g.fillRect(x, y, 1, 1);
        g.fillRect(7 - x, y, 1, 1);
      }
    }
  }
}

function renderProjects(projects) {
  const container = $('pj');
  container.innerHTML = projects.map(p => `
    <a class="project-card" href="${p.url || ('https://github.com/' + CONFIG.username + '/' + p.name)}" target="_blank" rel="noopener noreferrer">
      <canvas class="project-icon" width="8" height="8" data-repo="${p.name}"></canvas>
      <div class="project-info">
        <b>${p.name}</b>
        <p>${p.description || 'Full-stack software and AI development repository.'}</p>
        <div class="project-footer">
          <span class="stars-badge">★ ${p.stars || 0}</span>
          <span class="lang-badge" style="--lc: ${p.color || '#3572A5'}">
            <i></i>${p.language || 'Code'}
          </span>
        </div>
      </div>
    </a>
  `).join('');

  // Render identicon canvas for each project
  container.querySelectorAll('.project-icon').forEach(cv => {
    drawIdenticon(cv, cv.dataset.repo);
  });
}

/* ==========================================================================
   Section 5: Signal Run Contribution Graph (53x7 Grid Canvas)
   ========================================================================== */
const runCanvas = $('runc');
const rCtx = runCanvas.getContext('2d');
const COLS = 53;
const ROWS = 7;
const CELL_SIZE = 14;
const CELL_PITCH = 17;

// Dark-to-green contribution shades
const COLOR_PALETTE = ['#101b30', '#14532d', '#15803d', '#22c55e', '#4ade80'];

// Initialize default simulated contribution days
let contributionGrid = [];
const simRng = createRNG(2026);
for (let w = 0; w < COLS; w++) {
  for (let d = 0; d < ROWS; d++) {
    const r = simRng();
    const val = w < 8 ? (r > 0.9 ? 1 : 0) : ((d === 0 || d === 6) && r > 0.3 ? 0 : r > 0.85 ? 4 : r > 0.65 ? 3 : r > 0.4 ? 2 : r > 0.2 ? 1 : 0);
    contributionGrid.push(val);
  }
}

function drawRoundedRect(ctx, x, y, width, height, radius) {
  if (ctx.roundRect) {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.fill();
  } else {
    ctx.fillRect(x, y, width, height);
  }
}

function drawSignalRun(timestamp) {
  rCtx.clearRect(0, 0, 901, 119);

  const t = prefersReducedMotion ? 4000 : timestamp;
  // Progress loops across columns
  const runnerPos = ((t / 15000) % 1) * (COLS + 6) - 3;

  // Render 53x7 grid of rounded squares
  for (let w = 0; w < COLS; w++) {
    for (let d = 0; d < ROWS; d++) {
      // Cells behind the runner dim to 30% opacity, cells ahead stay bright
      rCtx.globalAlpha = (w < runnerPos - 1) ? 0.3 : 1.0;
      const shadeIndex = contributionGrid[w * ROWS + d] || 0;
      rCtx.fillStyle = COLOR_PALETTE[shadeIndex];
      drawRoundedRect(rCtx, w * CELL_PITCH, d * CELL_PITCH, CELL_SIZE, CELL_SIZE, 3);
    }
  }

  // Draw Runner along middle row (row 3)
  rCtx.globalAlpha = 1.0;
  const runnerX = runnerPos * CELL_PITCH + 7;
  const runnerY = 3 * CELL_PITCH + 7;

  // Cyan speed lines behind runner
  rCtx.fillStyle = '#22d3ee';
  rCtx.fillRect(runnerX - 62, runnerY - 6, 36, 3);
  rCtx.fillRect(runnerX - 52, runnerY + 3, 26, 3);

  // Purple arrow indicating direction
  rCtx.fillStyle = '#a855f7';
  rCtx.beginPath();
  rCtx.moveTo(runnerX - 28, runnerY);
  rCtx.lineTo(runnerX - 12, runnerY - 12);
  rCtx.lineTo(runnerX - 12, runnerY + 12);
  rCtx.closePath();
  rCtx.fill();

  // Cyan circle for runner avatar
  rCtx.fillStyle = '#1b1030';
  rCtx.beginPath();
  rCtx.arc(runnerX, runnerY, 14, 0, Math.PI * 2);
  rCtx.fill();
  rCtx.strokeStyle = '#22d3ee';
  rCtx.lineWidth = 3;
  rCtx.stroke();

  // Pixel face inside runner avatar
  rCtx.fillStyle = '#f6d0b0'; // skin
  rCtx.fillRect(runnerX - 6, runnerY - 4, 12, 12);
  rCtx.fillStyle = '#14101c'; // hair
  rCtx.fillRect(runnerX - 8, runnerY - 9, 16, 6);
  rCtx.fillRect(runnerX - 9, runnerY - 4, 3, 14);
  rCtx.fillRect(runnerX + 6, runnerY - 4, 3, 14);

  // Pink headphones on runner
  rCtx.fillStyle = '#ff8fb8';
  rCtx.fillRect(runnerX - 9, runnerY - 10, 18, 2);
  rCtx.fillRect(runnerX - 11, runnerY - 3, 4, 7);
  rCtx.fillRect(runnerX + 7, runnerY - 3, 4, 7);
}

/* ==========================================================================
   Animation Loop
   ========================================================================== */
function animate(timestamp) {
  drawScene(timestamp);
  drawSignalRun(timestamp);
  requestAnimationFrame(animate);
}

/* ==========================================================================
   Data Integration: Fetch from serverless API or static data.json
   ========================================================================== */
async function loadGitHubData() {
  try {
    // Attempt fetch from serverless endpoint first, then fallback to data.json
    let res = null;
    try {
      res = await fetch('/api/github');
      if (!res.ok) throw new Error('API not ok');
    } catch {
      res = await fetch('./data.json');
    }

    if (!res || !res.ok) return;

    const data = await res.json();

    // Update profile text if data provided
    if (data.name) $('hi').textContent = "Hi, I'm " + data.name;
    if (data.name) $('abn').textContent = data.name;
    if (data.bio) $('abb').textContent = data.bio;
    if (data.username) $('rt').textContent = 'SIGNAL RUN · @' + data.username.toUpperCase();

    const location = data.location || CONFIG.location;
    const followers = data.followers !== undefined ? data.followers : CONFIG.followers;
    const repos = data.totalRepos || CONFIG.repos;
    $('abm').textContent = `${location} · ${followers} followers · ${repos} repositories`;

    // Update projects if available
    if (data.projects && data.projects.length > 0) {
      renderProjects(data.projects);
    }

    // Update Signal Run grid with real GitHub contributions
    if (data.weeks && data.weeks.length > 0) {
      const realGrid = [];
      const weeks = data.weeks.slice(-53); // Ensure exactly 53 weeks
      for (let w = 0; w < COLS; w++) {
        const week = weeks[w];
        const days = week ? week.contributionDays : [];
        for (let d = 0; d < ROWS; d++) {
          const day = days[d];
          if (!day) {
            realGrid.push(0);
          } else {
            const count = day.contributionCount || 0;
            const level = day.contributionLevel;
            let shade = 0;
            if (level === 'FOURTH_QUARTILE' || count >= 10) shade = 4;
            else if (level === 'THIRD_QUARTILE' || count >= 6) shade = 3;
            else if (level === 'SECOND_QUARTILE' || count >= 3) shade = 2;
            else if (level === 'FIRST_QUARTILE' || count >= 1) shade = 1;
            realGrid.push(shade);
          }
        }
      }
      contributionGrid = realGrid;
    }
  } catch (err) {
    console.warn('Failed to load external GitHub data, using defaults:', err);
  }
}

// Initial renders
drawAboutAvatar();
renderProjects(CONFIG.projects);
requestAnimationFrame(animate);

// Load real data asynchronously
loadGitHubData();
