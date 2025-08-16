'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Dumbbell, 
  Apple, 
  Heart, 
  Target, 
  Users, 
  Zap,
  Brain,
  Clock
} from 'lucide-react';

export function BlogCategories() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    {
      name: 'All',
      icon: <Target className="h-6 w-6" />,
      count: 200,
      color: 'text-gray-600'
    },
    {
      name: 'Strength Training',
      icon: <Dumbbell className="h-6 w-6" />,
      count: 45,
      color: 'electric-blue'
    },
    {
      name: 'Nutrition',
      icon: <Apple className="h-6 w-6" />,
      count: 38,
      color: 'lime-green'
    },
    {
      name: 'Cardio & HIIT',
      icon: <Zap className="h-6 w-6" />,
      count: 32,
      color: 'electric-blue'
    },
    {
      name: 'Wellness',
      icon: <Heart className="h-6 w-6" />,
      count: 28,
      color: 'lime-green'
    },
    {
      name: 'Mental Health',
      icon: <Brain className="h-6 w-6" />,
      count: 25,
      color: 'electric-blue'
    },
    {
      name: 'Workout Plans',
      icon: <Clock className="h-6 w-6" />,
      count: 22,
      color: 'lime-green'
    },
    {
      name: 'Community',
      icon: <Users className="h-6 w-6" />,
      count: 18,
      color: 'electric-blue'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Browse by <span className="lime-green">Category</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find exactly what you&apos;re looking for with our organized content categories.
          </p>
        </div>

        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category.name}
              variant={selectedCategory === category.name ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.name)}
              className={`${
                selectedCategory === category.name
                  ? category.name === 'All' 
                    ? "bg-black hover:bg-black/90 text-white"
                    : category.color === 'lime-green'
                    ? "bg-lime-green hover:bg-lime-green/90 text-black"
                    : "bg-electric-blue hover:bg-electric-blue/90 text-white"
                  : "border-gray-300 hover:border-electric-blue hover:text-electric-blue"
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
              <span className="ml-2 text-xs opacity-75">({category.count})</span>
            </Button>
          ))}
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.slice(1).map((category, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group">
              <CardContent className="p-6 text-center">
                <div className={`mb-4 flex justify-center ${category.color}`}>
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-black mb-2 group-hover:text-electric-blue transition-colors">
                  {category.name}
                </h3>
                <p className="text-gray-600 text-sm mb-3">
                  {category.count} articles
                </p>
                <div className="text-xs text-gray-500">
                  Latest insights and tips
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured Topics */}
        <div className="mt-16 bg-white rounded-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-black mb-4">
              <span className="electric-blue">Trending</span> Topics
            </h3>
            <p className="text-lg text-gray-600">
              Popular topics our community is reading about this month.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "Home Workouts",
              "Meal Prep",
              "Recovery Tips",
              "Motivation",
              "Weight Loss",
              "Muscle Building",
              "Flexibility",
              "Sleep Health"
            ].map((topic, index) => (
              <div key={index} className="text-center p-4 rounded-lg bg-gray-50 hover:bg-lime-green/10 transition-colors cursor-pointer">
                <div className="text-sm font-medium text-gray-700 hover:text-black">
                  #{topic.replace(' ', '').toLowerCase()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}