'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: 'How does Jack sound on the phone?',
    answer: 'Jack uses advanced AI voice technology that sounds incredibly natural. Most callers can\'t tell they\'re speaking with an AI. We customize Jack\'s voice and personality to match your brand.',
  },
  {
    question: 'How quickly can I get started?',
    answer: 'Setup takes less than 5 minutes. Simply forward your calls to Jack or get a new dedicated number. We\'ll handle the rest and have you up and running the same day.',
  },
  {
    question: 'What happens if a customer needs to speak to a human?',
    answer: 'Jack can seamlessly transfer calls to you or your team when needed. You set the rules for when transfers should happen, and Jack follows them perfectly.',
  },
  {
    question: 'Can Jack integrate with my existing calendar?',
    answer: 'Yes! Jack integrates with Google Calendar, Outlook, ServiceTitan, Housecall Pro, Jobber, and many other scheduling systems. Appointments are booked directly into your calendar.',
  },
  {
    question: 'What industries does Jack work best for?',
    answer: 'Jack is specifically trained for home service businesses including HVAC, plumbing, roofing, electrical, landscaping, garage door services, painting, and driveway companies.',
  },
  {
    question: 'How does billing work?',
    answer: 'We offer simple monthly pricing with no hidden fees. You can cancel anytime. All plans include a 14-day money-back guarantee so you can try Jack risk-free.',
  },
  {
    question: 'Can I customize what Jack says?',
    answer: 'Absolutely! You can customize Jack\'s greeting, the questions he asks, how he qualifies leads, and what information he collects. We work with you to make Jack perfect for your business.',
  },
  {
    question: 'Does Jack work after hours?',
    answer: 'Yes! Jack works 24/7/365. He never sleeps, never calls in sick, and never misses a call. That\'s the beauty of AI - your business is always open.',
  },
  {
    question: 'How does Jack handle multiple calls at once?',
    answer: 'Unlike a human receptionist, Jack can handle unlimited simultaneous calls. No more busy signals or voicemail - every caller gets immediate attention.',
  },
  {
    question: 'Is my data secure?',
    answer: 'We take security seriously. All calls are encrypted, and we comply with industry-standard security practices. Your customer data is protected and never shared.',
  },
  {
    question: 'What if I\'m not satisfied?',
    answer: 'We offer a 14-day money-back guarantee. If Jack doesn\'t work for your business, we\'ll refund your payment - no questions asked.',
  },
  {
    question: 'Can Jack make outbound calls?',
    answer: 'Yes! With our Premium plan, Jack can make outbound calls to follow up with leads, confirm appointments, and generate new business opportunities.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 bg-black">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[#00BEFF] font-semibold uppercase tracking-wider"
          >
            FAQ
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mt-4"
          >
            Frequently Asked Questions
          </motion.h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="glass-card rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="text-white font-medium pr-4">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-[#00BEFF] flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="px-6 pb-5">
                      <p className="text-gray-400">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
