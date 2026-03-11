import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Loader2, AlertCircle } from 'lucide-react';

export const Login = () => {
  const [email, setEmail] = useState('student@orbit.edu');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = await login(email, password);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Invalid credentials. Try student@orbit.edu / password');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-orbit-bg relative overflow-hidden px-4">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-orbit-gold/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orbit-navy/5 rounded-full blur-3xl" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-2xl border border-white/50 w-full max-w-md relative"
      >
        <div className="text-center mb-10">
          <div className="w-12 h-12 bg-orbit-navy rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-orbit-navy/20">
            <div className="w-4 h-4 bg-orbit-gold rounded-full" />
          </div>
          <h1 className="text-2xl font-bold text-orbit-navy font-display">Welcome Back</h1>
          <p className="text-gray-500 mt-2">Enter your credentials to access the portal</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 ml-1">Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-orbit-navy focus:ring-2 focus:ring-orbit-navy/10 outline-none transition-all"
              placeholder="student@orbit.edu"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 ml-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-orbit-navy focus:ring-2 focus:ring-orbit-navy/10 outline-none transition-all"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg">
              <AlertCircle className="w-4 h-4" /> {error}
            </div>
          )}

          <Button 
            className="w-full rounded-xl py-4 text-lg shadow-lg shadow-orbit-navy/20" 
            disabled={isLoading}
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Sign In'}
          </Button>

          <div className="text-center mt-6">
            <a href="#" className="text-sm text-gray-400 hover:text-orbit-navy transition-colors">Forgot Password?</a>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
