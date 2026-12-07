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

### Routes

- `/` (`pages/index.tsx`): Main standings dashboard with search, sorting, result counter, and conditional table highlights.
- `/teams/[id]` (`pages/teams/[id].tsx`): Dynamic club details route displaying season statistics and a follow/favorite toggle.

### Components & Services

- `SearchBar` (`components/SearchBar.tsx`): Controlled filter input, live result counter, sort mode buttons (`Sort: Pos` / `Sort: Pts`) with conditional active styling, and reset action.
- `StandingsTable` (`components/StandingsTable.tsx`): Standings table with conditional styling for the 1st-place leader (`Leader` badge and row highlight) and positive/negative goal difference (`GD`).
- `ClubStatsCard` (`components/ClubStatsCard.tsx`): Compound component (`ClubStatsCard.Header`, `ClubStatsCard.FollowButton`, `ClubStatsCard.Metrics`) sharing club data and follow state via React Context.
- `footballService` (`services/footballService.ts`): Asynchronous data layer (`fetchLeagueStandings`, `fetchTeamDetails`) prepared to swap in live football API endpoints in Phase 3.

### State Management & Styling

- **State Management:** Lifted state on the home page (`teams`, `searchQuery`, `sortBy`) drives real-time filtering and sorting, while local state and React Context on `/teams/[id]` manage club details and the followed state (`isFavorite`).
- **Conditional Styling:** Responsive Tailwind CSS classes adapt dynamically based on active sort mode, rank position, goal difference sign, and club follow status.

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```
