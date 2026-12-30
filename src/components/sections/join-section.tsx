import { getMemberRegistration } from "@/lib/auth/require-member";
import { Join } from "./join";

export async function JoinSection() {
  const member = await getMemberRegistration();
  return <Join signedIn={Boolean(member)} />;
}
