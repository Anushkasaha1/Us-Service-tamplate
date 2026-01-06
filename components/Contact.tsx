
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FAQS, TESTIMONIALS } from '../constants';
import { ChevronDown, Send, CheckCircle2, Star } from 'lucide-react';

const Contact: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Left Side: Testimonials & FAQ */}
          <div>
            <div className="mb-16">
              <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Success Stories</h2>
              <h3 className="text-4xl font-extrabold mb-10">What Our Partners Say</h3>
              
              <div className="space-y-6">
                {TESTIMONIALS.map((t) => (
                  <motion.div 
                    key={t.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="bg-slate-50 p-6 rounded-3xl border border-slate-100"
                  >
                    <div className="flex items-center mb-4">
                      <div className="flex text-yellow-400 mr-2">
                        {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                      </div>
                    </div>
                    <p className="text-slate-600 italic mb-6">"{t.content}"</p>
                    <div className="flex items-center space-x-4">
                      <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full" />
                      <div>
                        <h4 className="font-bold text-slate-900">{t.name}</h4>
                        <p className="text-sm text-slate-500">{t.role}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6">Frequently Asked Questions</h3>
              <div className="space-y-4">
                {FAQS.map((faq) => (
                  <div key={faq.id} className="border border-slate-100 rounded-2xl overflow-hidden">
                    <button
                      onClick={() => setActiveFaq(activeFaq === faq.id ? null : faq.id)}
                      className="w-full flex items-center justify-between p-5 text-left bg-slate-50 hover:bg-slate-100 transition-colors"
                    >
                      <span className="font-bold text-slate-800">{faq.question}</span>
                      <ChevronDown className={`transition-transform duration-300 ${activeFaq === faq.id ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {activeFaq === faq.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="bg-white overflow-hidden"
                        >
                          <div className="p-5 text-slate-600 leading-relaxed border-t border-slate-100">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Demo Booking Form */}
          <div className="relative">
            <div className="sticky top-24 bg-white p-8 md:p-12 rounded-[40px] shadow-2xl border border-slate-100">
              <h3 className="text-3xl font-extrabold mb-2">Book a Demo</h3>
              <p className="text-slate-500 mb-8">Ready to automate? Fill out the form below and we'll reach out within 15 minutes.</p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                    <input type="text" required className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                    <input type="email" required className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none" placeholder="john@company.com" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                    <input type="tel" required className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none" placeholder="+1 (555) 000-0000" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Business Type</label>
                    <select className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none appearance-none">
                      <option>Home Services</option>
                      <option>HVAC / Plumbing</option>
                      <option>Real Estate / Property Mgmt</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Preferred Demo Time</label>
                  <input type="datetime-local" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none" />
                </div>

                <button
                  type="submit"
                  disabled={submitted}
                  className={`w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center space-x-3 transition-all ${submitted ? 'bg-emerald-500 text-white' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-xl shadow-blue-200 active:scale-95'}`}
                >
                  {submitted ? (
                    <>
                      <CheckCircle2 />
                      <span>Request Sent!</span>
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      <span>Book My Demo Now</span>
                    </>
                  )}
                </button>
              </form>

              <div className="mt-8 pt-8 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => <img key={i} src={`https://picsum.photos/seed/${i+10}/50/50`} className="w-8 h-8 rounded-full border-2 border-white" />)}
                  </div>
                  <p className="text-xs font-semibold text-slate-500">Joined by 42 firms this month</p>
                </div>
                <p className="text-xs text-slate-400">Response time: ~15 mins</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
