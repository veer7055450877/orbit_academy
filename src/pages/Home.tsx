import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowRight, Trophy, Users, BookOpen, Clock, ChevronDown, Plus, Minus, Star, CheckCircle, Leaf } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

const TimelineItem = ({ year, title, desc, icon: Icon }: any) => (
  <motion.div
    className="min-w-[320px] md:min-w-[450px] bg-white/10 backdrop-blur-md border border-white/10 p-10 rounded-3xl relative group hover:bg-white/15 transition-all duration-500"
    whileHover={{ y: -10, scale: 1.02 }}
  >
    <div className="absolute -top-6 -left-6 w-16 h-16 bg-gradient-to-br from-orbit-gold to-emerald-600 text-white rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500">
      <Icon className="w-8 h-8" />
    </div>
    <span className="text-7xl font-bold text-white/5 absolute top-4 right-6 font-display select-none">{year}</span>
    <h3 className="text-2xl font-bold text-white mt-8 font-display">{title}</h3>
    <p className="text-gray-300 leading-relaxed mt-4 text-lg">{desc}</p>
  </motion.div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
      >
        <span className={`text-lg font-medium transition-colors duration-300 ${isOpen ? 'text-orbit-navy' : 'text-gray-600 group-hover:text-orbit-navy'}`}>
          {question}
        </span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-orbit-navy text-white rotate-180' : 'bg-gray-100 text-gray-500'}`}>
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-gray-500 leading-relaxed pr-8">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Home = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    // Removed overflow-x-hidden from here to fix sticky positioning.
    // Body handles global overflow.
    <div className="bg-orbit-bg min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center relative pt-32 pb-20 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-b from-emerald-50 to-transparent rounded-full blur-3xl -z-10 opacity-60 translate-x-1/3 -translate-y-1/4 animate-float" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-t from-teal-50 to-transparent rounded-full blur-3xl -z-10 opacity-60 -translate-x-1/3 translate-y-1/4" />

        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 shadow-sm text-orbit-navy text-sm font-medium mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orbit-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orbit-gold"></span>
              </span>
              Admissions Open for 2025 Batch
            </div>
            <h1 className="text-6xl md:text-8xl font-bold text-orbit-navy leading-[1.05] mb-8 font-display tracking-tight">
              Cultivating <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orbit-navy via-orbit-gold to-orbit-navy bg-[length:200%_auto] animate-gradient">Genius.</span>
            </h1>
            <p className="text-xl text-gray-500 mb-10 max-w-lg leading-relaxed">
              We don't just teach; we engineer your path to competitive exam success through precision, discipline, and modern pedagogy.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/courses">
                <Button size="lg" className="rounded-full px-8 h-14 text-lg shadow-xl shadow-orbit-navy/20 hover:shadow-orbit-navy/30 hover:scale-105 transition-all">
                  Start Your Preparation <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="lg" className="rounded-full px-8 h-14 text-lg bg-white/50 backdrop-blur-sm hover:bg-white/80">
                  Our Methodology
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden md:block"
          >
            <div className="relative z-10 grid grid-cols-2 gap-6">
              <div className="space-y-6 mt-12">
                <div className="glass-panel p-8 rounded-[2rem] border-l-8 border-orbit-gold transform hover:-translate-y-2 transition-transform duration-300 shadow-lg">
                  <h3 className="text-5xl font-bold text-orbit-navy mb-2 font-display">20+</h3>
                  <p className="text-gray-500 font-medium">Years of Excellence</p>
                </div>
                <div className="bg-orbit-navy p-8 rounded-[2rem] shadow-2xl text-white transform hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-orbit-gold/20 rounded-full blur-2xl group-hover:bg-orbit-gold/30 transition-colors" />
                  <h3 className="text-5xl font-bold text-orbit-gold mb-2 font-display relative z-10">5k+</h3>
                  <p className="text-gray-300 font-medium relative z-10">Successful Students</p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="glass-panel p-8 rounded-[2rem] transform hover:-translate-y-2 transition-transform duration-300 shadow-lg">
                  <h3 className="text-5xl font-bold text-orbit-navy mb-2 font-display">98%</h3>
                  <p className="text-gray-500 font-medium">Selection Rate</p>
                </div>
                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
                  <h3 className="text-5xl font-bold text-orbit-navy mb-2 font-display">15+</h3>
                  <p className="text-gray-500 font-medium">Exams Covered</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400"
        >
           <span className="text-xs uppercase tracking-widest">Scroll</span>
           <ChevronDown className="w-6 h-6 animate-bounce" />
        </motion.div>
      </section>

      {/* Horizontal Scroll Timeline - Sticky Fix Applied */}
      <section ref={targetRef} className="h-[300vh] relative">
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden bg-orbit-navy text-white">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-orbit-navy to-transparent z-20 pointer-events-none" />

          <div className="container mx-auto px-6 mb-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <h2 className="text-4xl md:text-6xl font-bold text-orbit-gold font-display mb-6">The Orbit Journey</h2>
              <p className="text-gray-400 text-lg">
                From a single classroom to a premier institute, explore how we've redefined education over two decades.
              </p>
            </motion.div>
          </div>

          <motion.div style={{ x }} className="flex gap-8 px-6 md:px-20 relative z-10 items-center w-max">
            <TimelineItem
              year="2005"
              title="Foundation"
              desc="Established with a vision to revolutionize competitive coaching in Agra."
              icon={BookOpen}
            />
            <TimelineItem
              year="2010"
              title="Expansion"
              desc="Expanded to 3 centers, introducing digital learning aids for the first time."
              icon={Users}
            />
            <TimelineItem
              year="2015"
              title="Innovation"
              desc="Launched proprietary 'Orbit Analytics' to track student performance granularly."
              icon={Trophy}
            />
            <TimelineItem
              year="2020"
              title="Hybrid Model"
              desc="Seamlessly integrated offline rigor with online flexibility."
              icon={Clock}
            />
             <TimelineItem
              year="2025"
              title="Future Ready"
              desc="Implementing AI-driven personalized learning paths for every student."
              icon={Star}
            />
             <div className="min-w-[300px] flex items-center justify-center pl-10">
                <Link to="/about">
                  <Button variant="secondary" size="lg" className="rounded-full w-48 h-48 text-2xl font-bold shadow-[0_0_60px_rgba(16,185,129,0.3)] hover:scale-110 transition-transform border-4 border-orbit-navy/20">
                    Join The<br/>Legacy
                  </Button>
                </Link>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-orbit-bg relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-orbit-navy font-display mb-4">Why Orbit?</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">We combine traditional discipline with futuristic technology.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "AI-Driven Analytics", desc: "Personalized performance tracking to identify weak spots instantly.", icon: Trophy },
              { title: "Expert Faculty", desc: "Learn from IITians and Medicos with 10+ years of experience.", icon: Users },
              { title: "Hybrid Learning", desc: "Seamlessly switch between offline and online classes.", icon: Leaf },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-[2rem] shadow-lg border border-gray-100 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-orbit-gold/10 rounded-full blur-2xl group-hover:bg-orbit-gold/20 transition-colors" />
                <div className="w-14 h-14 bg-orbit-navy text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-orbit-navy mb-3">{item.title}</h3>
                <p className="text-gray-500">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white relative rounded-t-[3rem]">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-16">
            <span className="text-orbit-gold font-bold tracking-wider uppercase text-sm">Common Queries</span>
            <h2 className="text-4xl md:text-5xl font-bold text-orbit-navy mt-3 font-display">Frequently Asked Questions</h2>
          </div>

          <div className="bg-gray-50 rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-gray-100">
            <FAQItem
              question="How is Orbit Academy different from other institutes?"
              answer="We focus on 'First Principles Thinking' and personalized analytics. Unlike mass coaching, we maintain a low student-teacher ratio to ensure individual attention and doubt clearing."
            />
            <FAQItem
              question="Do you offer scholarship programs?"
              answer="Yes, we conduct the Orbit Talent Search Exam (OTSE) annually. Top performers can secure up to 100% scholarship on tuition fees."
            />
            <FAQItem
              question="Is the study material included in the fee?"
              answer="Absolutely. Our comprehensive study material, including daily practice papers (DPPs), question banks, and mock test series, is included in the course fee."
            />
            <FAQItem
              question="Can parents track student progress?"
              answer="Yes, parents get access to a dedicated app where they can view attendance, test scores, and faculty feedback in real-time."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 container mx-auto px-6">
        <div className="bg-orbit-navy rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden group shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orbit-gold/10 rounded-full blur-[120px] group-hover:bg-orbit-gold/20 transition-colors duration-1000"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[100px]"></div>

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 font-display tracking-tight">Ready to launch your career?</h2>
            <p className="text-gray-300 mb-12 text-xl leading-relaxed">
              Join the league of toppers. Experience the Orbit difference today with a free counseling session.
            </p>
            <Link to="/contact" className='w-fit relative mx-auto block rounded-full'>
              <Button size="lg" className="bg-white text-orbit-navy hover:bg-orbit-gold hover:text-orbit-navy h-16 px-12 rounded-full text-lg font-bold transition-all hover:scale-105">
                Schedule Counseling
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
