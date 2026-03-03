'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Connect Your Phone',
    description: 'Forward your calls to Jack or get a new dedicated business number. Setup takes less than 5 minutes.',
  },
  {
    number: '02',
    title: 'Train Your AI',
    description: 'Tell Jack about your services, pricing, and how you want calls handled. He learns your business fast.',
  },
  {
    number: '03',
    title: 'Start Capturing Leads',
    description: 'Jack answers calls 24/7, qualifies leads, and books appointments directly into your calendar.',
  },
  {
    number: '04',
    title: 'Grow Your Business',
    description: 'Focus on what you do best while Jack handles the phones. Watch your bookings increase.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold gradient-text mb-4"
          >
            How It Works
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600"
          >
            Get started in minutes, not days
          </motion.p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              {/* Step number */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#4DA6FF] to-[#7B68EE] flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">{index + 1}</span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
