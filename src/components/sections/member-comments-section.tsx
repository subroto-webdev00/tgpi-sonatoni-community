import { listComments } from "@/lib/db/comments";
import { CommunityComments } from "./community-comments";

/**
 * Reads the comments from the database on each request.
 * Put it inside <Suspense> so the rest of the page is not blocked.
 */
export async function MemberCommentsSection() {
  const comments = await listComments();
  return <CommunityComments comments={comments} />;
}
