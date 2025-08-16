import { ContactMap } from "@/components/sections/contact-map";
import { FeaturedPrograms } from "@/components/sections/featured-programs";
import { GymHighlights } from "@/components/sections/gym-highlights";
import { Hero } from "@/components/sections/hero";
import { MembershipBenefits } from "@/components/sections/membership-benefits";
import { SuccessStories } from "@/components/sections/success-stories";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <GymHighlights />
      <MembershipBenefits />
      <SuccessStories />
      <FeaturedPrograms />
      <ContactMap />
    </div>
  );
}