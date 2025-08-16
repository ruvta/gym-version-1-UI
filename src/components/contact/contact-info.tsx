import { Card, CardContent } from '@/components/ui/card';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle,
  Facebook,
  Instagram,
  Twitter
} from 'lucide-react';

export function ContactInfo() {
  const contactMethods = [
    {
      icon: <MapPin className="h-6 w-6 lime-green" />,
      title: "Visit Us",
      details: [
        "123 Fitness Street",
        "Gym City, GC 12345",
        "Free parking available"
      ]
    },
    {
      icon: <Phone className="h-6 w-6 electric-blue" />,
      title: "Call Us",
      details: [
        "(555) 123-4567",
        "Mon-Fri: 6AM-10PM",
        "Sat-Sun: 7AM-9PM"
      ]
    },
    {
      icon: <Mail className="h-6 w-6 lime-green" />,
      title: "Email Us",
      details: [
        "info@fitzone.com",
        "support@fitzone.com",
        "We reply within 24 hours"
      ]
    },
    {
      icon: <MessageCircle className="h-6 w-6 electric-blue" />,
      title: "Live Chat",
      details: [
        "Available on our website",
        "Mon-Fri: 9AM-6PM",
        "Instant responses"
      ]
    }
  ];

  const hours = [
    { day: "Monday - Friday", hours: "5:00 AM - 11:00 PM" },
    { day: "Saturday", hours: "6:00 AM - 10:00 PM" },
    { day: "Sunday", hours: "6:00 AM - 10:00 PM" },
    { day: "Holidays", hours: "8:00 AM - 6:00 PM" }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-black mb-4">
            Get in <span className="electric-blue">Touch</span>
          </h2>
          <p className="text-gray-600">
            Multiple ways to reach us. Choose what works best for you.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {contactMethods.map((method, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    {method.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-black mb-2">{method.title}</h3>
                    {method.details.map((detail, i) => (
                      <p key={i} className="text-gray-600 text-sm">{detail}</p>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Hours */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-8">
            <div className="flex items-center mb-6">
              <Clock className="h-6 w-6 lime-green mr-3" />
              <h3 className="text-xl font-bold text-black">Operating Hours</h3>
            </div>
            <div className="space-y-3">
              {hours.map((schedule, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                  <span className="font-medium text-gray-700">{schedule.day}</span>
                  <span className="text-gray-600">{schedule.hours}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Social Media */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-8 text-center">
            <h3 className="text-xl font-bold text-black mb-6">Follow Us</h3>
            <div className="flex justify-center space-x-6">
              <a 
                href="#" 
                className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center text-white hover:bg-pink-700 transition-colors"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center text-white hover:bg-blue-500 transition-colors"
              >
                <Twitter className="h-6 w-6" />
              </a>
            </div>
            <p className="text-gray-600 mt-4 text-sm">
              Stay updated with fitness tips, class schedules, and community events
            </p>
          </CardContent>
        </Card>

        {/* Emergency Contact */}
        <div className="mt-8 text-center">
          <Card className="bg-red-50 border-red-200">
            <CardContent className="p-6">
              <h4 className="font-bold text-red-800 mb-2">Emergency Contact</h4>
              <p className="text-red-700 text-sm">
                For urgent matters outside business hours, call: <strong>(555) 911-HELP</strong>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}