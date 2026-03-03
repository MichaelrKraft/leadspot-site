'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function FinalCTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-[#4DA6FF] via-[#7B68EE] to-[#E74C8C]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ready to Never Miss Another Lead?
          </h2>
          <p className="text-xl text-white/90 mb-4">
            Join hundreds of home service businesses already using Jack
          </p>
          <p className="text-xl text-white/90 mb-8">
            to capture more leads and book more appointments.
          </p>

          <Link
            href="/contact"
            className="inline-block bg-white text-[#7B68EE] px-12 py-5 rounded-full font-semibold text-xl hover:shadow-lg transition-shadow"
          >
            Get Your Free Trial
          </Link>

          <p className="mt-6 text-white/80">
            No credit card required • Setup in 5 minutes • 14-day money-back guarantee
          </p>
        </motion.div>
      </div>
    </section>
  );
}
