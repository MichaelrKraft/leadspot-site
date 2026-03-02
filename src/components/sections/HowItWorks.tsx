'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Connect Your Phone',
    description: 'Forward your calls to Jack or get a new dedicated business number. Setup takes less than 5 minutes.',
    icon: '🔗',
  },
  {
    number: '02',
    title: 'Train Your AI',
    description: 'Tell Jack about your services, pricing, and how you want calls handled. He learns your business fast.',
    icon: '🧠',
  },
  {
    number: '03',
    title: 'Start Capturing Leads',
    description: 'Jack answers calls 24/7, qualifies leads, and books appointments directly into your calendar.',
    icon: '📈',
  },
  {
    number: '04',
    title: 'Grow Your Business',
    description: 'Focus on what you do best while Jack handles the phones. Watch your bookings increase.',
    icon: '🚀',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[#00BEFF] font-semibold uppercase tracking-wider"
          >
            HOW IT WORKS
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mt-4"
          >
            Get Started in Minutes
          </motion.h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#00BEFF] to-[#8b5cf6] hidden md:block" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 1 ? 'md:text-right' : ''}`}>
                  <div className="glass-card rounded-2xl p-8">
                    <div className="text-4xl mb-4">{step.icon}</div>
                    <span className="text-[#00BEFF] font-bold text-sm">{step.number}</span>
                    <h3 className="text-2xl font-bold text-white mt-2 mb-3">{step.title}</h3>
                    <p className="text-gray-400">{step.description}</p>
                  </div>
                </div>

                {/* Center Point */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00BEFF] to-[#8b5cf6] flex items-center justify-center text-white font-bold z-10">
                  {index + 1}
                </div>

                {/* Spacer */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
