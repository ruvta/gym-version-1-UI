import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Zap, 
  Heart, 
  Dumbbell, 
  Activity, 
  Music, 
  Waves,
  Target,
  Users
} from 'lucide-react';
import Image from 'next/image';

export function ClassTypes() {
  const classTypes = [
    {
      icon: <Zap className="h-8 w-8 electric-blue" />,
      name: "HIIT Bootcamp",
      description: "High-intensity interval training that combines cardio and strength for maximum calorie burn.",
      duration: "45 min",
      intensity: "High",
      benefits: ["Burns 400-600 calories", "Builds lean muscle", "Improves cardiovascular health"],
      image: "https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      icon: <Heart className="h-8 w-8 lime-green" />,
      name: "Yoga Flow",
      description: "Dynamic sequences that build strength, flexibility, and mindfulness through flowing movements.",
      duration: "60 min",
      intensity: "Low-Medium",
      benefits: ["Increases flexibility", "Reduces stress", "Improves balance"],
      image: "https://images.pexels.com/photos/317155/pexels-photo-317155.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      icon: <Dumbbell className="h-8 w-8 electric-blue" />,
      name: "Strength Training",
      description: "Progressive resistance training to build muscle, increase strength, and improve bone density.",
      duration: "50 min",
      intensity: "Medium-High",
      benefits: ["Builds muscle mass", "Increases strength", "Boosts metabolism"],
      image: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      icon: <Activity className="h-8 w-8 lime-green" />,
      name: "Cardio Blast",
      description: "Heart-pumping cardio workouts using various equipment and bodyweight exercises.",
      duration: "45 min",
      intensity: "High",
      benefits: ["Improves endurance", "Burns calories", "Strengthens heart"],
      image: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      icon: <Music className="h-8 w-8 electric-blue" />,
      name: "Dance Fitness",
      description: "Fun, energetic dance workouts that combine popular music with easy-to-follow choreography.",
      duration: "55 min",
      intensity: "Medium",
      benefits: ["Improves coordination", "Burns calories", "Boosts mood"],
      image: "https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      icon: <Waves className="h-8 w-8 lime-green" />,
      name: "Pilates Core",
      description: "Low-impact exercises focusing on core strength, stability, and controlled movements.",
      duration: "50 min",
      intensity: "Low-Medium",
      benefits: ["Strengthens core", "Improves posture", "Enhances stability"],
      image: "https://images.pexels.com/photos/317155/pexels-photo-317155.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      icon: <Target className="h-8 w-8 electric-blue" />,
      name: "Functional Training",
      description: "Real-world movement patterns that improve daily activities and athletic performance.",
      duration: "45 min",
      intensity: "Medium",
      benefits: ["Improves mobility", "Prevents injury", "Enhances daily function"],
      image: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      icon: <Users className="h-8 w-8 lime-green" />,
      name: "Senior Fitness",
      description: "Safe, effective exercises designed specifically for active aging and senior wellness.",
      duration: "45 min",
      intensity: "Low",
      benefits: ["Maintains mobility", "Improves balance", "Social connection"],
      image: "https://images.pexels.com/photos/2294361/pexels-photo-2294361.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    }
  ];

  const getIntensityColor = (intensity:string) => {
    switch (intensity) {
      case 'Low': return 'bg-green-100 text-green-800';
      case 'Low-Medium': return 'bg-blue-100 text-blue-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Medium-High': return 'bg-orange-100 text-orange-800';
      case 'High': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Class <span className="lime-green">Types</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our diverse range of fitness classes designed to challenge every fitness level 
            and help you achieve your specific goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {classTypes.map((classType, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="relative ">
                <Image
                  src={classType.image}
                  alt={classType.name}
                  className="w-full  object-cover group-hover:scale-110 transition-transform duration-300 inset-0"
                  width={250}
                  height={250}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <Badge className={getIntensityColor(classType.intensity)}>
                    {classType.intensity}
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="flex items-center mb-2">
                    {classType.icon}
                  </div>
                </div>
              </div>
              
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-black">{classType.name}</h3>
                  <Badge variant="outline" className="text-xs">
                    {classType.duration}
                  </Badge>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {classType.description}
                </p>
                
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-black">Key Benefits:</h4>
                  <ul className="space-y-1">
                    {classType.benefits.map((benefit, i) => (
                      <li key={i} className="text-xs text-gray-600 flex items-center">
                        <div className="w-1.5 h-1.5 bg-lime-green rounded-full mr-2 flex-shrink-0"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}