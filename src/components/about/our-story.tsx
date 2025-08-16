import { Card, CardContent } from '@/components/ui/card';
import { aboutStory } from '@/constants/about';
import { HighlightProps } from '@/types/home.types';
import Image from 'next/image';


export function OurStory() {


  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Story Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
              Our <span className="electric-blue">Story</span>
            </h2>
            
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                Founded in 2015, FitZone began with a simple vision: create a fitness space where 
                everyone feels empowered to achieve their goals. What started as a small neighborhood 
                gym has grown into a premier fitness destination serving over 5,000 members.
              </p>
              
              <p>
                Our founders, former professional athletes and certified trainers, recognized the need 
                for a gym that combines cutting-edge equipment with personalized attention and genuine 
                community support.
              </p>
              
              <p>
                Today, FitZone stands as a testament to what&apos;s possible when passion meets purpose. 
                We&apos;re not just about building stronger bodies – we&apos;re about building stronger lives, 
                stronger communities, and stronger futures.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="relative h-96">
            <Image
              src="https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
              alt="Gym founders and team"
              className="w-full  object-cover rounded-lg shadow-2xl  inset-0"
              
width={768}
height={768}
            />
          </div>
        </div>

        {/* Mission & Values */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-black mb-4">Our Mission & Values</h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We&apos;re committed to providing exceptional fitness experiences that inspire lasting change.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {aboutStory.map((value:HighlightProps, index) => {
            const icon = <value.icon className={value.iconClass}/>
            return(
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="mb-6 flex justify-center">
                  {icon}
                </div>
                <h4 className="text-xl font-bold text-black mb-4">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </CardContent>
            </Card>
          )})}
        </div>
      </div>
    </section>
  );
}