import React from 'react';
import { Button } from '../components/ui/Button';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

export const Contact = () => {
  return (
    <div className="pt-24 pb-20 bg-orbit-bg min-h-screen">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h1 className="text-4xl font-bold text-orbit-navy mb-6">Get in Touch</h1>
            <p className="text-gray-500 mb-10">
              Have questions about our courses or admission process? We're here to help you navigate your path to success.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-orbit-gold">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-orbit-navy text-lg">Visit Us</h3>
                  <p className="text-gray-500">123 Knowledge Park, MG Road,<br />Agra, Uttar Pradesh 282002</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-orbit-gold">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-orbit-navy text-lg">Call Us</h3>
                  <p className="text-gray-500">+91 98765 43210</p>
                  <p className="text-gray-500">+91 562 1234567</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-orbit-gold">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-orbit-navy text-lg">Email Us</h3>
                  <p className="text-gray-500">admissions@orbit.edu</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <Button className="bg-green-600 hover:bg-green-700 text-white w-full md:w-auto">
                <MessageCircle className="w-5 h-5 mr-2" /> Chat on WhatsApp
              </Button>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold text-orbit-navy mb-6">Send a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orbit-navy focus:ring-1 focus:ring-orbit-navy outline-none transition-all" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orbit-navy focus:ring-1 focus:ring-orbit-navy outline-none transition-all" placeholder="Doe" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orbit-navy focus:ring-1 focus:ring-orbit-navy outline-none transition-all" placeholder="john@example.com" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Course Interest</label>
                <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orbit-navy focus:ring-1 focus:ring-orbit-navy outline-none transition-all bg-white">
                  <option>JEE Advanced</option>
                  <option>NEET</option>
                  <option>Foundation (9th-10th)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orbit-navy focus:ring-1 focus:ring-orbit-navy outline-none transition-all" placeholder="How can we help you?" />
              </div>

              <Button className="w-full" size="lg">Send Message</Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
