'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, Users, MapPin, Filter } from 'lucide-react';

// ---------- TYPES ----------
type ClassInfo = {
  time: string;
  name: string;
  trainer: string;
  duration: string;
  capacity: string;
  level: string;
  type: string;
  room: string;
};

type Day =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday';

// ---------- COMPONENT ----------
export function ClassSchedule() {
  const [selectedDay, setSelectedDay] = useState<Day>('Monday');
  const [selectedType, setSelectedType] = useState<string>('All');

  const days: Day[] = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday'
  ];

  const classTypes = ['All', 'HIIT', 'Yoga', 'Strength', 'Cardio', 'Dance', 'Pilates'];

  const schedule: Record<Day, ClassInfo[]> = {
    Monday: [
      {
        time: '6:00 AM',
        name: 'Morning HIIT',
        trainer: 'Sarah Williams',
        duration: '45 min',
        capacity: '12/15',
        level: 'Intermediate',
        type: 'HIIT',
        room: 'Studio A'
      },
      {
        time: '7:00 AM',
        name: 'Sunrise Yoga',
        trainer: 'Emma Rodriguez',
        duration: '60 min',
        capacity: '8/20',
        level: 'All Levels',
        type: 'Yoga',
        room: 'Studio B'
      },
      {
        time: '12:00 PM',
        name: 'Lunch Break Strength',
        trainer: 'Mike Johnson',
        duration: '45 min',
        capacity: '6/10',
        level: 'Beginner',
        type: 'Strength',
        room: 'Weight Room'
      },
      {
        time: '6:00 PM',
        name: 'Evening Bootcamp',
        trainer: 'David Chen',
        duration: '50 min',
        capacity: '10/12',
        level: 'Advanced',
        type: 'HIIT',
        room: 'Studio A'
      },
      {
        time: '7:30 PM',
        name: 'Relaxing Yoga Flow',
        trainer: 'Lisa Park',
        duration: '60 min',
        capacity: '15/20',
        level: 'All Levels',
        type: 'Yoga',
        room: 'Studio B'
      }
    ],
    Tuesday: [
      {
        time: '5:30 AM',
        name: 'Early Bird Cardio',
        trainer: 'James Wilson',
        duration: '45 min',
        capacity: '8/15',
        level: 'Intermediate',
        type: 'Cardio',
        room: 'Studio A'
      },
      {
        time: '9:00 AM',
        name: 'Pilates Core',
        trainer: 'Anna Martinez',
        duration: '50 min',
        capacity: '12/15',
        level: 'All Levels',
        type: 'Pilates',
        room: 'Studio B'
      },
      {
        time: '1:00 PM',
        name: 'Power Strength',
        trainer: 'Ryan Foster',
        duration: '45 min',
        capacity: '5/8',
        level: 'Advanced',
        type: 'Strength',
        room: 'Weight Room'
      },
      {
        time: '6:30 PM',
        name: 'Dance Fitness',
        trainer: 'Emma Rodriguez',
        duration: '55 min',
        capacity: '18/25',
        level: 'All Levels',
        type: 'Dance',
        room: 'Studio A'
      }
    ],
    Wednesday: [],
    Thursday: [],
    Friday: [],
    Saturday: [],
    Sunday: []
  };

  const currentSchedule = schedule[selectedDay] || [];
  const filteredSchedule =
    selectedType === 'All'
      ? currentSchedule
      : currentSchedule.filter((class_) => class_.type === selectedType);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-800';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'Advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const getCapacityColor = (capacity: string) => {
    const [current, total] = capacity.split('/').map(Number);
    const percentage = (current / total) * 100;
    if (percentage >= 90) return 'text-red-600';
    if (percentage >= 70) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Class <span className="electric-blue">Schedule</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Browse our weekly schedule and book your favorite classes. All classes are included
            with your membership.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Day Filter */}
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-black mb-3 flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Select Day
              </h3>
              <div className="flex flex-wrap gap-2">
                {days.map((day) => (
                  <Button
                    key={day}
                    variant={selectedDay === day ? 'default' : 'outline'}
                    onClick={() => setSelectedDay(day)}
                    className={
                      selectedDay === day
                        ? 'bg-lime-green hover:bg-lime-green/90 text-black'
                        : 'border-gray-300 hover:border-electric-blue hover:text-electric-blue'
                    }
                  >
                    {day}
                  </Button>
                ))}
              </div>
            </div>

            {/* Type Filter */}
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-black mb-3">Class Type</h3>
              <div className="flex flex-wrap gap-2">
                {classTypes.map((type) => (
                  <Button
                    key={type}
                    variant={selectedType === type ? 'default' : 'outline'}
                    onClick={() => setSelectedType(type)}
                    className={
                      selectedType === type
                        ? 'bg-electric-blue hover:bg-electric-blue/90 text-white'
                        : 'border-gray-300 hover:border-lime-green hover:text-lime-green'
                    }
                  >
                    {type}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Schedule Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSchedule.map((class_, index) => (
            <Card
              key={index}
              className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge className="bg-lime-green text-black font-medium">{class_.type}</Badge>
                  <Badge className={getLevelColor(class_.level)}>{class_.level}</Badge>
                </div>
                <CardTitle className="text-xl text-black">{class_.name}</CardTitle>
                <p className="text-electric-blue font-medium">with {class_.trainer}</p>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    {class_.time}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    {class_.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className={`h-4 w-4 mr-2 ${getCapacityColor(class_.capacity)}`} />
                    <span className={getCapacityColor(class_.capacity)}>{class_.capacity}</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2" />
                    {class_.room}
                  </div>
                </div>

                <Button className="w-full bg-electric-blue hover:bg-electric-blue/90 text-white">
                  Book Class
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredSchedule.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No classes found for the selected filters.</p>
            <p className="text-gray-400">Try selecting different day or class type.</p>
          </div>
        )}
      </div>
    </section>
  );
}
