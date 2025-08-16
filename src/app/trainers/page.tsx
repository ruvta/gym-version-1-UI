import { TrainersHero } from '@/components/trainers/trainers-hero';
import { TrainersGrid } from '@/components/trainers/trainers-grid';
import { TrainerSpecialties } from '@/components/trainers/trainer-specialties';

export const metadata = {
  title: 'Expert Trainers - FitZone',
  description: 'Meet our certified personal trainers and fitness experts. Book sessions with specialists in strength training, yoga, HIIT, and more.',
};

export default function Trainers() {
  return (
    <div className="flex flex-col">
      <TrainersHero />
      <TrainersGrid />
      <TrainerSpecialties />
    </div>
  );
}