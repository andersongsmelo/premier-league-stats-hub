import type { NextApiRequest, NextApiResponse } from "next";
import { mockTeams, Team } from "../../data/mockTeams";

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Team[] | { error: string }>,
) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { q, sort } = req.query;
  let result = [...mockTeams];

  if (typeof q === "string" && q.trim().length > 0) {
    const query = q.toLowerCase().trim();
    result = result.filter(
      (team) =>
        team.name.toLowerCase().includes(query) ||
        team.shortName.toLowerCase().includes(query) ||
        team.city.toLowerCase().includes(query),
    );
  }

  if (sort === "points") {
    result.sort((a, b) => b.points - a.points || a.position - b.position);
  } else {
    result.sort((a, b) => a.position - b.position);
  }

  return res.status(200).json(result);
}
