import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, User, ArrowRight, Eye } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

type Category =
  | "Cardio & HIIT"
  | "Nutrition"
  | "Strength Training"
  | "Mental Health"
  | "Wellness"
  | "Workout Plans"
  | "Community";

  const categoryColors: Record<Category, string> = {
  "Cardio & HIIT": "bg-red-100 text-red-800",
  "Nutrition": "bg-green-100 text-green-800",
  "Strength Training": "bg-blue-100 text-blue-800",
  "Mental Health": "bg-purple-100 text-purple-800",
  "Wellness": "bg-pink-100 text-pink-800",
  "Workout Plans": "bg-orange-100 text-orange-800",
  "Community": "bg-indigo-100 text-indigo-800",
};

export function BlogGrid() {
  const blogPosts = [
    {
      id: 'ultimate-hiit-guide',
      title: "The Ultimate HIIT Guide: Maximize Your Workout in Minimal Time",
      excerpt: "Discover how High-Intensity Interval Training can transform your fitness routine with just 20-30 minutes of focused effort.",
      image: "https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Cardio & HIIT",
      author: "Sarah Williams",
      date: "Dec 10, 2024",
      readTime: "8 min read",
      views: "2.1k",
      featured: true
    },
    {
      id: 'nutrition-muscle-building',
      title: "Nutrition for Muscle Building: What to Eat Before and After Workouts",
      excerpt: "Learn the science-backed nutrition strategies that support muscle growth and optimize your training results.",
      image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Nutrition",
      author: "James Wilson",
      date: "Dec 8, 2024",
      readTime: "6 min read",
      views: "1.8k",
      featured: false
    },
    {
      id: 'home-workout-equipment',
      title: "Essential Home Workout Equipment: Build Your Perfect Home Gym",
      excerpt: "Create an effective home gym setup without breaking the bank. Our expert recommendations for every budget.",
      image: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Workout Plans",
      author: "Mike Johnson",
      date: "Dec 6, 2024",
      readTime: "10 min read",
      views: "3.2k",
      featured: false
    },
    {
      id: 'mental-health-fitness',
      title: "The Mental Health Benefits of Regular Exercise: Science-Backed Evidence",
      excerpt: "Explore how consistent physical activity can improve mood, reduce anxiety, and boost overall mental wellbeing.",
      image: "https://images.pexels.com/photos/317155/pexels-photo-317155.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Mental Health",
      author: "Emma Rodriguez",
      date: "Dec 4, 2024",
      readTime: "7 min read",
      views: "1.5k",
      featured: false
    },
    {
      id: 'strength-training-beginners',
      title: "Strength Training for Beginners: Your Complete Getting Started Guide",
      excerpt: "Everything you need to know to start your strength training journey safely and effectively.",
      image: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Strength Training",
      author: "David Chen",
      date: "Dec 2, 2024",
      readTime: "12 min read",
      views: "4.1k",
      featured: true
    },
    {
      id: 'recovery-importance',
      title: "Why Recovery is Just as Important as Your Workout",
      excerpt: "Understanding the crucial role of rest and recovery in achieving your fitness goals and preventing burnout.",
      image: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Wellness",
      author: "Lisa Park",
      date: "Nov 30, 2024",
      readTime: "5 min read",
      views: "2.7k",
      featured: false
    },
    {
      id: 'meal-prep-success',
      title: "Meal Prep Success: 10 Tips for Healthy Eating on a Busy Schedule",
      excerpt: "Master the art of meal preparation with these practical strategies for maintaining nutrition goals.",
      image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Nutrition",
      author: "Anna Martinez",
      date: "Nov 28, 2024",
      readTime: "9 min read",
      views: "3.8k",
      featured: false
    },
    {
      id: 'yoga-flexibility',
      title: "Yoga for Athletes: Improving Flexibility and Performance",
      excerpt: "How incorporating yoga into your training routine can enhance athletic performance and prevent injuries.",
      image: "https://images.pexels.com/photos/317155/pexels-photo-317155.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Wellness",
      author: "Emma Rodriguez",
      date: "Nov 26, 2024",
      readTime: "8 min read",
      views: "1.9k",
      featured: false
    },
    {
      id: 'community-motivation',
      title: "The Power of Community: How Group Fitness Transforms Lives",
      excerpt: "Discover why working out with others can be the key to long-term fitness success and personal growth.",
      image: "https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Community",
      author: "Ryan Foster",
      date: "Nov 24, 2024",
      readTime: "6 min read",
      views: "2.3k",
      featured: false
    }
  ];

  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

 const getCategoryColor = (category: string): string => {
  return (categoryColors as Partial<Record<string, string>>)[category] 
    ?? "bg-gray-100 text-gray-800";
};;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured Posts */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-black mb-8">
            <span className="lime-green">Featured</span> Articles
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredPosts.map((post, index) => (
              <Card key={index} className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                <div className="relative ">
                  <Image
                    src={post.image}
                    alt={post.title}
                    className="w-full  object-cover group-hover:scale-110 transition-transform duration-300 inset-0"
                    width={250}
                    height={250}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-lime-green text-black font-medium">
                      Featured
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <Badge className={getCategoryColor(post.category)} variant="secondary">
                      {post.category}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-black mb-3 group-hover:text-electric-blue transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-1" />
                        {post.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {post.date}
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {post.readTime}
                      </div>
                      <div className="flex items-center">
                        <Eye className="h-4 w-4 mr-1" />
                        {post.views}
                      </div>
                    </div>
                  </div>
                  
                  <Link href={`/blog/${post.id}`}>
                    <Button className="w-full bg-electric-blue hover:bg-electric-blue/90 text-white">
                      Read Article
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Regular Posts */}
        <div>
          <h2 className="text-3xl font-bold text-black mb-8">
            Latest <span className="electric-blue">Articles</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className="relative ">
                  <Image
                    src={post.image}
                    alt={post.title}
                    className="inset-0 w-full  object-cover group-hover:scale-110 transition-transform duration-300"
                    width={250}
                    height={250}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <Badge className={getCategoryColor(post.category)}>
                      {post.category}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-black mb-3 group-hover:text-electric-blue transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <div className="flex items-center">
                      <User className="h-3 w-3 mr-1" />
                      {post.author}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {post.date}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 text-xs text-gray-500">
                      <div className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {post.readTime}
                      </div>
                      <div className="flex items-center">
                        <Eye className="h-3 w-3 mr-1" />
                        {post.views}
                      </div>
                    </div>
                    
                    <Link href={`/blog/${post.id}`}>
                      <Button variant="outline" size="sm" className="border-electric-blue electric-blue hover:bg-electric-blue hover:text-white">
                        Read More
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg" 
            className="border-2 border-lime-green text-lime-green hover:bg-lime-green hover:text-black px-8 py-4 h-auto"
          >
            Load More Articles
          </Button>
        </div>
      </div>
    </section>
  );
}