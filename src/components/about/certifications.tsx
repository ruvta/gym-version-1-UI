import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle } from 'lucide-react';
import { aboutCertificatesImage, aboutCertifications, aboutTrainerCertifications } from '@/constants/about';
import Image from 'next/image';

export function Certifications() {
  
  



  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            <span className="lime-green">Certifications</span> & Standards
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We maintain the highest industry standards and certifications to ensure your safety, 
            success, and satisfaction.
          </p>
        </div>

        {/* Facility Certifications */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-black text-center mb-8">Facility Certifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutCertifications.map((cert, index) => {
              const icon = < cert.icon className={cert.iconClass}/>
              return(
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
                <CardContent className="p-6">
                  <div className="mb-4 flex justify-center">
                    {icon}
                  </div>
                  <Badge className="mb-3 bg-gray-100 text-gray-800">{cert.year}</Badge>
                  <h4 className="font-bold text-black mb-2">{cert.title}</h4>
                  <p className="text-sm text-gray-600">{cert.description}</p>
                </CardContent>
              </Card>
            )})}
          </div>
        </div>

        {/* Trainer Certifications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold text-black mb-6">
              Expert <span className="electric-blue">Trainer</span> Certifications
            </h3>
            <p className="text-lg text-gray-600 mb-8">
              Our trainers hold multiple certifications from the industry&aspo;s most respected organizations. 
              Every team member maintains current certifications and participates in ongoing education 
              to stay at the forefront of fitness science.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {aboutTrainerCertifications.map((cert:string, index:number) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="h-5 w-5 lime-green mr-3 flex-shrink-0" />
                  <span className="text-gray-700">{cert}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <Image
              src={aboutCertificatesImage}
              alt="Certified trainers in action"
              className="w-full  object-cover rounded-lg shadow-2xl inset-0"
              width={768}
              height={768}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-lg"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h4 className="text-xl font-bold mb-2">50+ Certified Trainers</h4>
              <p className="text-sm">Average 8+ years experience</p>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <Card className="bg-black text-white border-0">
            <CardContent className="p-8 py-16">
              <h4 className="text-2xl font-bold mb-4">
                Trusted by <span className="lime-green">5,000+</span> Members
              </h4>
              <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                Our commitment to excellence and safety has earned us the trust of thousands of members 
                and recognition from industry leaders.
              </p>
              <div className="flex justify-center items-center space-x-8">
                <div className="text-center">
                  <div className="text-3xl font-bold lime-green">98%</div>
                  <div className="text-sm text-gray-400">Member Satisfaction</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold electric-blue">0</div>
                  <div className="text-sm text-gray-400">Safety Incidents</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold lime-green">9</div>
                  <div className="text-sm text-gray-400">Years Excellence</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}