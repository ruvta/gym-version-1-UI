import { Button } from '@/components/ui/button';
import { ArrowRight, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function ContactHero() {
  return (
    <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}

      <Image
        src="https://images.pexels.com/photos/2294361/pexels-photo-2294361.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
        alt="Friendly gym staff at reception"
        className="w-full h-full object-cover absolute inset-0"
        fill
      />
      <div className="absolute inset-0 bg-black/50"></div>


      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 my-8">
        <div className="flex items-center justify-center mb-4 pt-4">
          <MessageCircle className="h-8 w-8 lime-green mr-3" />
          <span className="text-lime-green font-semibold uppercase tracking-wide">Contact Us</span>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Let&apos;s <span className="electric-blue">Connect</span>
        </h1>

        <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
          Ready to start your fitness journey? Have questions about our programs?
          We&apos;re here to help you every step of the way.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/join">
            <Button
              size="lg"
              className="bg-lime-green hover:bg-lime-green/90 text-black font-semibold text-lg px-8 py-4 h-auto"
            >
              Join Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>

          <Link href="/trial">
            <Button
              variant="outline"
              size="lg"
              className="border-electric-blue electric-blue hover:bg-electric-blue hover:text-white text-lg px-8 py-4 h-auto"
            >
              Schedule Tour
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}