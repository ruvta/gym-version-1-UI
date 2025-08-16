import {  FeaturedProgramsProps, HighlightProps,  MembershipBeneFitProps,  SuccessStoriesProps } from '@/types/home.types';
import { Clock, Dumbbell, Users, Shield, Zap, Heart } from 'lucide-react';




export const highlights: HighlightProps[] = [
  {
    icon: Dumbbell ,
    iconClass:'h-8 w-8 electric-blue',
    title: "Premium Equipment",
    description: "State-of-the-art machines and free weights from top brands for every fitness level."
  },
  {
    icon: Shield ,
    iconClass:"h-8 w-8 lime-green",
    title: "Spotless Clean",
    description: "Hospital-grade sanitization protocols ensure a safe and hygienic environment."
  },
  {
    icon: Clock ,
    iconClass:'h-8 w-8 electric-blue',
    title: "24/7 Access",
    description: "Train on your schedule with round-the-clock access for all members."
  },
  {
    icon: Users,
    iconClass:'h-8 w-8 lime-green',
    title: "Training Zones",
    description: "Specialized areas for cardio, strength training, functional fitness, and group classes."
  },
  {
    icon: Zap  ,
    iconClass:"h-8 w-8 electric-blue",
    title: "High Energy",
    description: "Motivating atmosphere with premium sound systems and energizing lighting."
  },
  {
    icon: Heart,
    iconClass:'h-8 w-8 lime-green',
    title: "Wellness Focus",
    description: "Holistic approach combining fitness, nutrition, and mental wellness programs."
  }
];

export const    membershipBenefits:MembershipBeneFitProps = [
    "Unlimited gym access 24/7",
    "Free fitness assessment",
    "Personalized workout plans",
    "Access to all group classes",
    "Guest passes (2 per month)",
    "Locker and towel service",
    "Nutrition consultations",
    "Mobile app with progress tracking",
    "Community events and challenges",
    "No long-term contracts"
  ];

  export   const successStories:SuccessStoriesProps[] = [
    {
      name: "Sarah Johnson",
      achievement: "Lost 30 lbs in 4 months",
      image: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      quote: "FitZone transformed not just my body, but my entire lifestyle. The trainers are incredible and the community is so supportive!",
      rating: 5
    },
    {
      name: "Mike Chen",
      achievement: "Gained 20 lbs of muscle",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      quote: "The personalized training program helped me achieve my strength goals faster than I ever imagined possible.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      achievement: "Marathon ready in 6 months",
      image: "https://images.pexels.com/photos/1391498/pexels-photo-1391498.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      quote: "From couch to marathon! The cardio programs and nutrition guidance made all the difference in my endurance training.",
      rating: 5
    }
  ];


  export const featuredPrograms:FeaturedProgramsProps[] = [
    {
      title: "HIIT Bootcamp",
      category: "High Intensity",
      image: "https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      duration: "45 min",
      participants: "12 max",
      level: "Intermediate",
      description: "High-intensity interval training that torches calories and builds strength.",
      times: ["6:00 AM", "12:00 PM", "6:00 PM"]
    },
    {
      title: "Yoga Flow",
      category: "Mind & Body",
      image: "https://images.pexels.com/photos/317155/pexels-photo-317155.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      duration: "60 min",
      participants: "20 max",
      level: "All Levels",
      description: "Dynamic flow sequences to improve flexibility, strength, and mindfulness.",
      times: ["7:00 AM", "5:30 PM", "7:30 PM"]
    },
    {
      title: "Strength Training",
      category: "Muscle Building",
      image: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      duration: "50 min",
      participants: "8 max",
      level: "Beginner",
      description: "Build lean muscle and increase strength with progressive weight training.",
      times: ["9:00 AM", "1:00 PM", "7:00 PM"]
    }
  ];

  export const heroBGImage = '/hero-bg.webp';
  export const heroMemberShipImage = '/membership-image.webp';