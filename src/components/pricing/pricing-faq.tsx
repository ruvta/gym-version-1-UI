'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronDown, ChevronUp } from 'lucide-react';

export function PricingFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "Are there any enrollment fees or contracts?",
      answer: "No! We believe in transparency and flexibility. There are no enrollment fees, and all our memberships are month-to-month with no long-term contracts required. You can cancel anytime with 30 days notice."
    },
    {
      question: "Can I freeze or pause my membership?",
      answer: "Yes, you can freeze your membership for up to 3 months per year for medical reasons, travel, or other circumstances. Freezes can be done online through your member portal or by speaking with our front desk team."
    },
    {
      question: "What's included with the guest passes?",
      answer: "Guest passes allow you to bring friends or family members to experience FitZone. Premium members get 2 passes per month, Elite members get unlimited passes. Guests have access to all gym equipment and can join you in group classes (subject to availability)."
    },
    {
      question: "How do personal training sessions work?",
      answer: "Elite members receive 4 personal training sessions per month included in their membership. Sessions are 60 minutes long and can be scheduled with any of our certified trainers. Additional sessions can be purchased at member rates."
    },
    {
      question: "Can I upgrade or downgrade my membership?",
      answer: "Absolutely! You can change your membership level at any time. Upgrades take effect immediately, while downgrades take effect at your next billing cycle. There are no fees for membership changes."
    },
    {
      question: "What happens if I travel frequently?",
      answer: "Elite members have access to our partner gym network, allowing you to work out at participating gyms nationwide. All members can freeze their membership for travel periods longer than 2 weeks."
    },
    {
      question: "Are there family or corporate discounts?",
      answer: "Yes! We offer family plans starting with 15% off for 2 members, 20% off for 3+ members. Corporate memberships are available for companies with 10+ employees. Contact us for custom pricing."
    },
    {
      question: "What's your cancellation policy?",
      answer: "You can cancel your membership anytime with 30 days written notice. We also offer a 7-day money-back guarantee for new members. No cancellation fees or penalties apply."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Frequently Asked <span className="lime-green">Questions</span>
          </h2>
          <p className="text-xl text-gray-600">
            Get answers to common questions about our membership plans and policies.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="border-2 border-gray-100 hover:border-electric-blue/30 transition-colors">
              <CardContent className="p-0">
                <button
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                >
                  <h3 className="text-lg font-semibold text-black pr-4">{faq.question}</h3>
                  {openIndex === index ? (
                    <ChevronUp className="h-5 w-5 electric-blue flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                
                {openIndex === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Card className="bg-gray-50 border-0">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-black mb-4">Still Have Questions?</h3>
              <p className="text-gray-600 mb-6">
                Our friendly team is here to help you choose the perfect membership plan.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="tel:(555) 123-4567" 
                  className="inline-flex items-center justify-center px-6 py-3 bg-lime-green hover:bg-lime-green/90 text-black font-semibold rounded-lg transition-colors"
                >
                  Call (555) 123-4567
                </a>
                <a 
                  href="mailto:info@fitzone.com" 
                  className="inline-flex items-center justify-center px-6 py-3 border-2 border-electric-blue electric-blue hover:bg-electric-blue hover:text-white font-semibold rounded-lg transition-colors"
                >
                  Email Us
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}