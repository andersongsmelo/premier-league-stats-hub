import Link from "next/link";
import { Team } from "../data/mockTeams";

interface StandingsTableProps {
  teams: Team[];
}

// Reusable table component rendering filtered club data passed via props
export default function StandingsTable({ teams }: StandingsTableProps) {
  if (teams.length === 0) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200 text-center text-slate-500">
        No clubs found matching your search criteria.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-100 border-b border-slate-200 text-xs uppercase text-slate-600">
            <th className="py-3 px-4">Pos</th>
            <th className="py-3 px-4">Club</th>
            <th className="py-3 px-4 text-center">MP</th>
            <th className="py-3 px-4 text-center">W</th>
            <th className="py-3 px-4 text-center">D</th>
            <th className="py-3 px-4 text-center">L</th>
            <th className="py-3 px-4 text-center">GD</th>
            <th className="py-3 px-4 text-center">Pts</th>
            <th className="py-3 px-4 text-right">Details</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 text-sm">
          {teams.map((team) => {
            const isLeader = team.position === 1;
            const isRelegation = team.position >= 18;

            return (
              <tr
                key={team.id}
                className={`transition-colors ${
                  isLeader
                    ? "bg-purple-50/70 hover:bg-purple-100/70"
                    : isRelegation
                      ? "bg-rose-50/40 hover:bg-rose-50/80"
                      : "hover:bg-slate-50"
                }`}
              >
                <td className="py-3 px-4 font-semibold">
                  <span
                    className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs ${
                      isLeader
                        ? "bg-purple-700 text-white font-bold"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {team.position}
                  </span>
                </td>
                <td className="py-3 px-4 font-medium text-slate-900">
                  {team.name}
                  {isLeader && (
                    <span className="ml-2 text-[11px] font-semibold uppercase px-2 py-0.5 rounded bg-purple-100 text-purple-800">
                      Leader
                    </span>
                  )}
                </td>
                <td className="py-3 px-4 text-center">{team.played}</td>
                <td className="py-3 px-4 text-center">{team.won}</td>
                <td className="py-3 px-4 text-center">{team.drawn}</td>
                <td className="py-3 px-4 text-center">{team.lost}</td>
                <td
                  className={`py-3 px-4 text-center font-medium ${
                    team.goalDifference > 0
                      ? "text-emerald-700"
                      : team.goalDifference < 0
                        ? "text-rose-600"
                        : "text-slate-600"
                  }`}
                >
                  {team.goalDifference > 0
                    ? `+${team.goalDifference}`
                    : team.goalDifference}
                </td>
                <td className="py-3 px-4 text-center font-bold text-purple-700">
                  {team.points}
                </td>
                <td className="py-3 px-4 text-right">
                  <Link
                    href={`/teams/${team.id}`}
                    className="text-xs font-semibold text-purple-600 hover:underline"
                  >
                    View &rarr;
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
