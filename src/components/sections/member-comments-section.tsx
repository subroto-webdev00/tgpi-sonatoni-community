import { listComments } from "@/lib/db/comments";
import { getMemberRegistration } from "@/lib/auth/require-member";
import { CommunityComments } from "./community-comments";

/**
 * Reads the comments from the database on each request.
 * Put it inside <Suspense> so the rest of the page is not blocked.
 */
export async function MemberCommentsSection() {
  const [comments, member] = await Promise.all([
    listComments(),
    getMemberRegistration(),
  ]);
  return (
    <CommunityComments
      comments={comments}
      showMemberDashboard={Boolean(member)}
    />
  );
}
