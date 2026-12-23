import { Suspense } from "react";
import { About } from "@/components/sections/about";
// Committee section is commented out for now so it is not shown on the site.
// import { CommitteeSection } from "@/components/sections/committee-section";
import { DonationSection } from "@/components/sections/donation-section";
import { Hero } from "@/components/sections/hero";
import { Join } from "@/components/sections/join";
import { MemberCommentsSection } from "@/components/sections/member-comments-section";
import { NoticeTicker } from "@/components/sections/notice-ticker";
import { PujaOrganizersSection } from "@/components/sections/puja-organizers-section";
import { DeveloperSection } from "@/components/sections/developer";
import { SaraswatiPuja } from "@/components/sections/saraswati-puja";
import { StudentSupport } from "@/components/sections/student-support";

export default function Home() {
  return (
    <>
      <Hero />
      <NoticeTicker />
      <About />
      {/* Committee members section is commented out for now.
      <Suspense fallback={<div className="h-64" aria-hidden="true" />}>
        <CommitteeSection />
      </Suspense>
      */}
      {/* Puja organizers by year, read from the database */}
      <Suspense fallback={<div className="h-64" aria-hidden="true" />}>
        <PujaOrganizersSection />
      </Suspense>
      <SaraswatiPuja />
      <Suspense fallback={<div className="h-64" aria-hidden="true" />}>
        <DonationSection />
      </Suspense>
      <Join />
      <StudentSupport />
      <DeveloperSection />
      {/* Member comments — read from the database, above the footer */}
      <Suspense fallback={null}>
        <MemberCommentsSection />
      </Suspense>
      <div className="h-16 bg-background" aria-hidden="true" />
    </>
  );
}
