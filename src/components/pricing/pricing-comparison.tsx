import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, X } from 'lucide-react';

export function PricingComparison() {
  const features = [
    {
      category: "Gym Access",
      items: [
        { name: "24/7 facility access", basic: true, premium: true, elite: true },
        { name: "Cardio equipment", basic: true, premium: true, elite: true },
        { name: "Strength equipment", basic: true, premium: true, elite: true },
        { name: "Free weights", basic: true, premium: true, elite: true },
        { name: "Functional training area", basic: true, premium: true, elite: true }
      ]
    },
    {
      category: "Classes & Training",
      items: [
        { name: "Group fitness classes", basic: false, premium: true, elite: true },
        { name: "Yoga & Pilates classes", basic: false, premium: true, elite: true },
        { name: "HIIT & bootcamp classes", basic: false, premium: true, elite: true },
        { name: "Personal training sessions", basic: false, premium: false, elite: "4/month" },
        { name: "Specialized workshops", basic: false, premium: true, elite: true }
      ]
    },
    {
      category: "Amenities",
      items: [
        { name: "Locker room access", basic: true, premium: true, elite: true },
        { name: "Towel service", basic: false, premium: true, elite: true },
        { name: "VIP locker access", basic: false, premium: false, elite: true },
        { name: "Sauna & steam room", basic: false, premium: true, elite: true },
        { name: "Massage therapy", basic: false, premium: false, elite: "2/month" }
      ]
    },
    {
      category: "Services & Support",
      items: [
        { name: "Fitness assessment", basic: true, premium: true, elite: true },
        { name: "Workout plan creation", basic: "Basic", premium: "Advanced", elite: "Personalized" },
        { name: "Nutrition consultations", basic: false, premium: true, elite: true },
        { name: "Progress tracking", basic: false, premium: true, elite: true },
        { name: "Priority support", basic: false, premium: false, elite: true }
      ]
    },
    {
      category: "Guest & Social",
      items: [
        { name: "Guest passes per month", basic: false, premium: "2", elite: "Unlimited" },
        { name: "Member events", basic: false, premium: true, elite: true },
        { name: "Community challenges", basic: false, premium: true, elite: true },
        { name: "Social media features", basic: false, premium: true, elite: true }
      ]
    },
    {
      category: "Perks & Discounts",
      items: [
        { name: "Supplement store discount", basic: false, premium: "10%", elite: "20%" },
        { name: "Partner gym access", basic: false, premium: false, elite: true },
        { name: "Complimentary smoothies", basic: false, premium: false, elite: "Daily" },
        { name: "Merchandise discount", basic: false, premium: "15%", elite: "25%" }
      ]
    }
  ];

  const renderFeatureValue = (value: boolean | string) => {
    if (value === true) {
      return <Check className="h-5 w-5 lime-green mx-auto" />;
    } else if (value === false) {
      return <X className="h-5 w-5 text-gray-400 mx-auto" />;
    } else {
      return <span className="text-sm font-medium text-black">{value}</span>;
    }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Feature <span className="electric-blue">Comparison</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Compare all features across our membership plans to find the perfect fit for your needs.
          </p>
        </div>

        <Card className="border-0 shadow-xl overflow-hidden">
          <CardHeader className="bg-black text-white hidden sm:block">
            <div className="grid grid-cols-4 gap-4">
              <div></div>
              <CardTitle className="text-center">Basic</CardTitle>
              <CardTitle className="text-center lime-green">Premium</CardTitle>
              <CardTitle className="text-center electric-blue">Elite</CardTitle>
            </div>
            <div className="grid grid-cols-4 gap-4 mt-4">
              <div></div>
              <div className="text-center">
                <div className="text-2xl font-bold">$49</div>
                <div className="text-sm text-gray-300">/month</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">$79</div>
                <div className="text-sm text-gray-300">/month</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">$129</div>
                <div className="text-sm text-gray-300">/month</div>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            {features.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <div className="bg-gray-100 px-6 py-4 border-b">
                  <h3 className="font-bold text-black text-lg">{category.category}</h3>
                </div>
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="grid grid-cols-4 gap-4 px-6 py-4 border-b border-gray-100 hover:bg-gray-50">
                    <div className="font-medium text-gray-700">{item.name}</div>
                    <div className="text-center">{renderFeatureValue(item.basic)}</div>
                    <div className="text-center">{renderFeatureValue(item.premium)}</div>
                    <div className="text-center">{renderFeatureValue(item.elite)}</div>
                  </div>
                ))}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Mobile-friendly version */}
        <div className="md:hidden mt-8 space-y-6">
          {['Basic', 'Premium', 'Elite'].map((plan, planIndex) => (
            <Card key={planIndex} className="border-0 shadow-lg">
              <CardHeader className={`text-center ${plan === 'Premium' ? 'bg-lime-green text-black' :
                plan === 'Elite' ? 'bg-electric-blue text-white' : 'bg-gray-100'
                }`}>
                <CardTitle className="text-xl">{plan}</CardTitle>
                <div className="text-2xl font-bold">
                  ${plan === 'Basic' ? '49' : plan === 'Premium' ? '79' : '129'}
                  <span className="text-sm font-normal">/month</span>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                {features.map((category, categoryIndex) => (
                  <div key={categoryIndex} className="mb-6">
                    <h4 className="font-bold text-black mb-3">{category.category}</h4>
                    <div className="space-y-2">
                      {category.items.map((item, itemIndex) => {
                        const value = plan === 'Basic' ? item.basic :
                          plan === 'Premium' ? item.premium : item.elite;
                        return (
                          <div key={itemIndex} className="flex items-center justify-between">
                            <span className="text-gray-700">{item.name}</span>
                            {renderFeatureValue(value)}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}