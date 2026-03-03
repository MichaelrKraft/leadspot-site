'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const industries = [
  'Painters',
  'Plumbers',
  'Roofers',
  'HVAC Techs',
  'Electricians',
  'Landscapers',
  'Garage Door Pros',
  'Contractors',
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % industries.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="pt-20 bg-white">
      {/* Top section - White background */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        {/* Attention + Industry cycling */}
        <div className="mb-6">
          <span className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text">
            ATTENTION:{' '}
          </span>
          <AnimatePresence mode="wait">
            <motion.span
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold"
              style={{
                background: 'linear-gradient(90deg, #E74C8C 0%, #F39C12 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {industries[currentIndex]}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Main headline */}
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold gradient-text mb-8 max-w-4xl mx-auto leading-tight">
          Unlock Jack - Your Ultimate 24/7 AI Assistant for
          <br />
          Flawless Human-Like Interactions
        </h1>
      </div>

      {/* Blue section with person */}
      <div className="section-blue py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center">
            {/* Person image placeholder */}
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-gray-200 overflow-hidden mb-8 border-4 border-white shadow-xl">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                <svg className="w-24 h-24 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
            </div>

            {/* Virtual Receptionist */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <span className="text-white text-2xl md:text-3xl font-semibold">
                Your Virtual Receptionist
              </span>
            </div>
          </div>
        </div>

        {/* Curved bottom edge */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full">
            <path d="M0 120L1440 120L1440 0C1440 0 1080 60 720 60C360 60 0 0 0 0L0 120Z" fill="white"/>
          </svg>
        </div>
      </div>

      {/* CTA section */}
      <div className="py-16 text-center bg-white">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold gradient-text-warm mb-8">
          Put Jack to work for less than $1 dollar per hour
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="primary-button px-8 py-4 text-lg font-semibold"
          >
            Get Free Trial
          </Link>
          <a
            href="#how-it-works"
            className="secondary-button px-8 py-4 text-lg font-semibold"
          >
            Watch Demo
          </a>
        </div>
      </div>
    </section>
  );
}
