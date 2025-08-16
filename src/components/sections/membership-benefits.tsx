import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {  heroMemberShipImage, membershipBenefits } from '@/constants/home';
import { Check, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function MembershipBenefits() {


  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <div className="flex items-center mb-4">
              <Star className="h-6 w-6 lime-green mr-2" />
              <span className="text-lime-green font-semibold uppercase tracking-wide">Premium Membership</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
              Unlock Your Full <span className="electric-blue">Potential</span>
            </h2>
            
            <p className="text-xl text-gray-600 mb-8">
              Our comprehensive membership includes everything you need to transform your fitness journey. 
              From expert guidance to premium amenities, we&apos;ve got you covered.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {membershipBenefits.map((benefit:string, index:number) => (
                <div key={index} className="flex items-center space-x-3">
                  <Check className="h-5 w-5 lime-green flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/pricing">
                <Button 
                  size="lg" 
                  className="bg-lime-green hover:bg-lime-green/90 text-black font-semibold px-8 py-4 h-auto"
                >
                  View Membership Plans
                </Button>
              </Link>
              
              <Link href="/trial">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-electric-blue electric-blue hover:bg-electric-blue hover:text-white px-8 py-4 h-auto"
                >
                  Start Free Trial
                </Button>
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <Card className="overflow-hidden border-0 shadow-2xl">
              <CardContent className="p-0 relative h-96 ">
                <Image
                  src={heroMemberShipImage}
                  alt="Personal trainer helping member with workout"
                  className="w-full object-cover"
                  fill
                />
              </CardContent>
            </Card>
            
            {/* Floating stats card */}
            <Card className="absolute -bottom-6 -left-6 bg-white shadow-xl">
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-black">98%</div>
                  <div className="text-sm text-gray-600">Member Satisfaction</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}