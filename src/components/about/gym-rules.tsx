import { Card, CardContent } from '@/components/ui/card';
import { aboutRules } from '@/constants/about';
import { GymRulesProps } from '@/types/about.types';
import { CheckCircle, XCircle } from 'lucide-react';

export function GymRules() {
  

  const dos = aboutRules.filter(rule => rule.type === 'do');
  const donts = aboutRules.filter(rule => rule.type === 'dont');

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Gym <span className="electric-blue">Guidelines</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Simple rules to ensure everyone has a safe, comfortable, and productive workout experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Do's */}
          <Card className="border-2 border-lime-green/20 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <CheckCircle className="h-8 w-8 lime-green mr-3" />
                <h3 className="text-2xl font-bold text-black">Please Do</h3>
              </div>
              <ul className="space-y-4">
                {dos.map((rule:GymRulesProps, index:number) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 lime-green mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{rule.text}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Don'ts */}
          <Card className="border-2 border-red-200 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <XCircle className="h-8 w-8 text-red-500 mr-3" />
                <h3 className="text-2xl font-bold text-black">Please Don&aspo;t</h3>
              </div>
              <ul className="space-y-4">
                {donts.map((rule, index) => (
                  <li key={index} className="flex items-start">
                    <XCircle className="h-5 w-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{rule.text}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <Card className="bg-gray-50 border-0">
            <CardContent className="p-8">
              <h4 className="text-xl font-bold text-black mb-4">Questions About Our Guidelines?</h4>
              <p className="text-gray-600 mb-6">
                Our friendly staff is always available to help clarify any rules or answer questions 
                about proper equipment use and gym etiquette.
              </p>
              <div className="text-electric-blue font-semibold">
                Ask any team member or visit the front desk for assistance.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}