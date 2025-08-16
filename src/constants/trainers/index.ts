import { TrainersSpecialtiesTypes, TrainersTypes } from "@/types/trainers.types";
import { 
  Dumbbell, 
  Zap, 
  Heart, 
  Target, 
  Users, 
  Shield,
  TrendingUp,
  Activity
} from 'lucide-react';
export const trainers:TrainersTypes[] = [
    {
      id: 'mike-johnson',
      name: "Mike Johnson",
      specialty: "Strength Training",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      rating: 4.9,
      experience: "8 years",
      certifications: ["NASM-CPT", "NSCA-CSCS"],
      bio: "Specializes in powerlifting and strength development with proven track record of helping clients achieve PRs.",
      availability: "Mon-Fri: 6AM-2PM"
    },
    {
      id: 'sarah-williams',
      name: "Sarah Williams",
      specialty: "HIIT & Cardio",
      image: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      rating: 4.8,
      experience: "6 years",
      certifications: ["ACE-CPT", "ACSM-EP"],
      bio: "High-energy trainer focused on metabolic conditioning and fat loss through innovative HIIT programs.",
      availability: "Tue-Sat: 5AM-1PM"
    },
    {
      id: 'david-chen',
      name: "David Chen",
      specialty: "Functional Training",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      rating: 4.9,
      experience: "10 years",
      certifications: ["NASM-CES", "FMS"],
      bio: "Movement specialist helping clients improve mobility, stability, and functional strength for daily life.",
      availability: "Mon-Fri: 7AM-3PM"
    },
    {
      id: 'emma-rodriguez',
      name: "Emma Rodriguez",
      specialty: "Yoga & Pilates",
      image: "https://images.pexels.com/photos/1391498/pexels-photo-1391498.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      rating: 5.0,
      experience: "7 years",
      certifications: ["RYT-500", "PMA-CPT"],
      bio: "Mindful movement expert combining traditional yoga with modern pilates for flexibility and core strength.",
      availability: "Mon-Sun: 6AM-8PM"
    },
    {
      id: 'james-wilson',
      name: "James Wilson",
      specialty: "Sports Performance",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      rating: 4.8,
      experience: "12 years",
      certifications: ["CSCS", "USAW-L1"],
      bio: "Former collegiate athlete specializing in sport-specific training and athletic performance enhancement.",
      availability: "Mon-Fri: 4AM-12PM"
    },
    {
      id: 'lisa-park',
      name: "Lisa Park",
      specialty: "Weight Loss",
      image: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      rating: 4.9,
      experience: "9 years",
      certifications: ["NASM-CPT", "Precision Nutrition L1"],
      bio: "Holistic approach to weight loss combining effective workouts with sustainable nutrition strategies.",
      availability: "Tue-Sat: 8AM-4PM"
    },
    {
      id: 'ryan-foster',
      name: "Ryan Foster",
      specialty: "Rehabilitation",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      rating: 4.9,
      experience: "11 years",
      certifications: ["NASM-CES", "SFMA"],
      bio: "Corrective exercise specialist helping clients recover from injuries and prevent future problems.",
      availability: "Mon-Fri: 9AM-5PM"
    },
    {
      id: 'anna-martinez',
      name: "Anna Martinez",
      specialty: "Group Fitness",
      image: "https://images.pexels.com/photos/1391498/pexels-photo-1391498.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      rating: 4.8,
      experience: "5 years",
      certifications: ["ACE-GFI", "Les Mills"],
      bio: "Energetic group fitness leader creating fun, challenging classes that build community and results.",
      availability: "Mon-Sun: 5AM-7PM"
    },
    {
      id: 'tom-anderson',
      name: "Tom Anderson",
      specialty: "Senior Fitness",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      rating: 5.0,
      experience: "15 years",
      certifications: ["ACSM-CEP", "SilverSneakers"],
      bio: "Specialized in safe, effective fitness programs for active aging and senior wellness.",
      availability: "Mon-Fri: 8AM-2PM"
    }
  ];

  export const trainersSpecialties:TrainersSpecialtiesTypes[] = [
    {
      icon: Dumbbell,
      iconClass:"h-8 w-8 electric-blue",
      title: "Strength Training",
      description: "Build muscle, increase power, and develop functional strength with progressive resistance training.",
      trainers: "8 specialists"
    },
    {
      icon: Zap,
      iconClass:"h-8 w-8 lime-green",
      title: "HIIT & Cardio",
      description: "High-intensity workouts designed to maximize calorie burn and improve cardiovascular fitness.",
      trainers: "6 specialists"
    },
    {
      icon: Heart,
      iconClass:"h-8 w-8 electric-blue",
      title: "Yoga & Mindfulness",
      description: "Improve flexibility, balance, and mental well-being through traditional and modern yoga practices.",
      trainers: "5 specialists"
    },
    {
      icon: Target ,
      iconClass:"h-8 w-8 lime-green",
      title: "Weight Loss",
      description: "Comprehensive programs combining effective workouts with nutrition guidance for sustainable results.",
      trainers: "7 specialists"
    },
    {
      icon: Users ,
      iconClass:"h-8 w-8 electric-blue",
      title: "Group Fitness",
      description: "Energetic group classes that build community while delivering challenging, fun workouts.",
      trainers: "4 specialists"
    },
    {
      icon: Shield  ,
      iconClass:"h-8 w-8 lime-green",
      title: "Rehabilitation",
      description: "Corrective exercise and injury prevention programs designed by movement specialists.",
      trainers: "3 specialists"
    },
    {
      icon: TrendingUp ,
      iconClass:"h-8 w-8 electric-blue" ,
      title: "Sports Performance",
      description: "Athletic training programs to enhance performance in specific sports and activities.",
      trainers: "4 specialists"
    },
    {
      icon: Activity,
      iconClass:"h-8 w-8 lime-green",
      title: "Senior Fitness",
      description: "Safe, effective programs designed specifically for active aging and senior wellness.",
      trainers: "2 specialists"
    }
  ];