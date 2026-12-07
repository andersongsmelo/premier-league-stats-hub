import { useEffect, useState } from "react";
import { Team } from "../data/mockTeams";
import { fetchLeagueStandings } from "../services/footballService";
import SearchBar from "../components/SearchBar";
import StandingsTable from "../components/StandingsTable";

// Home Dashboard demonstrating lifted state shared between SearchBar and StandingsTable
export default function HomePage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<"position" | "points">("position");

  useEffect(() => {
    let active = true;

    fetchLeagueStandings().then((data) => {
      if (active) {
        setTeams(data);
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
      <StandingsTable teams={visibleTeams} />
    </div>
  );
}
