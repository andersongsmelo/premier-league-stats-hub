import {
  useEffect,
  useState,
  type ComponentType,
  type ReactElement,
  type ReactNode,
} from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import dynamic from "next/dynamic";
import type { Team } from "../../data/mockTeams";
import { fetchTeamDetails } from "../../services/footballService";

interface ClubStatsCardComponent {
  (props: {
    team: Team;
    isFavorite: boolean;
    onToggleFavorite: () => void;
    children: ReactNode;
  }): ReactElement;
  Header: ComponentType;
  FollowButton: ComponentType;
  Metrics: ComponentType;
}

const ClubStatsCard = dynamic(
  () =>
    import("../../components/ClubStatsCard").then(
      (mod) => mod.default as unknown as ClubStatsCardComponent,
    ),
  {
    loading: () => (
      <div className="bg-white rounded-lg border border-slate-200 p-6 text-center text-slate-500 text-sm">
        Loading club card...
      </div>
    ),
  },
) as ClubStatsCardComponent;

// Dynamic route displaying club details and an interactive favorite toggle
export default function TeamDetailsPage() {
  const router = useRouter();
  const { id } = router.query;

  // Local interactive state for club data and following/favoriting the club
  const [team, setTeam] = useState<Team | undefined>(undefined);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);

  useEffect(() => {
    if (!router.isReady) return;

    let active = true;
    fetchTeamDetails(id).then((foundTeam) => {
      if (active) {
        setTeam(foundTeam);
      }
    });

    return () => {
      active = false;
    };
  }, [router.isReady, id]);

  if (!router.isReady) {
    return <p className="text-slate-500">Loading club details...</p>;
  }

  if (!team) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-bold text-slate-800">Club not found</h2>
        <Link
          href="/"
          className="text-purple-600 hover:underline mt-4 inline-block"
        >
          &larr; Back to Standings
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link
        href="/"
        className="text-sm font-medium text-purple-600 hover:underline mb-6 inline-block"
      >
        &larr; Back to Standings
      </Link>

      <ClubStatsCard
        team={team}
        isFavorite={isFavorite}
        onToggleFavorite={() => setIsFavorite((prev) => !prev)}
      >
        <ClubStatsCard.Header />
        <ClubStatsCard.Metrics />
      </ClubStatsCard>
    </div>
  );
}
