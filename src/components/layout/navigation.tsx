'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, X, Dumbbell } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/trainers', label: 'Trainers' },
    { href: '/classes', label: 'Classes' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-lg border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Dumbbell className="h-8 w-8 electric-blue" />
            <span className="text-2xl font-bold text-black">FitZone</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:text-black font-medium transition-colors duration-200 hover:electric-blue"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link href="/dashboard">
              <Button variant="outline" className="border-electric-blue electric-blue hover:bg-electric-blue hover:text-white">
                Member Login
              </Button>
            </Link>
            <Link href="/join">
              <Button className="bg-lime-green hover:bg-lime-green/90 text-black font-semibold">
                Join Now
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMenu}
              className="text-gray-700 hover:text-black"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-300 ease-in-out",
            isOpen ? " pb-4 absolute top-16 left-0 w-full bg-white px-4" : "max-h-0"
          )}
        >
          <div className="pt-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-3 py-2 text-gray-700 hover:text-black font-medium transition-colors duration-200"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 space-y-4">
              <Link href="/dashboard" onClick={() => setIsOpen(false)} className=''>
                <Button variant="outline" className="mb-4 w-full border-electric-blue electric-blue hover:bg-electric-blue hover:text-white">
                  Member Login
                </Button>
              </Link>
              <Link href="/join" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-lime-green hover:bg-lime-green/90 text-black font-semibold">
                  Join Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}