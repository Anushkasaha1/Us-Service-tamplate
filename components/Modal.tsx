
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Gift, Copy, CheckCircle2 } from 'lucide-react';

const Modal: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const hasSeenModal = localStorage.getItem('hasSeenServiclyModal');
    if (!hasSeenModal) {
      const timer = setTimeout(() => setIsVisible(true), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const closeSidebar = () => {
    setIsVisible(false);
    localStorage.setItem('hasSeenServiclyModal', 'true');
  };

  const copyCode = () => {
    navigator.clipboard.writeText('SERVICLY50');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSidebar}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="relative bg-white w-full max-w-lg rounded-[40px] overflow-hidden shadow-2xl"
          >
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 p-12 text-center text-white relative">
              <button 
                onClick={closeSidebar}
                className="absolute top-6 right-6 text-white/50 hover:text-white"
              >
                <X size={24} />
              </button>
              
              <motion.div
                initial={{ rotate: -20, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: "spring", damping: 10, delay: 0.3 }}
                className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center mx-auto mb-6"
              >
                <Gift size={40} />
              </motion.div>

              <h3 className="text-3xl font-extrabold mb-2">Exclusive Offer!</h3>
              <p className="text-blue-100 font-medium text-lg">
                Get <span className="text-white font-bold">$50 OFF</span> your first service with us.
              </p>
            </div>

            <div className="p-10 text-center">
              <p className="text-slate-500 mb-8 leading-relaxed">
                Experience the future of home services. Use this code at checkout to claim your discount.
              </p>

              <div className="relative mb-8">
                <div className="bg-slate-50 border-2 border-dashed border-slate-200 p-6 rounded-2xl">
                  <span className="text-3xl font-black tracking-widest text-slate-800 uppercase">SERVICLY50</span>
                </div>
                <button
                  onClick={copyCode}
                  className={`absolute -bottom-4 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full font-bold text-sm shadow-lg transition-all flex items-center space-x-2 ${copied ? 'bg-emerald-500 text-white' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
                >
                  {copied ? (
                    <>
                      <CheckCircle2 size={16} />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>

              <button
                onClick={closeSidebar}
                className="text-slate-400 font-bold hover:text-slate-600 underline underline-offset-4"
              >
                No thanks, maybe later
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
