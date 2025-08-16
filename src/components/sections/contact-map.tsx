import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Link from 'next/link';

export function ContactMap() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
              Visit Our <span className="lime-green">Location</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Come experience FitZone for yourself. Schedule a tour, meet our trainers, 
              and see why we&apos;re the premier fitness destination in the city.
            </p>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="bg-lime-green p-3 rounded-full">
                  <MapPin className="h-6 w-6 text-black" />
                </div>
                <div>
                  <h3 className="font-semibold text-black">Address</h3>
                  <p className="text-gray-600">123 Fitness Street, Gym City, GC 12345</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-electric-blue p-3 rounded-full">
                  <Phone className="h-6 w-6 text-black" />
                </div>
                <div>
                  <h3 className="font-semibold text-black">Phone</h3>
                  <p className="text-gray-600">(555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-lime-green p-3 rounded-full">
                  <Mail className="h-6 w-6 text-black" />
                </div>
                <div>
                  <h3 className="font-semibold text-black">Email</h3>
                  <p className="text-gray-600">info@fitzone.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-electric-blue p-3 rounded-full">
                  <Clock className="h-6 w-6 text-black" />
                </div>
                <div>
                  <h3 className="font-semibold text-black">Hours</h3>
                  <div className="text-gray-600">
                    <p>Mon-Fri: 5:00 AM - 11:00 PM</p>
                    <p>Sat-Sun: 6:00 AM - 10:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button 
                  size="lg" 
                  className="bg-lime-green hover:bg-lime-green/90 text-black font-semibold px-8 py-4 h-auto"
                >
                  Schedule Tour
                </Button>
              </Link>
              
              <Link href="/join">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-electric-blue electric-blue hover:bg-electric-blue hover:text-white px-8 py-4 h-auto"
                >
                  Join Today
                </Button>
              </Link>
            </div>
          </div>

          {/* Map */}
          <div>
            <Card className="overflow-hidden shadow-2xl">
              <CardContent className="p-0">
                <div className="bg-gray-200 h-96 flex items-center justify-center relative overflow-hidden">
                  {/* Placeholder for Google Maps */}
                  <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/20 to-lime-green/20"></div>
                  <div className="text-center z-10">
                    <MapPin className="h-16 w-16 electric-blue mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-black mb-2">FitZone Location</h3>
                    <p className="text-gray-600">Interactive map coming soon</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Quick stats */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              <Card className="text-center">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold lime-green">15,000</div>
                  <div className="text-sm text-gray-600">Sq Ft Facility</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold electric-blue">200+</div>
                  <div className="text-sm text-gray-600">Equipment Pieces</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold lime-green">Free</div>
                  <div className="text-sm text-gray-600">Parking</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}