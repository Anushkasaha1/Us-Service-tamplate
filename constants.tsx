
import React from 'react';
import { 
  Wind, Droplets, Zap, Sparkles, Home, Hammer, Paintbrush, 
  Truck, ShieldCheck, Thermometer, Construction, Waves, 
  Lock, Settings, MessageSquare, Calendar, Users, 
  PieChart, Share2, Megaphone, Smartphone, Bot, Headphones
} from 'lucide-react';
import { ServiceItem, Step, Feature, Testimonial, FAQ } from './types';

export const SERVICES: ServiceItem[] = [
  { id: 'hvac', title: 'HVAC', description: 'Complete climate control solutions.', icon: 'Wind', gradient: 'from-blue-500 to-cyan-400' },
  { id: 'ac', title: 'AC Repair', description: 'Keep your cool with expert repairs.', icon: 'Thermometer', gradient: 'from-cyan-500 to-blue-400' },
  { id: 'plumbing', title: 'Plumbing', description: 'Expert drainage and pipe solutions.', icon: 'Droplets', gradient: 'from-blue-600 to-indigo-500' },
  { id: 'electrical', title: 'Electrical', description: 'Safe and reliable power systems.', icon: 'Zap', gradient: 'from-yellow-500 to-orange-400' },
  { id: 'cleaning', title: 'Cleaning', description: 'Professional residential & commercial.', icon: 'Sparkles', gradient: 'from-emerald-500 to-teal-400' },
  { id: 'roofing', title: 'Roofing', description: 'Durable protection for your home.', icon: 'Home', gradient: 'from-slate-600 to-slate-400' },
  { id: 'water-damage', title: 'Water Damage', description: 'Emergency restoration services.', icon: 'Waves', gradient: 'from-blue-700 to-blue-500' },
  { id: 'commercial', title: 'Commercial', description: 'Enterprise-level facility solutions.', icon: 'Construction', gradient: 'from-purple-600 to-indigo-500' },
  { id: 'truck', title: 'Truck Repair', description: 'Keep your fleet on the move.', icon: 'Truck', gradient: 'from-red-500 to-rose-400' },
  { id: 'handyman', title: 'Handyman', description: 'Versatile home repair expertise.', icon: 'Settings', gradient: 'from-gray-600 to-zinc-400' },
  { id: 'painting', title: 'Painting & Drywall', description: 'Flawless finishes for every room.', icon: 'Paintbrush', gradient: 'from-pink-500 to-rose-400' },
  { id: 'home-repair', title: 'Home Repairing', description: 'General maintenance and fixes.', icon: 'Hammer', gradient: 'from-amber-600 to-orange-500' },
  { id: 'bathroom', title: 'Bathroom Remodel', description: 'Transform your private space.', icon: 'Droplets', gradient: 'from-teal-600 to-emerald-500' },
  { id: 'basement', title: 'Basement Services', description: 'Unlock your home\'s potential.', icon: 'ShieldCheck', gradient: 'from-indigo-600 to-violet-500' },
  { id: 'pipes', title: 'Leak Fixing', description: 'Stop drips before they cost more.', icon: 'Droplets', gradient: 'from-blue-500 to-indigo-400' }
];

export const HOW_IT_WORKS: Step[] = [
  { id: 1, title: 'Request Service', description: 'Tell us what you need via web, chat, or phone.', icon: 'Smartphone' },
  { id: 2, title: 'AI Instant Response', description: 'Our AI agents confirm details within seconds.', icon: 'Bot' },
  { id: 3, title: 'Auto-Scheduling', description: 'Book a time that works for you automatically.', icon: 'Calendar' },
  { id: 4, title: 'Expert Assigned', description: 'A certified local professional is dispatched.', icon: 'Users' },
  { id: 5, title: 'Job Completed', description: 'Feedback collected & digital invoice sent.', icon: 'Sparkles' }
];

export const BUSINESS_FEATURES: Feature[] = [
  { id: 'ai-lead', title: 'AI Lead Automation', description: 'Capture and qualify leads 24/7 without lifting a finger.', icon: 'Bot' },
  { id: 'missed-call', title: 'Missed Call Auto-Text', description: 'Never lose a customer. Auto-text back missed calls instantly.', icon: 'MessageSquare' },
  { id: 'smart-chatbot', title: 'Smart Chatbot (24/7)', description: 'Handle FAQs and bookings via a human-like interface.', icon: 'Headphones' },
  { id: 'crm', title: 'CRM Dashboard', description: 'Full view of customer history, leads, and job status.', icon: 'PieChart' },
  { id: 'referral', title: 'Referral System', description: 'Automated referral codes to grow your viral presence.', icon: 'Share2' },
  { id: 'campaigns', title: 'Offer Manager', description: 'Run promotional campaigns with built-in tracking.', icon: 'Megaphone' }
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: 'Sarah Johnson', role: 'Homeowner', content: 'The fastest AC repair I\'ve ever experienced. The AI booking was incredibly smooth!', rating: 5, avatar: 'https://picsum.photos/seed/sarah/100/100' },
  { id: 2, name: 'Mark Thompson', role: 'Property Manager', content: 'The CRM for business owners is a game-changer. I manage 50 units effortlessly.', rating: 5, avatar: 'https://picsum.photos/seed/mark/100/100' },
  { id: 3, name: 'Elena Rodriguez', role: 'Business Owner', content: 'That missed call text-back feature alone saved us 3 clients in the first week.', rating: 5, avatar: 'https://picsum.photos/seed/elena/100/100' }
];

export const FAQS: FAQ[] = [
  { id: 1, question: 'How quickly can I get an expert?', answer: 'Our AI scheduling typically matches you with an expert for same-day or next-day service.' },
  { id: 2, question: 'Are all technicians certified?', answer: 'Yes, every professional on our platform undergoes a rigorous background check and certification process.' },
  { id: 3, question: 'What is the "Missed Call Auto-Text" feature?', answer: 'For business owners, if you miss a call, our system automatically sends a friendly text to the customer to start a conversation.' },
  { id: 4, question: 'Do you offer emergency services?', answer: 'Yes, we provide 24/7 emergency restoration and repair services for water damage, plumbing, and electrical issues.' }
];

export const ICON_MAP: Record<string, any> = {
  Wind, Droplets, Zap, Sparkles, Home, Hammer, Paintbrush, 
  Truck, ShieldCheck, Thermometer, Construction, Waves, 
  Lock, Settings, MessageSquare, Calendar, Users, 
  PieChart, Share2, Megaphone, Smartphone, Bot, Headphones
};
