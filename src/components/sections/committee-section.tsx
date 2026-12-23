import { listCommitteeMembers } from "@/lib/db/committee";
import { CommitteeCards } from "./committee-cards";

/** Reads committee members from the database. Put it inside <Suspense>. */
export async function CommitteeSection() {
  const members = await listCommitteeMembers();
  // Member cards are hidden for now; only the section heading is shown.
  return <CommitteeCards members={members} hideMembers />;
}
