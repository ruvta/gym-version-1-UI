import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Calendar, Award } from 'lucide-react';
import Link from 'next/link';
import { trainers } from '@/constants/trainers';
import { TrainersTypes } from '@/types/trainers.types';
import Image from 'next/image';

export function TrainersGrid() {
  

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Our <span className="lime-green">Expert</span> Team
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Each trainer brings unique expertise and proven results. Find the perfect match for your fitness goals and training style.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trainer:TrainersTypes, index:number) => (
            <Card key={index} className="border-0  shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="relative ">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  className="inset-0 w-full  object-cover group-hover:scale-110 transition-transform duration-300"
                  width={250}
                  height={250}
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-lime-green text-black font-medium">
                    {trainer.specialty}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center">
                    <Star className="h-4 w-4 text-yellow-500 fill-current mr-1" />
                    <span className="text-sm font-semibold text-black">{trainer.rating}</span>
                  </div>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-black mb-2">{trainer.name}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{trainer.bio}</p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-gray-500">
                    <Award className="h-4 w-4 mr-2" />
                    {trainer.experience} experience
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="h-4 w-4 mr-2" />
                    {trainer.availability}
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {trainer.certifications.map((cert, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {cert}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Link href={`/trainers/${trainer.id}`} className="flex-1">
                    <Button variant="outline" className="w-full border-electric-blue electric-blue hover:bg-electric-blue hover:text-white">
                      View Profile
                    </Button>
                  </Link>
                  <Link href={`/book/${trainer.id}`} className="flex-1">
                    <Button className="w-full bg-lime-green hover:bg-lime-green/90 text-black">
                      Book Session
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}