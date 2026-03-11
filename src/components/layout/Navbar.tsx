import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, User, LogOut } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';
import { useAuth } from '../../context/AuthContext';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Courses', path: '/courses' },
  { name: 'Results', path: '/results' },
  { name: 'Faculty', path: '/faculty' },
  { name: 'Contact', path: '/contact' },
];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-6 left-0 right-0 z-50 flex justify-center pointer-events-none"
      >
        <div className="pointer-events-auto w-[95%] max-w-6xl relative">
          <div className="glass-nav rounded-full px-4 py-3 flex items-center justify-between relative shadow-xl shadow-orbit-navy/5">

            {/* Logo Area */}
            <Link to="/" className="flex items-center gap-2 z-50 pl-2 shrink-0">
              <div className="w-10 h-10 bg-orbit-navy rounded-full flex items-center justify-center shadow-lg ring-2 ring-white/20">
                <div className="w-3 h-3 bg-orbit-gold rounded-full" />
              </div>
              <span className="text-xl font-bold tracking-tight text-orbit-navy font-display hidden sm:block">
                ORBIT<span className="text-orbit-gold">.</span>
              </span>
            </Link>

            {/* Desktop Nav - Perfectly Centered via Absolute Positioning */}
            <div className="hidden lg:flex relative top-1/2 items-center gap-1 bg-gray-100/80 backdrop-blur-sm p-1.5 rounded-full border border-gray-200/50 shadow-inner">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative px-5 py-2 rounded-full text-sm font-medium transition-all duration-300"
                >
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-white rounded-full shadow-sm border border-gray-100"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className={cn(
                    "relative z-10 transition-colors duration-200",
                    location.pathname === link.path ? "text-orbit-navy font-bold" : "text-gray-500 hover:text-orbit-navy"
                  )}>
                    {link.name}
                  </span>
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-3 pr-1 shrink-0 z-50">
              {user ? (
                 <div className="flex items-center gap-2">
                   {user.role === 'admin' && (
                     <Link to="/admin/dashboard">
                        <Button variant="outline" size="sm" className="rounded-full border-orbit-gold text-orbit-navy hover:bg-orbit-gold/10">
                          Admin
                        </Button>
                     </Link>
                   )}
                   <Link to="/dashboard">
                     <Button variant="ghost" size="sm" className="rounded-full gap-2 hover:bg-gray-100/80">
                       <User className="w-4 h-4" />
                       <span className="max-w-[100px] truncate">{user.name.split(' ')[0]}</span>
                     </Button>
                   </Link>
                   <button onClick={logout} className="p-2 hover:bg-red-50 text-gray-500 hover:text-red-500 rounded-full transition-colors">
                      <LogOut className="w-4 h-4" />
                   </button>
                 </div>
              ) : (
                <Link to="/login">
                  <Button variant="ghost" size="sm" className="rounded-full hover:bg-gray-100/80 px-6 font-medium">Login</Button>
                </Link>
              )}
              <Link to="/courses">
                <Button size="sm" className="bg-orbit-navy text-white rounded-full px-6 shadow-lg shadow-orbit-navy/20 hover:shadow-orbit-navy/30 hover:scale-105 transition-all duration-300">
                  Join Now <ChevronRight className="w-3 h-3 ml-1" />
                </Button>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              className="lg:hidden z-50 text-orbit-navy p-2.5 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="fixed inset-x-4 top-24 z-50 bg-white/90 backdrop-blur-xl rounded-[2rem] p-6 shadow-2xl border border-white/40 lg:hidden flex flex-col gap-2 overflow-hidden"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="flex items-center justify-between text-lg font-medium text-orbit-navy p-4 hover:bg-gray-50 rounded-2xl transition-all group"
                >
                  {link.name}
                  <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-orbit-navy transition-colors" />
                </Link>
              ))}
              <div className="h-px bg-gray-100 my-4" />
              <div className="grid grid-cols-2 gap-3">
                <Link to="/login">
                  <Button className="w-full rounded-xl py-3" variant="outline">Login</Button>
                </Link>
                <Link to="/courses">
                  <Button className="w-full rounded-xl py-3">Get Started</Button>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
