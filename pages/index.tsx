import { useEffect, useState } from "react";
import { Team } from "../data/mockTeams";
import { fetchLeagueStandings } from "../services/footballService";
import SearchBar from "../components/SearchBar";
import dynamic from "next/dynamic";

const StandingsTable = dynamic(() => import("../components/StandingsTable"), {
  loading: () => (
    <div className="bg-white rounded-lg border border-slate-200 p-6 text-center text-slate-500 text-sm">
      Loading standings table...
    </div>
  ),
});

// Home Dashboard demonstrating lifted state shared between SearchBar and StandingsTable
export default function HomePage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<"position" | "points">("position");

  useEffect(() => {
    let active = true;

    fetchLeagueStandings()
      .then((data) => {
        if (active) {
          setTeams(data);
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  // Filter and dynamically sort standings based on lifted state
  const visibleTeams = teams
    .filter((team) =>
      team.name.toLowerCase().includes(searchQuery.toLowerCase().trim()),
    )
    .sort((a, b) => {
      if (sortBy === "points") {
        return b.points - a.points || a.position - b.position;
      }
      return a.position - b.position;
    });

  const handleReset = () => {
    setSearchQuery("");
    setSortBy("position");
  };

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Premier League Standings
        </h1>
        <p className="text-slate-600 mt-1">
          Interactive standings table with dynamic filtering, sorting, and
          conditional styling.
        </p>
      </header>

      {/* Interactive SearchBar updates parent state */}
      <SearchBar
        searchQuery={searchQuery}
        sortBy={sortBy}
        resultCount={visibleTeams.length}
        onSearchChange={setSearchQuery}
        onSortChange={setSortBy}
        onReset={handleReset}
      />

      {/* StandingsTable receives filtered results via props */}
      {isLoading ? (
        <div className="bg-white rounded-lg border border-slate-200 p-6 text-center text-slate-500 text-sm">
          Loading standings...
        </div>
      ) : (
        <StandingsTable teams={visibleTeams} />
      )}
    </div>
  );
}
