
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import Solutions from './components/Solutions';
import Contact from './components/Contact';
import Chatbot from './components/Chatbot';
import Modal from './components/Modal';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <HowItWorks />
      <Solutions />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-slate-50 py-20 border-t border-slate-200">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xs">S</span>
                </div>
                <span className="text-xl font-bold">Servicly AI</span>
              </div>
              <p className="text-slate-500 max-w-sm leading-relaxed mb-6">
                The premium platform for US-based service businesses. We bridge the gap between quality home solutions and modern business automation.
              </p>
              <div className="flex space-x-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full bg-slate-200 hover:bg-blue-600 hover:text-white transition-colors cursor-pointer flex items-center justify-center" />
                ))}
              </div>
            </div>
            
            <div>
              <h5 className="font-bold mb-6">Platform</h5>
              <ul className="space-y-4 text-slate-500">
                <li><a href="#services" className="hover:text-blue-600">All Services</a></li>
                <li><a href="#how-it-works" className="hover:text-blue-600">For Customers</a></li>
                <li><a href="#solutions" className="hover:text-blue-600">For Business Owners</a></li>
                <li><a href="#contact" className="hover:text-blue-600">Enterprise Demo</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold mb-6">Support</h5>
              <ul className="space-y-4 text-slate-500">
                <li><a href="#" className="hover:text-blue-600">24/7 Live Chat</a></li>
                <li><a href="#" className="hover:text-blue-600">Documentation</a></li>
                <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-blue-600">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 text-sm">
            <p>&copy; 2024 Servicly AI. All rights reserved. Made for US Service Pros.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <span>Status: All systems operational</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Global Overlays */}
      <Chatbot />
      <Modal />
    </div>
  );
};

export default App;
