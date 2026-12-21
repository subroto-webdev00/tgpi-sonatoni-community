import { listPublishedPujaOrganizers } from "@/lib/db/puja-organizers";
import { PujaOrganizersCards } from "./puja-organizers-cards";

/** Reads puja organizers from the database. Put it inside <Suspense>. */
export async function PujaOrganizersSection() {
  const organizers = await listPublishedPujaOrganizers();
  return <PujaOrganizersCards organizers={organizers} />;
}
