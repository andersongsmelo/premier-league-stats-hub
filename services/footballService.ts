import { mockTeams, Team } from "../data/mockTeams";

// Placeholder data service for Phase 2.
// Replace this implementation with a real football API fetch in Phase 3.
export async function fetchLeagueStandings(): Promise<Team[]> {
  return Promise.resolve(mockTeams);
}

// Placeholder lookup by team slug/id for dynamic detail routes.
export async function fetchTeamDetails(
  id: string | string[] | undefined,
): Promise<Team | undefined> {
  if (!id || typeof id !== "string") {
    return undefined;
  }

  const standings = await fetchLeagueStandings();
  return standings.find((team) => team.id === id.toLowerCase());
}
