

import { getPerspectives, getTeamMembers } from "@/lib/firebase/firestore";
import StrategyView from "./strategy-view";

export default async function StrategyPage() {
  // Fetch data on the server
  const perspectivesData = await getPerspectives();
  const teamMembersData = await getTeamMembers();

  return (
    <StrategyView
      initialPerspectives={perspectivesData}
      initialTeamMembers={teamMembersData}
    />
  );
}
