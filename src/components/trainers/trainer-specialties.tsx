import { Card, CardContent } from '@/components/ui/card';
import { trainersSpecialties } from '@/constants/trainers';

import { TrainersSpecialtiesTypes } from '@/types/trainers.types';
import { 
  Target, 
  Shield,
  TrendingUp,

} from 'lucide-react';

export function TrainerSpecialties() {
  

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Training <span className="electric-blue">Specialties</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our trainers specialize in diverse areas of fitness to meet every goal, fitness level, and personal preference.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {trainersSpecialties.map((specialty:TrainersSpecialtiesTypes, index) => {
            const icon = <specialty.icon className={specialty.iconClass}/>
            return(
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  {icon}
                </div>
                <h3 className="text-lg font-bold text-black mb-3">{specialty.title}</h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{specialty.description}</p>
                <div className="text-xs text-gray-500 font-medium">{specialty.trainers}</div>
              </CardContent>
            </Card>
          )})}
        </div>

        {/* Personal Training Benefits */}
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-black mb-4">
              Why Choose <span className="lime-green">Personal Training</span>?
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the difference that personalized attention and expert guidance can make in your fitness journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-lime-green w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-black" />
              </div>
              <h4 className="text-xl font-bold text-black mb-2">Personalized Programs</h4>
              <p className="text-gray-600">Custom workouts designed specifically for your goals, fitness level, and preferences.</p>
            </div>

            <div className="text-center">
              <div className="bg-electric-blue w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-black" />
              </div>
              <h4 className="text-xl font-bold text-black mb-2">Faster Results</h4>
              <p className="text-gray-600">Achieve your goals 3x faster with expert guidance and accountability.</p>
            </div>

            <div className="text-center">
              <div className="bg-lime-green w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-black" />
              </div>
              <h4 className="text-xl font-bold text-black mb-2">Safe & Effective</h4>
              <p className="text-gray-600">Proper form and technique to prevent injuries and maximize effectiveness.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}