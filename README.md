# News Analyzer — Current Affairs Intelligence Platform

An AI-powered current affairs intelligence platform that helps competitive exam aspirants
convert newspaper articles into structured news cards, key exam points, and interconnected
knowledge roadmaps.

> Built as a complete frontend with realistic sample data. Structured so real APIs and AI
> integration can be connected later.

## What it does

- **News selection panel** — choose multiple newspapers, a custom date range, exam target
  (UPSC, SSC, Banking, State PCS, HSSC, RBI, NTA/UGC NET) and categories.
- **AI news cards** — each article is distilled into headline, source, date, category,
  summary, "why it matters", facts, key exam points, references (articles / acts / schemes /
  bodies), tags and previous related news.
- **AI Knowledge Roadmap (USP)** — an interactive React Flow graph that connects news events
  to concepts, organisations, policies/acts and other news. Different node shapes per type,
  clickable nodes, a node inspector, filters by category and date, zoom/drag, and a minimap.
  Only source-supported relationships are drawn.
- **Exam Insights Engine** — prelims points, mains analysis, static GK connections,
  definitions, MCQs with answers + explanations, and descriptive mains questions, tuned to
  the selected exam track.
- **Daily & Weekly current affairs** — date-wise news, newspaper filtering, revision points,
  weekly summaries, connected topics, weekly roadmap link and a practice quiz.
- **Saved & personal preparation** — bookmark articles, save knowledge maps, write personal
  notes (localStorage), mark topics complete, track revision progress and attempt a quiz.

## Tech stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3** (custom white/charcoal editorial theme)
- **React Router 6**
- **Lucide React** icons
- **React Flow 11** for the interactive knowledge graph

## Getting started

```bash
pnpm install
pnpm dev      # http://localhost:5173
pnpm build    # production build into dist/
pnpm preview  # preview the production build
```

## Design system

Dark editorial theme — grayscale on charcoal.

| Token | Value | Role |
| --- | --- | --- |
| Page background | `#1A1C20` | deepest page bg |
| Surface | `#22252A` | cards, navbar, inputs |
| Off-white surface | `#2A2D33` | hover / inset |
| Primary text / button | `#F4F4F4` | headings, primary button bg |
| Charcoal | `#C8C8C8` | hover accent |
| Secondary text | `#B0B0B0` | body text |
| Muted text | `#828282` | labels, metadata |
| Borders | `#34373D` | card / input borders |

Typography: Inter / Manrope (sans), Source Serif 4 (display). Rounded cards 10–14px,
subtle shadows, generous whitespace, no colorful gradients.

## Project structure

```
src/
├── components/        # Reusable UI (Navbar, Footer, NewsCard, FilterPanel, MCQ, GraphNodes, States, Logo)
├── context/           # SavedContext (localStorage), FilterContext (search/filter state)
├── data/              # Sample data: config, news, graph, digests
├── pages/             # Dashboard, Explore, KnowledgeMap, NewsDetail, Saved, Preparation, Daily, Weekly, Profile, NotFound
├── utils/             # Formatting helpers
├── App.jsx            # Routes
├── main.jsx           # Providers + entry
└── index.css          # Tailwind + custom components
```

## Connecting real APIs & AI later

The data layer in `src/data/` is intentionally isolated. To wire up a real backend:

1. Replace the static arrays in `data/news.js` with API calls to a Node/Express + MongoDB
   backend that stores generated summaries and relationships.
2. Replace the `runSearch` simulation in `context/FilterContext.jsx` with a fetch to your
   backend's `/api/generate` endpoint that calls the LLM and persists structured JSON.
3. Replace the graph dataset in `data/graph.js` with the relationships returned by the AI
   pipeline (node types already map to `newsNode / conceptNode / orgNode / policyNode`).
4. Source news via authorised RSS / API / licensed feeds — keep `url`, `newspaper` and
   `publishedDate` attached to every item. Do not bypass paywalls.

## Notes

- Sample dataset contains 14 fully-structured articles across 6 newspapers, 10 categories
  and 7 exam tracks, with a 40+ node knowledge graph and 5 weekly digests.
- All bookmark/note/progress state persists to `localStorage`.
