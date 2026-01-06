
import React from 'react';
import { motion } from 'framer-motion';
import { HOW_IT_WORKS, ICON_MAP } from '../constants';

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-purple-600 font-bold uppercase tracking-widest text-sm mb-4">The Process</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold mb-4">How It Works</h3>
            <p className="text-slate-600 text-lg">
              We've streamlined everything from the initial request to the final feedback, ensuring a frictionless experience.
            </p>
          </div>
          <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center space-x-4 px-4 py-2">
              <span className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" />
              <span className="font-bold text-slate-700">Real-time Automation Active</span>
            </div>
          </div>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-purple-200 to-emerald-200 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 relative z-10">
            {HOW_IT_WORKS.map((step, index) => {
              const IconComp = ICON_MAP[step.icon];
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative text-center group"
                >
                  <div className="w-20 h-20 mx-auto rounded-full bg-white shadow-xl flex items-center justify-center mb-6 border-4 border-slate-50 group-hover:scale-110 transition-transform duration-300">
                    <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                      <IconComp size={28} />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-bold">
                      {step.id}
                    </div>
                  </div>
                  <h4 className="text-xl font-extrabold mb-3">{step.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed px-4">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
