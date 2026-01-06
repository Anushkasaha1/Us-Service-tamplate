
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Star, Users, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-screen flex items-center">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-purple-100/50 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full mb-6 font-semibold text-sm border border-blue-100 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span>AI-Powered Service Revolution</span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight mb-6">
            Expert Services <br />
            <span className="gradient-text">Automated for You.</span>
          </h1>

          <p className="text-xl text-slate-600 mb-8 max-w-lg leading-relaxed">
            The all-in-one platform for premium home solutions and business automation. Book any service in seconds or scale your business with AI.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <a 
              href="#services" 
              className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center space-x-2 hover:bg-blue-700 transition-all shadow-xl hover:shadow-blue-200 active:scale-95"
            >
              <span>Book a Service</span>
              <ArrowRight size={20} />
            </a>
            <a 
              href="#solutions" 
              className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold border-2 border-slate-100 hover:border-blue-100 transition-all active:scale-95 flex items-center space-x-2"
            >
              <span>Business Solutions</span>
            </a>
          </div>

          <div className="flex items-center space-x-8 text-slate-500">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <img 
                  key={i} 
                  src={`https://picsum.photos/seed/${i}/100/100`} 
                  className="w-12 h-12 rounded-full border-4 border-white object-cover" 
                  alt="user"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center text-yellow-500 mb-1">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <span className="ml-2 text-slate-900 font-bold">4.9/5</span>
              </div>
              <p className="text-sm">Trusted by 10k+ customers</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
            <img 
              src="https://picsum.photos/seed/service/800/600" 
              alt="Professional Service" 
              className="w-full h-auto"
            />
          </div>
          
          {/* Floating Card 1 */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 glass p-4 rounded-2xl shadow-xl z-20 flex items-center space-x-4 max-w-xs"
          >
            <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Status</p>
              <p className="font-bold text-slate-800">Job Completed</p>
            </div>
          </motion.div>

          {/* Floating Card 2 */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-10 -left-10 glass p-6 rounded-2xl shadow-xl z-20 flex items-center space-x-4"
          >
            <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
              <Users size={32} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">24/7 Expert Support</p>
              <p className="text-xs text-slate-500">Ready whenever you are</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
