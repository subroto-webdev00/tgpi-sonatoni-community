import { getMemberRegistration } from "@/lib/auth/require-member";
import { Donation } from "./donation";

/**
 * Public home-page donation section.
 * It always shows the guest view ("অনুদান দিন"); the transparency figures
 * are shown only in the registered member dashboard.
 */
export async function DonationSection() {
  const member = await getMemberRegistration();
  return <Donation unlocked={false} data={null} signedIn={Boolean(member)} />;
}
