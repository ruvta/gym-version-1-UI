import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Heart, Trophy, Clock, Star, Shield } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export function ClassBenefits() {
  const benefits = [
    {
      icon: <Users className="h-8 w-8 lime-green" />,
      title: "Community & Motivation",
      description: "Train alongside like-minded individuals who support and motivate each other to reach new heights."
    },
    {
      icon: <Heart className="h-8 w-8 electric-blue" />,
      title: "Expert Instruction",
      description: "Learn proper form and technique from certified instructors who ensure safe, effective workouts."
    },
    {
      icon: <Trophy className="h-8 w-8 lime-green" />,
      title: "Proven Results",
      description: "Structured programs designed by fitness professionals to deliver measurable results and progress."
    },
    {
      icon: <Clock className="h-8 w-8 electric-blue" />,
      title: "Time Efficient",
      description: "Maximize your workout time with carefully planned sessions that target multiple fitness goals."
    },
    {
      icon: <Star className="h-8 w-8 lime-green" />,
      title: "Variety & Fun",
      description: "Never get bored with our diverse class offerings that keep your workouts fresh and exciting."
    },
    {
      icon: <Shield className="h-8 w-8 electric-blue" />,
      title: "Safe Environment",
      description: "Train in a supportive, non-judgmental space where everyone feels welcome regardless of fitness level."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Why Choose <span className="electric-blue">Group Classes</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Group fitness classes offer unique advantages that can accelerate your fitness journey 
            and make working out more enjoyable and sustainable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="mb-6 flex justify-center">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-black mb-4">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Class Membership Info */}
        <div className="bg-black text-white rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6">
                <span className="lime-green">Unlimited</span> Class Access
              </h3>
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-lime-green rounded-full mr-4"></div>
                  <span>All group classes included with membership</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-electric-blue rounded-full mr-4"></div>
                  <span>Book up to 7 days in advance</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-lime-green rounded-full mr-4"></div>
                  <span>Cancel up to 2 hours before class</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-electric-blue rounded-full mr-4"></div>
                  <span>Small class sizes for personalized attention</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-lime-green rounded-full mr-4"></div>
                  <span>Equipment provided for all classes</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/join">
                  <Button 
                    size="lg" 
                    className="bg-lime-green hover:bg-lime-green/90 text-black font-semibold px-8 py-4 h-auto"
                  >
                    Join Now
                  </Button>
                </Link>
                
                <Link href="/trial">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="border-electric-blue electric-blue hover:bg-electric-blue hover:text-white px-8 py-4 h-auto"
                  >
                    Try Free Class
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative h-80">
              <Image
                src="https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
                alt="Group fitness class"
                className="w-full  object-cover rounded-lg inset-0"
                width={400}
                height={400}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-lg"></div>
              
              {/* Floating stats */}
              <div className="absolute -bottom-6 -left-6 bg-white text-black p-4 rounded-lg shadow-xl">
                <div className="text-2xl font-bold lime-green">50+</div>
                <div className="text-sm">Classes per week</div>
              </div>
              
              <div className="absolute -top-6 -right-6 bg-white text-black p-4 rounded-lg shadow-xl">
                <div className="text-2xl font-bold electric-blue">15</div>
                <div className="text-sm">Class varieties</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}