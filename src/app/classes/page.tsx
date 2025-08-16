import { ClassesHero } from '@/components/classes/classes-hero';
import { ClassSchedule } from '@/components/classes/class-schedule';
import { ClassTypes } from '@/components/classes/class-types';
import { ClassBenefits } from '@/components/classes/class-benefits';

export const metadata = {
  title: 'Fitness Classes - FitZone',
  description: 'Join our diverse range of fitness classes including HIIT, Yoga, Strength Training, and more. View schedules and book your spot.',
};

export default function Classes() {
  return (
    <div className="flex flex-col">
      <ClassesHero />
      <ClassSchedule />
      <ClassTypes />
      <ClassBenefits />
    </div>
  );
}