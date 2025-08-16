import { Card, CardContent } from '@/components/ui/card';
import { successStories } from '@/constants/home';

import {  SuccessStoriesProps } from '@/types/home.types';
import { Star } from 'lucide-react';
import Image from 'next/image';

export function SuccessStories() {


  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Real People. <span className="lime-green">Real Results.</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Join thousands of members who have transformed their lives with FitZone. 
            Your success story starts here.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {successStories.map((story:SuccessStoriesProps, index:number) => (
            <Card key={index} className="bg-gray-900 border-gray-800 hover:border-electric-blue/50 transition-colors duration-300">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Image
                    src={story.image}
                    alt={story.name}
                    className="rounded-full object-cover mr-4"
                    width={80}
                    height={80}
                  />
                  <div>
                    <h3 className="text-lg font-bold text-white">{story.name}</h3>
                    <p className="lime-green font-medium text-sm">{story.achievement}</p>
                  </div>
                </div>
                
                <div className="flex mb-4">
                  {[...Array(story.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 lime-green fill-current" />
                  ))}
                </div>
                
                <blockquote className="text-gray-300 italic leading-relaxed">
                  &quo;{story.quote}&quo;
                </blockquote>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 bg-gray-900 px-6 py-3 rounded-full">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-lime-green opacity-80"></div>
              ))}
            </div>
            <span className="text-white font-medium ml-4">Join 5,000+ happy members</span>
          </div>
        </div>
      </div>
    </section>
  );
}