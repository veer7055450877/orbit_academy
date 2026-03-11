import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Mail } from 'lucide-react';

const FacultyCard = ({ name, role, exp, subject, image }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group"
  >
    <div className="h-64 overflow-hidden relative">
      <img src={image} alt={name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-orbit-navy/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
        <div className="flex gap-4 text-white">
          <Linkedin className="w-5 h-5 cursor-pointer hover:text-orbit-gold" />
          <Mail className="w-5 h-5 cursor-pointer hover:text-orbit-gold" />
        </div>
      </div>
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-orbit-navy">{name}</h3>
      <p className="text-orbit-gold font-medium text-sm mb-4">{role}</p>
      <div className="flex justify-between text-sm text-gray-500 border-t border-gray-100 pt-4">
        <span>{subject}</span>
        <span>{exp} Exp</span>
      </div>
    </div>
  </motion.div>
);

export const Faculty = () => {
  return (
    <div className="pt-24 pb-20 bg-orbit-bg">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h1 className="text-4xl font-bold text-orbit-navy mb-4">Meet the Mentors</h1>
          <p className="text-gray-500 max-w-2xl">
            Our faculty comprises industry veterans, ex-IITians, and subject matter experts dedicated to sculpting the next generation of leaders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FacultyCard 
            name="Dr. R.K. Verma"
            role="HOD Physics"
            subject="Physics"
            exp="22 Years"
            image="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
          />
          <FacultyCard 
            name="Prof. Anita Desai"
            role="HOD Chemistry"
            subject="Chemistry"
            exp="18 Years"
            image="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
          />
          <FacultyCard 
            name="Er. Vikram Singh"
            role="Senior Mathematics Faculty"
            subject="Mathematics"
            exp="15 Years"
            image="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
          />
        </div>
      </div>
    </div>
  );
};
