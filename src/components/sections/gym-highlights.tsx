import { Card, CardContent } from '@/components/ui/card';
import { highlights } from '@/constants/home';
import {  HighlightProps } from '@/types/home.types';

export function GymHighlights() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Why Choose <span className="electric-blue">FitZone</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience fitness like never before with our world-class facilities,
            expert guidance, and community-driven approach to health and wellness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlights.map((highlight: HighlightProps, index) => 
          {
            const icon = <highlight.icon className={highlight.iconClass}/>
            return           (
               <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="mb-6 flex justify-center">{icon}</div>
                <h3 className="text-xl font-bold text-black mb-4">{highlight.title}</h3>
                <p className="text-gray-600 leading-relaxed">{highlight.description}</p>
              </CardContent>
            </Card>
            )
})}
        </div>
      </div>
    </section>
  );
}
