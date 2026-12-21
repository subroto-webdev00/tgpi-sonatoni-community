import { Donation } from "./donation";

/**
 * Public home-page donation section.
 * It always shows the guest view ("অনুদান দিন"); the transparency figures
 * are shown only in the registered member dashboard.
 */
export function DonationSection() {
  return <Donation unlocked={false} data={null} />;
}
