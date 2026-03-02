'use client';

import { motion } from 'framer-motion';

const features = [
  {
    icon: '📞',
    title: 'Handles Calls 24/7',
    description: 'Never miss a call again. Jack answers every call professionally, qualifying leads and capturing information around the clock.',
  },
  {
    icon: '📅',
    title: 'Books Appointments',
    description: 'Seamlessly schedules appointments directly into your calendar. No more back-and-forth, no more missed opportunities.',
  },
  {
    icon: '💬',
    title: 'Answers Texts & Emails',
    description: 'Responds instantly to customer inquiries via text and email, keeping leads warm and engaged.',
  },
  {
    icon: '🎯',
    title: 'Generates Leads',
    description: 'Proactively reaches out to potential customers, nurturing leads and converting them into booked appointments.',
  },
  {
    icon: '🔄',
    title: 'Follow-Up Automation',
    description: 'Automatically follows up with leads who didn\'t convert, keeping your pipeline full and active.',
  },
  {
    icon: '📊',
    title: 'Real-Time Analytics',
    description: 'Track every interaction, conversion, and appointment with detailed analytics and reporting.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[#00BEFF] font-semibold uppercase tracking-wider"
          >
            FEATURES
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mt-4"
          >
            Everything Jack Does For You
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 mt-4 max-w-2xl mx-auto"
          >
            Your AI assistant works tirelessly to capture every lead and book every appointment
          </motion.p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-2xl p-8 hover:border-[#00BEFF]/50 transition-all duration-300"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
