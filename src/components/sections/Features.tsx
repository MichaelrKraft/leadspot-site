'use client';

import { motion } from 'framer-motion';

const features = [
  {
    title: 'Handles ALL Calls',
    gradient: 'from-[#4DA6FF] to-[#5DADE2]',
  },
  {
    title: 'Books Appointments',
    gradient: 'from-[#7B68EE] to-[#9B59B6]',
  },
  {
    title: 'Answers Text/Email',
    gradient: 'from-[#E74C8C] to-[#9B59B6]',
  },
  {
    title: 'Generates Leads',
    gradient: 'from-[#1ABC9C] to-[#00D4FF]',
  },
];

const benefits = [
  {
    title: 'Stay ahead of the competition',
    description: 'Deploy AI Chat and AI Voice Assistants with the click of a button.',
  },
  {
    title: 'Enhance customer experience',
    description: 'Leverage AI innovation to deliver exceptional customer experiences, improving satisfaction, loyalty, and retention.',
  },
  {
    title: 'Automate follow up',
    description: 'AI can automatically follow up on your behalf, nurturing leads and keeping customers engaged.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 section-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Feature headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-4">
            The AI-Powered Assistant that Ensures
          </h2>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            <span className="gradient-text">No Call or Opportunity</span>{' '}
            <span className="text-gray-800">is EVER Missed.</span>
          </h2>
        </motion.div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`px-8 py-4 rounded-full text-white font-semibold text-lg bg-gradient-to-r ${feature.gradient}`}
            >
              {feature.title}
            </motion.div>
          ))}
        </div>

        {/* Benefits section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Check this out graphic */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="relative inline-block">
              <span className="text-6xl md:text-8xl font-script text-[#4DA6FF]" style={{ fontFamily: 'cursive' }}>
                Check<br />this<br />out
              </span>
              {/* Arrow pointing to orb */}
              <div className="absolute -bottom-8 right-0">
                <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                  <path d="M10 10 Q 30 50, 50 40" stroke="#333" strokeWidth="2" fill="none"/>
                  <path d="M45 35 L50 40 L55 33" stroke="#333" strokeWidth="2" fill="none"/>
                </svg>
              </div>
              {/* Voice orb */}
              <div className="absolute -bottom-20 left-1/2 transform -translate-x-1/2">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00D4FF] to-[#4DA6FF] flex items-center justify-center voice-orb">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
                    <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Benefits */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-2">
              <span className="gradient-text">Saving just one missed</span>
            </h3>
            <h3 className="text-2xl md:text-3xl font-bold gradient-text-warm mb-4">
              call can pay for the service
            </h3>
            <p className="text-[#F39C12] font-semibold mb-8">
              Let your AI Assistant handle the busy work
            </p>

            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#4DA6FF] flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{benefit.title}</h4>
                    <p className="text-gray-600">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
