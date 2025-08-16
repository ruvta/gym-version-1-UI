import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Navigation, Car, Bus } from 'lucide-react';

export function ContactMap() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Find <span className="lime-green">Our Location</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conveniently located in the heart of the city with easy access and free parking.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden shadow-2xl">
              <CardContent className="p-0">
                <div className="bg-gray-200 h-96 flex items-center justify-center relative overflow-hidden">
                  {/* Placeholder for Google Maps */}
                  <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/20 to-lime-green/20"></div>
                  <div className="text-center z-10">
                    <MapPin className="h-16 w-16 electric-blue mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-black mb-2">FitZone Gym</h3>
                    <p className="text-gray-600">123 Fitness Street, Gym City, GC 12345</p>
                    <Button className="mt-4 bg-lime-green hover:bg-lime-green/90 text-black">
                      <Navigation className="mr-2 h-4 w-4" />
                      Get Directions
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Location Info */}
          <div className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <MapPin className="h-6 w-6 lime-green mr-3" />
                  <h3 className="text-lg font-bold text-black">Address</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  123 Fitness Street<br />
                  Gym City, GC 12345<br />
                  United States
                </p>
                <Button variant="outline" className="w-full border-electric-blue electric-blue hover:bg-electric-blue hover:text-white">
                  Copy Address
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Car className="h-6 w-6 electric-blue mr-3" />
                  <h3 className="text-lg font-bold text-black">Parking</h3>
                </div>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Free parking for all members</li>
                  <li>• 200+ parking spaces</li>
                  <li>• Well-lit and secure</li>
                  <li>• Accessible parking available</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Bus className="h-6 w-6 lime-green mr-3" />
                  <h3 className="text-lg font-bold text-black">Public Transport</h3>
                </div>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Bus routes: 15, 22, 45</li>
                  <li>• Metro: Green Line (Fitness St.)</li>
                  <li>• 2 blocks from main station</li>
                  <li>• Bike racks available</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Nearby Landmarks */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-black text-center mb-8">
            <span className="electric-blue">Nearby</span> Landmarks
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { name: "City Mall", distance: "0.2 miles", type: "Shopping" },
              { name: "Central Park", distance: "0.5 miles", type: "Recreation" },
              { name: "Metro Station", distance: "0.3 miles", type: "Transport" },
              { name: "Healthy Eats Café", distance: "0.1 miles", type: "Dining" }
            ].map((landmark, index) => (
              <Card key={index} className="border-0 shadow-lg text-center">
                <CardContent className="p-6">
                  <h4 className="font-bold text-black mb-1">{landmark.name}</h4>
                  <p className="text-lime-green font-medium text-sm mb-1">{landmark.distance}</p>
                  <p className="text-gray-500 text-xs">{landmark.type}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}