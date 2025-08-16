import { ArrowRight, Play } from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/button';
import Image from 'next/image';
import { heroBGImage } from '@/constants/home';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden ">
      {/* Background Image */}

      <Image
        src={heroBGImage}
        alt="Modern gym with state-of-the-art equipment"
        className="w-full h-full object-cover absolute inset-0 z-0"
        fill
      />

      <div className="absolute inset-0 bg-black/50 "></div>


      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-4 lg:px-8">
        <h1 className="text-4xl md:text-7xl font-bold mb-4 leading-tight mt-4 sm:mt-0">
          Transform Your Body.{' '}
          <span className="bg-gradient-to-r from-[var(--electric-blue)] to-[var(--lime-green)] bg-clip-text text-transparent">
            Empower Your Mind.
          </span>

        </h1>

        <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto">
          Join our fitness community today and unlock your potential with expert trainers,
          cutting-edge equipment, and personalized programs.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 ">
          <Link href="/join" >
            <Button
              size="lg"
              className="bg-lime-green hover:bg-lime-green/90 text-black font-semibold text-lg px-8 py-4 h-auto"
            >
              Join Now - First Session Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>

          <Link href="/trial">
            <Button
              variant="outline"
              size="lg"
              className="border-electric-blue electric-blue hover:bg-electric-blue hover:text-white text-lg px-8 py-4 h-auto"
            >
              <Play className="mr-2 h-5 w-5" />
              Book Free Trial
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold lime-green">5000+</div>
            <div className="text-sm md:text-base text-gray-300">Happy Members</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold lime-green">50+</div>
            <div className="text-sm md:text-base text-gray-300">Expert Trainers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold lime-green">24/7</div>
            <div className="text-sm md:text-base text-gray-300">Access Hours</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-10 hidden md:block  " >
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </div>
      </div>
    </section >
  );
}