'use client';

import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Dean Cain',
    title: 'HVAC Business Owner',
    quote: 'Jack has completely transformed how we handle incoming calls. We went from missing 30% of calls to capturing every single lead.',
    rating: 5,
  },
  {
    name: 'Matthew Woodward',
    title: 'Plumbing Contractor',
    quote: 'The ROI is insane. Within the first month, Jack booked enough appointments to pay for itself 10x over.',
    rating: 5,
  },
  {
    name: 'Chris McLean',
    title: 'Roofing Company Owner',
    quote: 'I was skeptical about AI handling my calls, but Jack sounds so natural that customers don\'t even realize they\'re talking to AI.',
    rating: 5,
  },
  {
    name: 'Sarah Johnson',
    title: 'Landscaping Business',
    quote: 'We\'re a small team and can\'t always answer the phone. Jack ensures we never miss an opportunity.',
    rating: 5,
  },
  {
    name: 'Mike Torres',
    title: 'Electrician',
    quote: 'The best investment I\'ve made for my business. Jack handles everything while I\'m on jobs.',
    rating: 5,
  },
  {
    name: 'Jennifer Williams',
    title: 'Garage Door Services',
    quote: 'Our bookings have increased by 40% since we started using Jack. It\'s like having a full-time receptionist.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[#00BEFF] font-semibold uppercase tracking-wider"
          >
            TESTIMONIALS
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mt-4"
          >
            What Our Customers Say
          </motion.h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-2xl p-8"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-300 mb-6 italic">&quot;{testimonial.quote}&quot;</p>

              {/* Author */}
              <div>
                <p className="text-white font-semibold">{testimonial.name}</p>
                <p className="text-gray-400 text-sm">{testimonial.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
