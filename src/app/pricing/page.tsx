import { PricingHero } from '@/components/pricing/pricing-hero';
import { PricingPlans } from '@/components/pricing/pricing-plans';
import { PricingComparison } from '@/components/pricing/pricing-comparison';
import { PricingFAQ } from '@/components/pricing/pricing-faq';

export const metadata = {
  title: 'Membership Pricing - FitZone',
  description: 'Choose the perfect membership plan for your fitness goals. Flexible options with no long-term contracts and premium amenities included.',
};

export default function Pricing() {
  return (
    <div className="flex flex-col">
      <PricingHero />
      <PricingPlans />
      <PricingComparison />
      <PricingFAQ />
    </div>
  );
}