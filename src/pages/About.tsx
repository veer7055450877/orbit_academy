import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Zap } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, desc }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
  >
    <div className="w-12 h-12 bg-orbit-navy/5 text-orbit-navy rounded-xl flex items-center justify-center mb-6">
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="text-xl font-bold text-orbit-navy mb-3">{title}</h3>
    <p className="text-gray-500 leading-relaxed">{desc}</p>
  </motion.div>
);

export const About = () => {
  return (
    <div className="pt-24 pb-20 bg-orbit-bg">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-bold text-orbit-navy mb-6">More Than Just Coaching.</h1>
          <p className="text-xl text-gray-500">
            Orbit Academy was born from a simple idea: Education should be engineered for success, not just delivered.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <div className="relative">
             <div className="aspect-square rounded-3xl bg-gray-200 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Students studying" className="w-full h-full object-cover" />
             </div>
             <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl max-w-xs hidden md:block">
                <p className="text-orbit-navy font-bold text-lg">"Discipline is the bridge between goals and accomplishment."</p>
             </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-orbit-navy mb-6">Our Philosophy</h2>
            <div className="space-y-6 text-gray-600 leading-relaxed">
              <p>
                Located in the heart of Agra, Orbit Academy has spent two decades refining the art of competitive exam preparation. We believe that intelligence is not fixed—it is cultivated through rigorous practice and strategic guidance.
              </p>
              <p>
                Our methodology moves beyond rote memorization. We focus on 'First Principles Thinking', teaching students to deconstruct complex problems into fundamental truths.
              </p>
              <p>
                Whether it's JEE, NEET, or Foundation courses, our environment is designed to simulate the pressure of real exams while providing the support system of a family.
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={Target}
            title="Precision Learning"
            desc="Curriculum designed to eliminate waste. We focus on high-yield topics and exam-specific strategies."
          />
          <FeatureCard 
            icon={Users}
            title="Elite Faculty"
            desc="Mentors who are IITians and Medicos themselves, bringing real-world experience to the classroom."
          />
          <FeatureCard 
            icon={Zap}
            title="Modern Tech"
            desc="From AI-driven performance analysis to hybrid classrooms, we leverage technology to enhance learning."
          />
        </div>
      </div>
    </div>
  );
};
