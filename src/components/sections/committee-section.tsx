// Committee members are hidden for now; only the section heading is shown.
// To show them again, import listCommitteeMembers, fetch them here and
// remove the `hideMembers` prop below.
import { CommitteeCards } from "./committee-cards";

export function CommitteeSection() {
  return <CommitteeCards members={[]} hideMembers />;
}
