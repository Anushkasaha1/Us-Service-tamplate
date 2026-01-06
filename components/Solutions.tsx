
import React from 'react';
import { motion } from 'framer-motion';
import { BUSINESS_FEATURES, ICON_MAP } from '../constants';
import { Layout, Check, ChevronRight } from 'lucide-react';

const Solutions: React.FC = () => {
  return (
    <section id="solutions" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-500 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">For Business Owners</h2>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-8 leading-tight">
              Scale Your Business <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">With Intelligent AI.</span>
            </h3>
            <p className="text-slate-400 text-lg mb-10 max-w-lg leading-relaxed">
              We provide the tools you need to automate lead capture, handle customer communication, and manage jobs with a powerful, modern dashboard.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {BUSINESS_FEATURES.map((feature) => {
                const IconComp = ICON_MAP[feature.icon];
                return (
                  <div key={feature.id} className="group p-6 dark-glass rounded-3xl hover:bg-slate-800 transition-all border border-slate-700/50">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-4 group-hover:bg-blue-500 group-hover:text-white transition-all">
                      <IconComp size={24} />
                    </div>
                    <h4 className="font-bold text-lg mb-2">{feature.title}</h4>
                    <p className="text-slate-400 text-sm">{feature.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-4">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-900/20 active:scale-95">
                Book a Demo
              </button>
              <button className="bg-white/10 text-white px-8 py-4 rounded-2xl font-bold border border-white/10 hover:bg-white/20 transition-all flex items-center space-x-2">
                <span>CRM Preview</span>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Dashboard Mockup */}
            <div className="glass rounded-[32px] p-2 shadow-2xl relative overflow-hidden group">
              <div className="bg-slate-900 rounded-[28px] overflow-hidden">
                <div className="p-4 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  </div>
                  <div className="bg-slate-800 px-4 py-1 rounded-lg text-[10px] text-slate-400">servicly-ai.io/dashboard</div>
                </div>
                <div className="p-6 grid grid-cols-4 gap-4 h-[400px]">
                  <div className="col-span-1 border-r border-slate-800 flex flex-col space-y-4 pr-4">
                    {[1, 2, 3, 4, 5].map(i => (
                      <div key={i} className={`h-8 rounded-lg ${i === 1 ? 'bg-blue-600' : 'bg-slate-800/50'}`} />
                    ))}
                  </div>
                  <div className="col-span-3 space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="h-20 bg-slate-800/50 rounded-xl border border-slate-700/30" />
                      ))}
                    </div>
                    <div className="h-40 bg-slate-800/50 rounded-xl border border-slate-700/30" />
                    <div className="h-16 bg-blue-500/10 rounded-xl border border-blue-500/20 flex items-center justify-between px-6">
                      <div className="w-24 h-3 bg-blue-500/20 rounded-full" />
                      <div className="w-12 h-6 bg-blue-500 rounded-lg" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floaties */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 left-10 dark-glass p-4 rounded-2xl shadow-xl border border-blue-500/30"
            >
              <div className="flex items-center space-x-3">
                <div className="bg-blue-500 p-2 rounded-lg"><Layout size={20} /></div>
                <span className="font-bold text-sm">Real-time CRM</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 right-10 dark-glass p-5 rounded-2xl shadow-xl border border-emerald-500/30"
            >
              <div className="flex items-center space-x-3 mb-2">
                <div className="bg-emerald-500 p-2 rounded-lg text-white"><Check size={20} /></div>
                <span className="font-bold text-sm">Leads Captured</span>
              </div>
              <div className="text-2xl font-bold">+124 <span className="text-sm font-normal text-emerald-400">today</span></div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
