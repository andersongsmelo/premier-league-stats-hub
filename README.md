# Premier League Stats Hub

Web application built with Next.js, React, and Tailwind CSS for the **CPAN 144 – Advanced Front-End Programming** course.

## Phase 1 Overview

This phase establishes the foundational project structure, component hierarchy, client-side state management, routing, and responsive layout using initial placeholder data.

### Implemented Structure & Features

- **Layout & Navigation:** Persistent header navigation and footer across the application.
- **Pages & Routing:** Navigation across primary views, including standings, club details, and informational content.
- **Components & State:** Reusable components (`SearchBar`, `StandingsTable`, `Navbar`, `Footer`) using React state, props, and lifted state.
- **Styling:** Responsive layout built with Tailwind CSS for desktop and mobile screens.

## Phase 2 Overview

This phase evolves the application with a dedicated service layer, dynamic filtering and sorting, conditional Tailwind styling, and compound component composition.

### Implemented Structure & Features

- **Data & API Layer (`services/footballService.ts`):** Asynchronous data functions (`fetchLeagueStandings` and `fetchTeamDetails`) structured to swap in live football API endpoints in Phase 3 without changing UI components.
- **Dynamic State & Filtering (`pages/index.tsx`, `SearchBar`):** Real-time club filtering by name, live result counter, dynamic sorting by league position or points (`Sort: Pos` / `Sort: Pts`), and state reset.
- **Conditional Styling & Theming (`SearchBar`, `StandingsTable`, `ClubStatsCard`):** State-driven Tailwind classes highlighting active sort controls, the 1st-place leader row and badge, positive/negative goal difference (`GD`), and followed club status.
- **Component Composition (`components/ClubStatsCard.tsx`, `pages/teams/[id].tsx`):** Compound component (`ClubStatsCard.Header`, `ClubStatsCard.FollowButton`, `ClubStatsCard.Metrics`) sharing club data and favorite toggle state via React Context.

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```
