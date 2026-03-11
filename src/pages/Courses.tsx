import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, CheckCircle, Book, Calendar } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';

interface Course {
  id: string;
  title: string;
  category: 'Engineering' | 'Medical' | 'Foundation';
  duration: string;
  mode: 'Offline' | 'Online' | 'Hybrid';
  price: string;
  description: string;
  syllabus: string[];
  eligibility: string;
}

const courses: Course[] = [
  {
    id: '1',
    title: 'JEE Advanced Mastery',
    category: 'Engineering',
    duration: '2 Years',
    mode: 'Hybrid',
    price: '₹ 1,20,000 / year',
    description: 'Comprehensive program for JEE Mains & Advanced with focus on problem-solving and concept depth.',
    syllabus: ['Physics: Mechanics to Modern Physics', 'Chemistry: Organic, Inorganic, Physical', 'Maths: Calculus, Algebra, Trigonometry'],
    eligibility: 'Class 10th Passed'
  },
  {
    id: '2',
    title: 'NEET Prime',
    category: 'Medical',
    duration: '2 Years',
    mode: 'Offline',
    price: '₹ 1,15,000 / year',
    description: 'Targeted preparation for NEET with extensive biology diagrams, chemistry reactions, and physics numericals.',
    syllabus: ['Biology: Botany & Zoology', 'Chemistry: Full Syllabus', 'Physics: Medical Focus'],
    eligibility: 'Class 10th Passed'
  },
  {
    id: '3',
    title: 'Foundation Builder',
    category: 'Foundation',
    duration: '1 Year',
    mode: 'Offline',
    price: '₹ 65,000 / year',
    description: 'Build a strong base for competitive exams starting early. For class 9th and 10th students.',
    syllabus: ['Science Olympiad Prep', 'Mathematics Olympiad Prep', 'School Curriculum Support'],
    eligibility: 'Class 8th Passed'
  },
  {
    id: '4',
    title: 'Crash Course 2025',
    category: 'Engineering',
    duration: '3 Months',
    mode: 'Online',
    price: '₹ 25,000',
    description: 'Intensive revision course for final attempt students.',
    syllabus: ['Rapid Revision', 'Mock Tests', 'Doubt Clearing'],
    eligibility: 'Class 12th / Dropper'
  }
];

export const Courses = () => {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [filter, setFilter] = useState('All');

  const filteredCourses = filter === 'All' ? courses : courses.filter(c => c.category === filter);

  return (
    <div className="pt-24 min-h-screen bg-orbit-bg pb-20 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-bold text-orbit-navy mb-4">Academic Programs</h1>
            <p className="text-gray-500 max-w-xl">
              Meticulously designed curriculums to ensure deep understanding and exam success.
            </p>
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2">
            {['All', 'Engineering', 'Medical', 'Foundation'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap",
                  filter === cat 
                    ? "bg-orbit-navy text-white shadow-md" 
                    : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <motion.div
              key={course.id}
              layoutId={`card-${course.id}`}
              onClick={() => setSelectedCourse(course)}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md hover:border-orbit-gold/30 transition-all group"
              whileHover={{ y: -4 }}
            >
              <div className="flex justify-between items-start mb-4">
                <span className="px-3 py-1 rounded-full bg-gray-100 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  {course.category}
                </span>
                <span className="text-orbit-gold font-bold">{course.mode}</span>
              </div>
              <h3 className="text-xl font-bold text-orbit-navy mb-2 group-hover:text-orbit-gold transition-colors">{course.title}</h3>
              <p className="text-gray-500 text-sm line-clamp-2 mb-6">{course.description}</p>
              
              <div className="flex items-center gap-4 text-sm text-gray-400 border-t border-gray-100 pt-4">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" /> {course.duration}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" /> New Batch
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Side Modal - Fixed Positioning Fix */}
      <AnimatePresence>
        {selectedCourse && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCourse(null)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[90]"
            />
            <motion.div
              layoutId={`card-${selectedCourse.id}`}
              className="fixed inset-y-0 right-0 w-full md:w-[500px] bg-white shadow-2xl z-[100] p-8 overflow-y-auto"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <button 
                onClick={() => setSelectedCourse(null)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-6 h-6 text-gray-500" />
              </button>

              <span className="text-orbit-gold font-bold text-sm uppercase tracking-wider mb-2 block">
                {selectedCourse.category}
              </span>
              <h2 className="text-3xl font-bold text-orbit-navy mb-6">{selectedCourse.title}</h2>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Overview</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {selectedCourse.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <span className="text-sm text-gray-500 block mb-1">Duration</span>
                    <span className="font-semibold text-orbit-navy">{selectedCourse.duration}</span>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <span className="text-sm text-gray-500 block mb-1">Eligibility</span>
                    <span className="font-semibold text-orbit-navy">{selectedCourse.eligibility}</span>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <span className="text-sm text-gray-500 block mb-1">Mode</span>
                    <span className="font-semibold text-orbit-navy">{selectedCourse.mode}</span>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <span className="text-sm text-gray-500 block mb-1">Fee Structure</span>
                    <span className="font-semibold text-orbit-navy">{selectedCourse.price}</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Book className="w-5 h-5 text-orbit-gold" /> Syllabus Coverage
                  </h3>
                  <ul className="space-y-3">
                    {selectedCourse.syllabus.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-600">
                        <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-gray-100">
                  <Button className="w-full" size="lg">Enroll Now</Button>
                  <p className="text-center text-xs text-gray-400 mt-4">
                    *Fees are subject to change. Contact administration for scholarship details.
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
