import Link from 'next/link';
import { Dumbbell, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Dumbbell className="h-8 w-8 electric-blue" />
              <span className="text-2xl font-bold">FitZone</span>
            </Link>
            <p className="text-gray-300">
              Transform your body. Empower your mind. Join our fitness community and achieve your goals.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="electric-blue hover:lime-green transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="electric-blue hover:lime-green transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="electric-blue hover:lime-green transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold lime-green">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-gray-300 hover:white transition-colors">About Us</Link></li>
              <li><Link href="/trainers" className="text-gray-300 hover:white transition-colors">Our Trainers</Link></li>
              <li><Link href="/classes" className="text-gray-300 hover:white transition-colors">Classes</Link></li>
              <li><Link href="/pricing" className="text-gray-300 hover:white transition-colors">Membership</Link></li>
              <li><Link href="/blog" className="text-gray-300 hover:white transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold lime-green">Services</h3>
            <ul className="space-y-2">
              <li><Link href="/classes" className="text-gray-300 hover:white transition-colors">Group Classes</Link></li>
              <li><Link href="/trainers" className="text-gray-300 hover:white transition-colors">Personal Training</Link></li>
              <li><Link href="/shop" className="text-gray-300 hover:white transition-colors">Supplements</Link></li>
              <li><Link href="/nutrition" className="text-gray-300 hover:white transition-colors">Nutrition Plans</Link></li>
              <li><Link href="/wellness" className="text-gray-300 hover:white transition-colors">Wellness Programs</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold lime-green">Contact Info</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-gray-300">
                <MapPin className="h-4 w-4" />
                <span>123 Fitness Street, Gym City, GC 12345</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <Phone className="h-4 w-4" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <Mail className="h-4 w-4" />
                <span>info@fitzone.com</span>
              </div>
            </div>
            <div className="text-sm text-gray-400">
              <p>Mon-Fri: 5:00 AM - 11:00 PM</p>
              <p>Sat-Sun: 6:00 AM - 10:00 PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 FitZone. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-gray-400 hover:white text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:white text-sm transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:white text-sm transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}