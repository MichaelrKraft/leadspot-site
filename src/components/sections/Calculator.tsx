'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Calculator() {
  const [missedCalls, setMissedCalls] = useState(10);
  const [averageJobValue, setAverageJobValue] = useState(500);

  const potentialRevenue = missedCalls * averageJobValue * 0.3; // Assuming 30% conversion rate
  const monthlyLoss = potentialRevenue * 4; // 4 weeks per month

  return (
    <section className="py-20 bg-gradient-to-b from-black to-[#0a0a0a]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-8 md:p-12"
        >
          {/* Header */}
          <div className="text-center mb-10">
            <span className="text-[#00BEFF] font-semibold uppercase tracking-wider">
              REVENUE CALCULATOR
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              How Much Are Missed Calls Costing You?
            </h2>
            <p className="text-gray-400 mt-2">
              See how much revenue you could be losing from missed calls
            </p>
          </div>

          {/* Calculator */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Inputs */}
            <div className="space-y-6">
              <div>
                <label className="block text-white mb-2 font-medium">
                  Missed Calls Per Week
                </label>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={missedCalls}
                  onChange={(e) => setMissedCalls(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#00BEFF]"
                />
                <div className="flex justify-between text-gray-400 text-sm mt-1">
                  <span>1</span>
                  <span className="text-[#00BEFF] font-bold text-lg">{missedCalls}</span>
                  <span>50</span>
                </div>
              </div>

              <div>
                <label className="block text-white mb-2 font-medium">
                  Average Job Value ($)
                </label>
                <input
                  type="range"
                  min="100"
                  max="5000"
                  step="100"
                  value={averageJobValue}
                  onChange={(e) => setAverageJobValue(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#00BEFF]"
                />
                <div className="flex justify-between text-gray-400 text-sm mt-1">
                  <span>$100</span>
                  <span className="text-[#00BEFF] font-bold text-lg">${averageJobValue.toLocaleString()}</span>
                  <span>$5,000</span>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="bg-[#00BEFF]/10 rounded-2xl p-6 border border-[#00BEFF]/30">
              <h3 className="text-white font-semibold mb-4">Potential Monthly Loss</h3>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Missed calls/week:</span>
                  <span className="text-white font-semibold">{missedCalls}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Avg job value:</span>
                  <span className="text-white font-semibold">${averageJobValue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Conversion rate:</span>
                  <span className="text-white font-semibold">30%</span>
                </div>

                <div className="border-t border-white/20 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300 font-medium">Weekly loss:</span>
                    <span className="text-red-400 font-bold text-xl">${potentialRevenue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-white font-semibold">Monthly loss:</span>
                    <span className="text-red-400 font-bold text-2xl">${monthlyLoss.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <p className="text-green-400 text-sm mt-4 text-center">
                Jack could help you capture this revenue!
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
