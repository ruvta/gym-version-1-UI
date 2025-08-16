import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

export function StaffPhotos() {
  const leadership = [
    {
      name: "Marcus Johnson",
      role: "Founder & CEO",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      credentials: "NASM-CPT, MBA",
      specialty: "Business Leadership"
    },
    {
      name: "Sarah Williams",
      role: "Head of Training",
      image: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      credentials: "ACSM-CPT, MS Exercise Science",
      specialty: "Program Development"
    },
    {
      name: "David Chen",
      role: "Operations Manager",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      credentials: "ACE-CPT, BS Kinesiology",
      specialty: "Facility Management"
    }
  ];

  const trainers = [
    {
      name: "Emma Rodriguez",
      role: "Senior Trainer",
      image: "https://images.pexels.com/photos/1391498/pexels-photo-1391498.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      credentials: "NSCA-CSCS",
      specialty: "Strength Training"
    },
    {
      name: "Mike Thompson",
      role: "HIIT Specialist",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      credentials: "NASM-CPT",
      specialty: "High Intensity Training"
    },
    {
      name: "Lisa Park",
      role: "Yoga Instructor",
      image: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      credentials: "RYT-500",
      specialty: "Yoga & Mindfulness"
    },
    {
      name: "James Wilson",
      role: "Nutrition Coach",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      credentials: "Precision Nutrition L1",
      specialty: "Nutrition Coaching"
    },
    {
      name: "Anna Martinez",
      role: "Group Fitness Lead",
      image: "https://images.pexels.com/photos/1391498/pexels-photo-1391498.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      credentials: "ACE-GFI",
      specialty: "Group Classes"
    },
    {
      name: "Ryan Foster",
      role: "Rehabilitation Specialist",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      credentials: "NASM-CES",
      specialty: "Corrective Exercise"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Meet Our <span className="electric-blue">Team</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our passionate team of fitness professionals is dedicated to helping you achieve your goals 
            and transform your life through fitness.
          </p>
        </div>

        {/* Leadership Team */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-black text-center mb-8">Leadership Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((member, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className="relative ">
                  <Image
                    src={member.image}
                    alt={member.name}
                    className="w-full  object-cover  transition-transform duration-300 inset-0"
                    width={250}
                    height={250}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t  from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <Badge className="mb-2 bg-lime-green text-black">{member.specialty}</Badge>
                  </div>
                </div>
                <CardContent className="p-6 text-center">
                  <h4 className="text-xl font-bold text-black mb-1">{member.name}</h4>
                  <p className="text-electric-blue font-medium mb-2">{member.role}</p>
                  <p className="text-sm text-gray-600">{member.credentials}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Training Team */}
        <div>
          <h3 className="text-2xl font-bold text-black text-center mb-8">Training Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainers.map((trainer, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className="relative ">
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full  object-cover  transition-transform duration-300 inset-0"
                    width={250}
                    height={250}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <Badge className="bg-electric-blue text-white">{trainer.specialty}</Badge>
                  </div>
                </div>
                <CardContent className="p-6 text-center">
                  <h4 className="text-lg font-bold text-black mb-1">{trainer.name}</h4>
                  <p className="text-lime-green font-medium mb-2">{trainer.role}</p>
                  <p className="text-sm text-gray-600">{trainer.credentials}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Join Team CTA */}
        <div className="mt-16 text-center">
          <Card className="bg-gray-50 border-0">
            <CardContent className="p-8">
              <h4 className="text-2xl font-bold text-black mb-4">Join Our Team</h4>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                We&apos;re always looking for passionate fitness professionals to join our growing team. 
                If you&apos;re certified, experienced, and share our commitment to excellence, we&apos;d love to hear from you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="mailto:careers@fitzone.com" 
                  className="inline-flex items-center justify-center px-6 py-3 bg-lime-green hover:bg-lime-green/90 text-black font-semibold rounded-lg transition-colors"
                >
                  View Open Positions
                </a>
                <a 
                  href="mailto:careers@fitzone.com" 
                  className="inline-flex items-center justify-center px-6 py-3 border-2 border-electric-blue electric-blue hover:bg-electric-blue hover:text-white font-semibold rounded-lg transition-colors"
                >
                  Submit Resume
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}