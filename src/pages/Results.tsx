import React from 'react';
import { motion } from 'framer-motion';
import { Star, Award, TrendingUp, Quote } from 'lucide-react';

const RankCard = ({ name, rank, exam, image, score, quote }: any) => (
  <motion.div 
    variants={{
      hidden: { opacity: 0, y: 50 },
      visible: { opacity: 1, y: 0 }
    }}
    className="break-inside-avoid mb-6 group relative"
  >
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:border-orbit-gold/30 transition-all duration-500">
      <div className="relative">
        <img src={image} alt={name} className="w-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-orbit-navy/90 via-transparent to-transparent opacity-80" />
        <div className="absolute bottom-4 left-4 text-white right-4">
          <div className="flex justify-between items-end">
            <div>
               <div className="bg-orbit-gold text-orbit-navy text-[10px] font-bold px-2 py-1 rounded-full inline-flex items-center gap-1 mb-2 uppercase tracking-wide">
                <Star className="w-3 h-3 fill-current" /> AIR {rank}
              </div>
              <h3 className="text-xl font-bold font-display leading-tight">{name}</h3>
            </div>
            <div className="text-right">
              <span className="block text-xs text-gray-300">{exam}</span>
              <span className="font-bold text-green-400">{score}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="p-6">
        <Quote className="w-6 h-6 text-orbit-gold/40 mb-3" />
        <p className="text-gray-500 text-sm italic leading-relaxed">"{quote}"</p>
      </div>
    </div>
  </motion.div>
);

const StatBox = ({ label, value, icon: Icon, delay }: any) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ delay, duration: 0.5 }}
    viewport={{ once: true }}
    className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-[2rem] text-center hover:bg-white/10 transition-colors"
  >
    <Icon className="w-10 h-10 text-orbit-gold mx-auto mb-4" />
    <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-display">{value}</div>
    <div className="text-gray-400 font-medium">{label}</div>
  </motion.div>
);

export const Results = () => {
  const students = [
    {
      name: "Aarav Sharma",
      rank: "45",
      exam: "JEE Advanced",
      score: "310/360",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      quote: "Orbit's rigorous testing schedule was the key to my consistency. The faculty never gave up on me."
    },
    {
      name: "Priya Patel",
      rank: "112",
      exam: "NEET",
      score: "705/720",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      quote: "Biology diagrams and chemistry reactions were made so easy to remember."
    },
    {
      name: "Rohan Gupta",
      rank: "203",
      exam: "JEE Advanced",
      score: "285/360",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      quote: "The doubt clearing sessions were a game changer for my physics concepts."
    },
    {
      name: "Sneha Singh",
      rank: "89",
      exam: "NEET",
      score: "710/720",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      quote: "I owe my success to the disciplined environment at Orbit."
    },
    {
      name: "Vikram Malhotra",
      rank: "15",
      exam: "KVPY",
      score: "SA Stream",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      quote: "Research-oriented approach helped me crack KVPY with ease."
    },
    {
      name: "Ananya Roy",
      rank: "320",
      exam: "JEE Mains",
      score: "99.9 Percentile",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      quote: "Mock tests at Orbit are tougher than the actual exam, which made the real day feel like a breeze."
    }
  ];

  return (
    <div className="pt-32 pb-20 bg-orbit-bg min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-block"
          >
            <span className="text-orbit-gold font-bold tracking-widest uppercase text-sm mb-4 block">Hall of Fame</span>
            <h1 className="text-5xl md:text-7xl font-bold text-orbit-navy mb-8 font-display">Proven Excellence</h1>
            <p className="text-gray-500 max-w-2xl mx-auto text-xl leading-relaxed">
              Numbers don't lie. Our consistent track record of producing toppers speaks for the efficacy of our methodology.
            </p>
          </motion.div>
        </div>

        {/* Masonry Layout with Staggered Animation */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="masonry-grid mb-32"
        >
          {students.map((student, index) => (
            <RankCard key={index} {...student} />
          ))}
        </motion.div>

        {/* Dark Stats Section */}
        <div className="bg-orbit-navy rounded-[3rem] p-12 md:p-24 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px]"></div>
          
          <div className="relative z-10 grid md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 font-display">The Orbit Impact</h2>
              <p className="text-gray-400 mb-10 leading-relaxed text-lg">
                Over the last 20 years, we have helped thousands of students realize their dreams. Our alumni are now studying in top institutions across the globe, creating a powerful network of success.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <StatBox label="IIT Selections" value="1200+" icon={Award} delay={0.2} />
                <StatBox label="Medical Seats" value="850+" icon={TrendingUp} delay={0.4} />
              </div>
            </div>
            <div className="h-full min-h-[400px] bg-white/5 backdrop-blur-md rounded-[2.5rem] border border-white/10 p-10 flex items-center justify-center relative group cursor-pointer overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-orbit-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
               <div className="text-center relative z-10">
                 <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(255,255,255,0.2)] group-hover:scale-110 transition-transform duration-300">
                    <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[22px] border-l-orbit-navy border-b-[12px] border-b-transparent ml-2"></div>
                 </div>
                 <h3 className="text-white font-bold text-2xl mb-2">Watch Success Stories</h3>
                 <p className="text-gray-400">Hear from our toppers directly</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
