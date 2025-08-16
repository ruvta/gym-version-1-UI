import { Button } from '@/components/ui/button';
import { aboutHeroBG } from '@/constants/about';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function AboutHero() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}

      <Image
        src={aboutHeroBG}
        alt="Modern gym interior with equipment"
        className="w-full h-full object-cover absolute inset-0"
        fill
      />
      <div className="absolute inset-0 bg-black/50 "></div>


      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          About <span className="lime-green">FitZone</span>
        </h1>

        <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
          More than just a gym - we&apos;re a community dedicated to transforming lives through fitness,
          wellness, and unwavering support.
        </p>

        <Link href="/join">
          <Button
            size="lg"
            className="bg-lime-green hover:bg-lime-green/90 text-black font-semibold text-lg px-8 py-4 h-auto"
          >
            Join Our Community
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </div>
    </section>
  );
}