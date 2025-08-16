import { AboutHero } from '@/components/about/about-hero';
import { OurStory } from '@/components/about/our-story';
import { Facilities } from '@/components/about/facilities';
import { GymRules } from '@/components/about/gym-rules';
import { Certifications } from '@/components/about/certifications';
import { StaffPhotos } from '@/components/about/staff-photos';

export const metadata = {
  title: 'About Us - FitZone',
  description: 'Learn about FitZone\'s mission, facilities, and team. Discover why we\'re the premier fitness destination.',
};

export default function About() {
  return (
    <div className="flex flex-col">
      <AboutHero />
      <OurStory />
      <Facilities />
      <GymRules />
      <Certifications />
      <StaffPhotos />
    </div>
  );
}