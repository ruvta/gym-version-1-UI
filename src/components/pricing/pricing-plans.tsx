import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Zap } from 'lucide-react';
import Link from 'next/link';

export function PricingPlans() {
  const plans = [
    {
      name: "Basic",
      price: 49,
      period: "month",
      description: "Perfect for getting started with your fitness journey",
      badge: null,
      features: [
        "24/7 gym access",
        "Cardio & strength equipment",
        "Locker room access",
        "Free fitness assessment",
        "Mobile app access",
        "Basic workout plans"
      ],
      notIncluded: [
        "Group classes",
        "Personal training",
        "Guest passes",
        "Nutrition consultations"
      ],
      buttonText: "Start Basic",
      buttonStyle: "outline"
    },
    {
      name: "Premium",
      price: 79,
      period: "month",
      description: "Our most popular plan with everything you need",
      badge: { text: "Most Popular", color: "bg-lime-green text-black" },
      features: [
        "Everything in Basic",
        "Unlimited group classes",
        "2 guest passes per month",
        "Towel service",
        "Nutrition consultations",
        "Advanced workout plans",
        "Progress tracking",
        "Priority booking"
      ],
      notIncluded: [
        "Personal training sessions",
        "Massage therapy"
      ],
      buttonText: "Choose Premium",
      buttonStyle: "primary"
    },
    {
      name: "Elite",
      price: 129,
      period: "month",
      description: "Ultimate fitness experience with premium perks",
      badge: { text: "Best Value", color: "bg-electric-blue text-white" },
      features: [
        "Everything in Premium",
        "4 personal training sessions/month",
        "Unlimited guest passes",
        "Massage therapy (2 sessions/month)",
        "Supplement discounts",
        "VIP locker access",
        "Complimentary smoothies",
        "Priority support"
      ],
      notIncluded: [],
      buttonText: "Go Elite",
      buttonStyle: "primary"
    }
  ];

  const annualPlans = [
    {
      name: "Premium Annual",
      monthlyPrice: 79,
      annualPrice: 790,
      savings: 158,
      description: "Save 2 months with annual payment"
    },
    {
      name: "Elite Annual",
      monthlyPrice: 129,
      annualPrice: 1290,
      savings: 258,
      description: "Save 2 months with annual payment"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Membership <span className="lime-green">Plans</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the plan that fits your lifestyle. All memberships include access to our 
            world-class facilities and expert support.
          </p>
        </div>

        {/* Monthly Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <Card key={index} className={`border-2 shadow-lg hover:shadow-xl transition-all duration-300 ${
              plan.badge?.text === "Most Popular" 
                ? "border-lime-green scale-105" 
                : plan.badge?.text === "Best Value"
                ? "border-electric-blue"
                : "border-gray-200"
            }`}>
              <CardHeader className="text-center pb-4">
                {plan.badge && (
                  <Badge className={`${plan.badge.color} mb-4 mx-auto w-fit`}>
                    {plan.badge.text}
                  </Badge>
                )}
                <CardTitle className="text-2xl font-bold text-black mb-2">{plan.name}</CardTitle>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-black">${plan.price}</span>
                  <span className="text-gray-600">/{plan.period}</span>
                </div>
                <p className="text-gray-600">{plan.description}</p>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center">
                      <Check className="h-5 w-5 lime-green mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                  {plan.notIncluded.map((feature, i) => (
                    <div key={i} className="flex items-center opacity-50">
                      <div className="h-5 w-5 mr-3 flex-shrink-0 rounded-full border-2 border-gray-300"></div>
                      <span className="text-gray-500 line-through">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Link href="/join" className="block">
                  <Button 
                    className={`w-full ${
                      plan.buttonStyle === "primary" 
                        ? plan.badge?.text === "Most Popular"
                          ? "bg-lime-green hover:bg-lime-green/90 text-black"
                          : "bg-electric-blue hover:bg-electric-blue/90 text-white"
                        : "border-2 border-gray-300 hover:border-lime-green hover:text-lime-green"
                    }`}
                    variant={plan.buttonStyle === "primary" ? "default" : "outline"}
                  >
                    {plan.buttonText}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Annual Plans */}
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-black mb-4">
              <span className="electric-blue">Save Big</span> with Annual Plans
            </h3>
            <p className="text-lg text-gray-600">
              Pay annually and save the equivalent of 2 months free membership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {annualPlans.map((plan, index) => (
              <Card key={index} className="border-2 border-electric-blue shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="flex items-center justify-center mb-4">
                    <Star className="h-6 w-6 electric-blue mr-2" />
                    <h4 className="text-xl font-bold text-black">{plan.name}</h4>
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-3xl font-bold text-black mb-1">
                      ${plan.annualPrice}
                      <span className="text-lg text-gray-600">/year</span>
                    </div>
                    <div className="text-sm text-gray-500 line-through">
                      ${plan.monthlyPrice * 12}/year
                    </div>
                  </div>
                  
                  <Badge className="bg-lime-green text-black mb-4">
                    Save ${plan.savings}
                  </Badge>
                  
                  <p className="text-gray-600 mb-6">{plan.description}</p>
                  
                  <Link href="/join">
                    <Button className="w-full bg-electric-blue hover:bg-electric-blue/90 text-white">
                      Choose Annual Plan
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center">
              <Zap className="h-6 w-6 lime-green mr-3" />
              <span className="text-gray-700">No enrollment fees</span>
            </div>
            <div className="flex items-center justify-center">
              <Check className="h-6 w-6 lime-green mr-3" />
              <span className="text-gray-700">Cancel anytime</span>
            </div>
            <div className="flex items-center justify-center">
              <Star className="h-6 w-6 lime-green mr-3" />
              <span className="text-gray-700">7-day money back guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}