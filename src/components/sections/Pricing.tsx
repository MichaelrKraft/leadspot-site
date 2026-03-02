'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const plans = [
  {
    name: 'Starter',
    price: 297,
    description: 'Perfect for small businesses just getting started',
    features: [
      'Up to 100 calls/month',
      'Appointment booking',
      'Call forwarding',
      'Basic analytics',
      'Email support',
    ],
    popular: false,
  },
  {
    name: 'Pro',
    price: 497,
    description: 'Most popular for growing home service businesses',
    features: [
      'Up to 500 calls/month',
      'Appointment booking',
      'Text & email responses',
      'Lead qualification',
      'Advanced analytics',
      'Priority support',
      'Custom voice training',
    ],
    popular: true,
  },
  {
    name: 'Premium',
    price: 797,
    description: 'For high-volume businesses that need unlimited power',
    features: [
      'Unlimited calls',
      'All Pro features',
      'Multiple phone lines',
      'CRM integration',
      'Outbound lead generation',
      'Dedicated account manager',
      'White-glove setup',
    ],
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-[#0a0a0a] to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[#00BEFF] font-semibold uppercase tracking-wider"
          >
            PRICING
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mt-4"
          >
            Simple, Transparent Pricing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 mt-4"
          >
            Choose the plan that fits your business needs
          </motion.p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-2xl p-8 relative ${
                plan.popular
                  ? 'bg-gradient-to-b from-[#00BEFF]/20 to-transparent border-2 border-[#00BEFF]'
                  : 'glass-card'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-[#00BEFF] text-black font-semibold px-4 py-1 rounded-full text-sm">
                    Most Popular
                  </span>
                </div>
              )}

              <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
              <p className="text-gray-400 mt-2">{plan.description}</p>

              <div className="mt-6 mb-8">
                <span className="text-5xl font-bold text-white">${plan.price}</span>
                <span className="text-gray-400">/month</span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-[#00BEFF]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={`block w-full py-4 rounded-full font-semibold text-center ${
                  plan.popular
                    ? 'primary-button'
                    : 'secondary-button'
                }`}
              >
                Book a Demo
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Money Back Guarantee */}
        <div className="mt-12 text-center">
          <p className="text-gray-400">
            <span className="text-green-400 font-semibold">✓</span> 14-day money-back guarantee
            <span className="mx-3">•</span>
            <span className="text-green-400 font-semibold">✓</span> No setup fees
            <span className="mx-3">•</span>
            <span className="text-green-400 font-semibold">✓</span> Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
