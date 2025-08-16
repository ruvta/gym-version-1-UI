import { Card, CardContent } from '@/components/ui/card';
import { aboutFacilities,  aboutFacilitiesExtraContent } from '@/constants/about';
import { HighlightProps } from '@/types/home.types';
import Image from 'next/image';


export function Facilities() {
  

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            World-Class <span className="lime-green">Facilities</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Every detail of our 25,000 square foot facility is designed to enhance your fitness journey 
            and provide an unparalleled workout experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {aboutFacilities.map((facility:HighlightProps, index:number) => {
            const icon = <facility.icon className={facility.iconClass}/>
            return(
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="mb-6 flex justify-center">
                  {icon}
                </div>
                <h3 className="text-xl font-bold text-black mb-4">{facility.title}</h3>
                <p className="text-gray-600 leading-relaxed">{facility.description}</p>
              </CardContent>
            </Card>
          )})}
        </div>

        {/* Facility Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {aboutFacilitiesExtraContent.map(content=>(

          <div className="relative overflow-hidden rounded-lg shadow-lg" key={content.heading}>
            <Image
             src={content.image}
              alt="Group fitness studio"
              className="w-full object-cover hover:scale-110 transition-transform duration-300 inset-0"
              width={300}
              height={300}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute bottom-4 left-4 text-white">
              <h4 className="font-bold text-lg">{content.heading}</h4>
            </div>
          </div>
          ))}
          
          
        </div>
      </div>
    </section>
  );
}