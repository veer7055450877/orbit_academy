import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-orbit-navy text-white pt-20 pb-10 rounded-t-[3rem] mt-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <div className="w-3 h-3 bg-orbit-gold rounded-full" />
              </div>
              <span className="text-xl font-bold tracking-tight">ORBIT ACADEMY</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering students to achieve their dreams through disciplined guidance and modern educational methodologies for over 20 years.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-orbit-gold">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-300">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/courses" className="hover:text-white transition-colors">All Courses</Link></li>
              <li><Link to="/results" className="hover:text-white transition-colors">Success Stories</Link></li>
              <li><Link to="/faculty" className="hover:text-white transition-colors">Our Faculty</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-orbit-gold">Legal</h4>
            <ul className="space-y-4 text-sm text-gray-300">
              <li><Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Student Handbook</Link></li>
              <li><Link to="/admin" className="hover:text-white transition-colors">Admin Login</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-orbit-gold">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orbit-gold shrink-0" />
                <span>123 Knowledge Park, MG Road, Agra, Uttar Pradesh</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orbit-gold shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-orbit-gold shrink-0" />
                <span>admissions@orbit.edu</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">© 2025 Orbit Academy. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-orbit-gold hover:text-orbit-navy transition-all">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-orbit-gold hover:text-orbit-navy transition-all">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-orbit-gold hover:text-orbit-navy transition-all">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
