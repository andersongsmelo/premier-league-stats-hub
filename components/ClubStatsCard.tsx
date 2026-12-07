import { createContext, ReactNode, useContext } from "react";
import { Team } from "../data/mockTeams";

interface ClubStatsContextValue {
  team: Team;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

const ClubStatsContext = createContext<ClubStatsContextValue | null>(null);

function useClubStats() {
  const ctx = useContext(ClubStatsContext);
  if (!ctx) {
    throw new Error(
      "ClubStatsCard subcomponents must be used within ClubStatsCard",
    );
  }
  return ctx;
}

interface ClubStatsCardProps {
  team: Team;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  children: ReactNode;
}

// Root compound component providing club and favorite state via context
export default function ClubStatsCard({
  team,
  isFavorite,
  onToggleFavorite,
  children,
}: ClubStatsCardProps) {
  return (
    <ClubStatsContext.Provider value={{ team, isFavorite, onToggleFavorite }}>
      <div className="space-y-6">{children}</div>
    </ClubStatsContext.Provider>
  );
}

// Header subcomponent displaying club metadata and conditional highlight when followed
function Header() {
  const { team, isFavorite } = useClubStats();

  return (
    <div
      className={`p-6 rounded-lg shadow-sm border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-colors ${
        isFavorite
          ? "bg-amber-50/50 border-amber-300"
          : "bg-white border-slate-200"
      }`}
    >
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-purple-600">
          Rank #{team.position}
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
          {team.name} ({team.shortName})
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Stadium: {team.stadium} &bull; City: {team.city} &bull; Founded:{" "}
          {team.founded}
        </p>
      </div>

      <FollowButton />
    </div>
  );
}

// Interactive toggle button with conditional styling based on favorite state
function FollowButton() {
  const { isFavorite, onToggleFavorite } = useClubStats();

  return (
    <button
      type="button"
      onClick={onToggleFavorite}
      className={`px-4 py-2 rounded-md font-semibold text-sm transition-colors ${
        isFavorite
          ? "bg-amber-400 text-slate-900 hover:bg-amber-500"
          : "bg-slate-900 text-white hover:bg-slate-800"
      }`}
    >
      {isFavorite ? "★ Following Club" : "☆ Follow Club"}
    </button>
  );
}

// Metrics grid subcomponent displaying key season statistics
function Metrics() {
  const { team } = useClubStats();

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <div className="bg-white p-4 rounded-lg border border-slate-200 text-center">
        <p className="text-xs text-slate-500 uppercase">Points</p>
        <p className="text-2xl font-bold text-slate-900 mt-1">{team.points}</p>
      </div>
      <div className="bg-white p-4 rounded-lg border border-slate-200 text-center">
        <p className="text-xs text-slate-500 uppercase">Matches Played</p>
        <p className="text-2xl font-bold text-slate-900 mt-1">{team.played}</p>
      </div>
      <div className="bg-white p-4 rounded-lg border border-slate-200 text-center">
        <p className="text-xs text-slate-500 uppercase">
          Wins / Draws / Losses
        </p>
        <p className="text-lg font-bold text-slate-900 mt-1">
          {team.won}W - {team.drawn}D - {team.lost}L
        </p>
      </div>
      <div className="bg-white p-4 rounded-lg border border-slate-200 text-center">
        <p className="text-xs text-slate-500 uppercase">Goal Difference</p>
        <p className="text-2xl font-bold text-slate-900 mt-1">
          {team.goalDifference > 0
            ? `+${team.goalDifference}`
            : team.goalDifference}
        </p>
      </div>
    </div>
  );
}

ClubStatsCard.Header = Header;
ClubStatsCard.FollowButton = FollowButton;
ClubStatsCard.Metrics = Metrics;
