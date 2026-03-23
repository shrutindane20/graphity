"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Code } from 'lucide-react';

const primaryBlue = "#2563EB";

const navigation = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-sm shadow-sm z-50 top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center shadow-md">
              <Code className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight" style={{ color: primaryBlue }}>
              GRAPHYTE
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-600 hover:text-blue-600 font-medium transition"
              >
                {item.name}
              </Link>
            ))}
            <Link href="#contact">
              <button className="px-5 py-2.5 rounded-md text-white font-semibold shadow-md transition hover:opacity-90 bg-green-600">
                Get a Quote
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-blue-600"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link href="#contact" onClick={() => setIsOpen(false)}>
              <button className="w-full mt-2 px-5 py-2.5 rounded-md text-white font-semibold shadow-md transition hover:opacity-90 bg-green-600">
                Get a Quote
              </button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}