import { AboutCertificationsTypes, GymRulesProps } from "@/types/about.types";
import { HighlightProps, MembershipBeneFitProps } from "@/types/home.types";
import { Heart, Target, Users } from 'lucide-react';
import { Dumbbell, Waves, Zap, Shield, Coffee, Car } from 'lucide-react';
import { Award,  Star, CheckCircle } from 'lucide-react';

  export const aboutHeroBG = '/about-hero-bg.webp';
  export const aboutFacilitiesStrengthImage = '/about-facilities-strength.jpeg';
  export const aboutFacilitiesGroupImage = '/about-facilities-group-studio.webp';
  export const aboutFacilitiesCardioImage = '/about-facilities-cardio-theatre.webp';
  export const aboutCertificatesImage = '/about-certificates-image.webp';

export   const aboutStory:HighlightProps[] = [
    {
      icon: Heart,
      iconClass:'h-8 w-8 lime-green',
      title: "Passion for Fitness",
      description: "We believe fitness should be accessible, enjoyable, and transformative for everyone."
    },
    {
      icon: Target ,
      iconClass:'h-8 w-8 electric-blue',
      title: "Goal-Oriented",
      description: "Every program is designed with clear objectives and measurable results in mind."
    },
    {
      icon: Users ,
      iconClass:"h-8 w-8 lime-green",
      title: "Community First",
      description: "We foster an inclusive environment where everyone feels welcome and supported."
    }
  ];

  export const aboutFacilities :HighlightProps[]= [
    {
      icon: Dumbbell,
      iconClass:"h-8 w-8 electric-blue",
      title: "Strength Training Zone",
      description: "15,000 sq ft of premium free weights, machines, and functional training equipment."
    },
    {
      icon: Zap,
      iconClass:"h-8 w-8 lime-green",
      title: "Cardio Theater",
      description: "State-of-the-art cardio equipment with personal entertainment systems and city views."
    },
    {
      icon: Waves,
      iconClass:"h-8 w-8 electric-blue",
      title: "Group Fitness Studios",
      description: "Three dedicated studios for yoga, HIIT, dance, and specialty classes."
    },
    {
      icon: Shield ,
      iconClass:"h-8 w-8 lime-green",
      title: "Locker Rooms & Spa",
      description: "Luxury amenities including saunas, steam rooms, and premium shower facilities."
    },
    {
      icon: Coffee,
      iconClass:"h-8 w-8 electric-blue",
      title: "Nutrition Bar",
      description: "Fresh smoothies, protein shakes, and healthy snacks to fuel your workouts."
    },
    {
      icon: Car,
      iconClass:"h-8 w-8 lime-green",
      title: "Free Parking",
      description: "Convenient, secure parking for all members with 24/7 access."
    }
  ];

  export const aboutRules:GymRulesProps[] = [
    {
      type: 'do',
      text: 'Wipe down equipment after use'
    },
    {
      type: 'do',
      text: 'Wear appropriate workout attire and closed-toe shoes'
    },
    {
      type: 'do',
      text: 'Return weights and equipment to designated areas'
    },
    {
      type: 'do',
      text: 'Respect other members and maintain a positive attitude'
    },
    {
      type: 'do',
      text: 'Follow posted time limits on cardio equipment during peak hours'
    },
    {
      type: 'dont',
      text: 'Use mobile phones in quiet zones or during classes'
    },
    {
      type: 'dont',
      text: 'Drop weights or slam equipment'
    },
    {
      type: 'dont',
      text: 'Reserve equipment for extended periods'
    },
    {
      type: 'dont',
      text: 'Bring outside food or drinks (water bottles are welcome)'
    },
    {
      type: 'dont',
      text: 'Use equipment if you\'re feeling unwell'
    }
  ];


  export const aboutCertifications :AboutCertificationsTypes[]= [
    {
      icon: Award  ,
      iconClass:'h-12 w-12 lime-green',
      title: "ACSM Certified Facility",
      description: "American College of Sports Medicine certified for safety and excellence standards.",
      year: "2023"
    },
    {
      icon: Shield,
      iconClass:"h-12 w-12 electric-blue",
      title: "IHRSA Member",
      description: "International Health, Racquet & Sportsclub Association member in good standing.",
      year: "2020"
    },
    {
      icon: Star ,
      iconClass:'h-12 w-12 lime-green',
      title: "5-Star Safety Rating",
      description: "Highest safety rating from the National Fitness Safety Board.",
      year: "2023"
    },
    {
      icon: CheckCircle ,
      iconClass:'h-12 w-12 electric-blue',
      title: "ISO 9001 Certified",
      description: "International standard for quality management systems certification.",
      year: "2022"
    }
  ];

  export   const aboutTrainerCertifications:MembershipBeneFitProps = [
    "NASM (National Academy of Sports Medicine)",
    "ACE (American Council on Exercise)",
    "ACSM (American College of Sports Medicine)",
    "NSCA (National Strength and Conditioning Association)",
    "RYT 200/500 (Registered Yoga Teacher)",
    "CPR/AED Certified",
    "Precision Nutrition Certified",
    "TRX Suspension Training Certified"
  ];


  export const aboutFacilitiesExtraContent = [
    {
      image:aboutFacilitiesStrengthImage,
      heading:'Strength Zone'
    },
    {
      image:aboutFacilitiesGroupImage,
      heading:'Group Studios'
    },
    {
      image:aboutFacilitiesCardioImage,
      heading:'Cardio Theater'
    },
  ]



