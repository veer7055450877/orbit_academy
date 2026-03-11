import React from 'react';
import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Home, AlertTriangle, Lock, FileQuestion } from 'lucide-react';

const ErrorContent = ({ code }: { code: string }) => {
  switch (code) {
    case '403':
    case '401':
      return {
        title: "Access Denied",
        msg: "You don't have permission to access this restricted area.",
        icon: Lock
      };
    case '404':
      return {
        title: "Page Not Found",
        msg: "The page you are looking for might have been removed or is temporarily unavailable.",
        icon: FileQuestion
      };
    case '500':
      return {
        title: "Server Error",
        msg: "Something went wrong on our end. Please try again later.",
        icon: AlertTriangle
      };
    default:
      return {
        title: "Unknown Error",
        msg: "An unexpected error occurred.",
        icon: AlertTriangle
      };
  }
};

export const ErrorPage = () => {
  const { code = '404' } = useParams();
  const content = ErrorContent({ code });
  const Icon = content.icon;

  return (
    <div className="min-h-screen bg-orbit-bg flex items-center justify-center p-6 relative overflow-hidden">
      {/* Glitchy Background Effect */}
      <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orbit-navy/20 rounded-full blur-[100px] animate-pulse" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-lg w-full text-center relative z-10"
      >
        <motion.div 
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center mx-auto mb-8 border border-gray-100"
        >
          <Icon className="w-10 h-10 text-orbit-navy" />
        </motion.div>

        <h1 className="text-9xl font-bold text-orbit-navy/10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 select-none">
          {code}
        </h1>

        <h2 className="text-4xl font-bold text-orbit-navy mb-4">{content.title}</h2>
        <p className="text-gray-500 text-lg mb-10 leading-relaxed">
          {content.msg}
        </p>

        <div className="flex justify-center gap-4">
          <Link to="/">
            <Button size="lg" className="shadow-lg shadow-orbit-navy/20">
              <Home className="w-4 h-4 mr-2" /> Back to Home
            </Button>
          </Link>
          <button onClick={() => window.history.back()} className="px-6 py-3 rounded-lg font-medium text-gray-500 hover:bg-gray-100 transition-colors">
            Go Back
          </button>
        </div>
      </motion.div>
    </div>
  );
};
