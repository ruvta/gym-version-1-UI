import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Users, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { featuredPrograms } from '@/constants/home';
import { FeaturedProgramsProps } from '@/types/home.types';
import Image from 'next/image';

export function FeaturedPrograms() {
  

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Featured <span className="electric-blue">Programs</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our diverse range of classes designed to challenge every fitness level. 
            Expert instruction meets proven results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {featuredPrograms.map((program:FeaturedProgramsProps, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="relative overflow-hidden">
                <Image
                  src={program.image}
                  alt={program.title}
                  className="w-full  object-cover group-hover:scale-110 transition-transform duration-300"
                  width={250}
                  height={250}
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-lime-green text-black font-medium">
                    {program.category}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge variant="secondary" className="bg-white/90">
                    {program.level}
                  </Badge>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-black mb-3">{program.title}</h3>
                <p className="text-gray-600 mb-4">{program.description}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {program.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {program.participants}
                  </div>
                </div>
                
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">Available Times:</p>
                  <div className="flex flex-wrap gap-2">
                    {program.times.map((time, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {time}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <Link href={`/classes/${program.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  <Button className="w-full bg-electric-blue hover:bg-electric-blue/90 text-white">
                    Book Class
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link href="/classes">
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-black text-black hover:bg-black hover:text-white px-8 py-4 h-auto"
            >
              <TrendingUp className="mr-2 h-5 w-5" />
              View All Classes
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}