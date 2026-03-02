'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="min-h-screen pt-20 flex items-center bg-black relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#00BEFF]/10 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#00BEFF] font-semibold uppercase tracking-wider">
              AI-POWERED ASSISTANT
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mt-4 mb-6 leading-tight">
              Meet <span className="gradient-text">Jack</span>,<br />
              Your 24/7 AI Assistant
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-lg">
              Never miss another lead. Jack handles calls, books appointments,
              answers texts & emails, and generates leads while you focus on
              what matters most — your business.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="primary-button px-8 py-4 rounded-full text-lg text-center"
              >
                Book a Demo
              </Link>
              <a
                href="#how-it-works"
                className="secondary-button px-8 py-4 rounded-full text-lg text-center"
              >
                See How It Works
              </a>
            </div>

            {/* Trust Badges */}
            <div className="mt-10 flex items-center gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>No setup fees</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Cancel anytime</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>24/7 support</span>
              </div>
            </div>
          </motion.div>

          {/* Right - Voice AI Orb */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Outer rings */}
              <div className="absolute inset-0 rounded-full bg-[#00BEFF]/20 voice-orb" style={{ width: '400px', height: '400px', margin: '-50px' }} />
              <div className="absolute inset-0 rounded-full bg-[#00BEFF]/30 voice-orb" style={{ width: '350px', height: '350px', margin: '-25px', animationDelay: '0.5s' }} />

              {/* Main orb with iframe */}
              <div className="w-[300px] h-[300px] rounded-full bg-gradient-to-br from-[#00BEFF] via-[#8b5cf6] to-[#00BEFF] flex items-center justify-center shadow-2xl shadow-[#00BEFF]/30 overflow-hidden">
                <iframe
                  src="https://widget.iframes.ai/?id=b2c735cf-8e83-4eaa-8d4c-7cfe6e3ab5c8"
                  className="w-full h-full border-0"
                  allow="microphone"
                  title="LeadSpot AI Voice Assistant"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
