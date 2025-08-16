import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function ClassesHero() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}

      <Image
        src="https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
        alt="Group fitness class in action"
        className="w-full h-full object-cover absolute inset-0"
        fill
      />
      <div className="absolute inset-0 bg-black/50"></div>


      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-center mb-4 mt-8">
          <Calendar className="h-8 w-8 lime-green mr-3" />
          <span className="text-lime-green font-semibold uppercase tracking-wide">Fitness Classes</span>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Find Your <span className="electric-blue">Perfect</span> Class
        </h1>

        <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
          From high-energy HIIT sessions to mindful yoga flows, discover classes that match your
          fitness level, schedule, and goals.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link href="/dashboard/classes">
            <Button
              size="lg"
              className="bg-lime-green hover:bg-lime-green/90 text-black font-semibold text-lg px-8 py-4 h-auto"
            >
              Book a Class
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>

          <Link href="/trial">
            <Button
              variant="outline"
              size="lg"
              className="border-electric-blue electric-blue hover:bg-electric-blue hover:text-white text-lg px-8 py-4 h-auto"
            >
              Try Free Class
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold lime-green">50+</div>
            <div className="text-sm md:text-base text-gray-300">Classes Weekly</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold lime-green">15</div>
            <div className="text-sm md:text-base text-gray-300">Class Types</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold lime-green">All</div>
            <div className="text-sm md:text-base text-gray-300">Fitness Levels</div>
          </div>
        </div>
      </div>
    </section>
  );
}