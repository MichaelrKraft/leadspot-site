'use client';

import { motion } from 'framer-motion';

const industries = [
  { name: 'HVAC', icon: '❄️' },
  { name: 'Plumbing', icon: '🔧' },
  { name: 'Roofing', icon: '🏠' },
  { name: 'Electrician', icon: '⚡' },
  { name: 'Landscaping', icon: '🌿' },
  { name: 'Garage Door', icon: '🚗' },
  { name: 'Painting', icon: '🎨' },
  { name: 'Driveway', icon: '🛣️' },
];

export default function Industries() {
  return (
    <section className="py-20 bg-gradient-to-b from-black to-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[#00BEFF] font-semibold uppercase tracking-wider"
          >
            WHO WE SERVE
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mt-4"
          >
            Built for Home Service Businesses
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 mt-4"
          >
            Jack is trained specifically for your industry
          </motion.p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="glass-card rounded-2xl p-6 text-center hover:border-[#00BEFF]/50 transition-all duration-300 cursor-pointer group"
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                {industry.icon}
              </div>
              <h3 className="text-lg font-semibold text-white">{industry.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
