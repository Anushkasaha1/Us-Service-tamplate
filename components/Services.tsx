
import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES, ICON_MAP } from '../constants';
import { ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold mb-6">Premium Solutions for Every Need</h3>
          <p className="text-slate-600 text-lg">
            From emergency repairs to scheduled maintenance, we provide top-tier services powered by advanced automation and expert technicians.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {SERVICES.map((service, index) => {
            const IconComp = ICON_MAP[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group relative bg-slate-50 rounded-3xl p-6 border border-slate-100 hover:border-transparent transition-all duration-300"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity`} />
                
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white mb-6 shadow-lg group-hover:shadow-xl transition-all`}>
                  <IconComp size={28} />
                </div>

                <h4 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">{service.title}</h4>
                <p className="text-slate-500 text-sm mb-6 leading-relaxed">{service.description}</p>

                <button className="flex items-center space-x-2 text-blue-600 font-bold text-sm group-hover:translate-x-1 transition-transform">
                  <span>Book Service</span>
                  <ArrowRight size={16} />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
