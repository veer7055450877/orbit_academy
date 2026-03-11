import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Calendar, Clock, Download, 
  TrendingUp, Bell, Settings, LogOut, FileText, User
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';

const SidebarItem = ({ icon: Icon, label, active = false, onClick }: any) => (
  <div 
    onClick={onClick}
    className={cn(
      "flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all",
      active ? "bg-orbit-navy text-white shadow-lg shadow-orbit-navy/20" : "text-gray-500 hover:bg-gray-100 hover:text-orbit-navy"
    )}
  >
    <Icon className="w-5 h-5" />
    <span className="font-medium">{label}</span>
  </div>
);

const StatCard = ({ title, value, sub, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start justify-between">
    <div>
      <p className="text-gray-500 text-sm mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-orbit-navy">{value}</h3>
      <p className="text-xs text-green-500 mt-2 font-medium">{sub}</p>
    </div>
    <div className={cn("p-3 rounded-xl", color)}>
      <Icon className="w-6 h-6 text-white" />
    </div>
  </div>
);

// Tab Components
const OverviewTab = () => (
  <div className="space-y-8">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard 
        title="Course Progress" 
        value="68%" 
        sub="+12% this week" 
        icon={BookOpen} 
        color="bg-blue-500" 
      />
      <StatCard 
        title="Attendance" 
        value="92%" 
        sub="Excellent" 
        icon={Clock} 
        color="bg-green-500" 
      />
      <StatCard 
        title="Next Test" 
        value="2 Days" 
        sub="Physics Mock #4" 
        icon={Calendar} 
        color="bg-orbit-gold" 
      />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-orbit-navy mb-4">Upcoming Schedule</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-lg flex flex-col items-center justify-center text-xs font-bold shadow-sm text-gray-500">
                    <span>10</span>
                    <span>OCT</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-orbit-navy">Physics - Rotational Motion</h4>
                    <p className="text-sm text-gray-500">10:00 AM - 12:00 PM • Room 204</p>
                  </div>
                </div>
                <Button size="sm" variant="outline">Join Online</Button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-orbit-navy text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orbit-gold/20 rounded-full -mr-10 -mt-10 blur-2xl" />
          <h3 className="font-bold text-lg mb-2">Notice Board</h3>
          <ul className="space-y-4 relative z-10">
            <li className="text-sm text-gray-300 pb-3 border-b border-white/10">
              <span className="text-orbit-gold font-bold block text-xs mb-1">NEW</span>
              Diwali break dates announced. Check full schedule.
            </li>
            <li className="text-sm text-gray-300">
              Chemistry doubt clearing session added for Sunday.
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

const MyCoursesTab = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    {[1, 2].map((i) => (
      <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-start mb-4">
          <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-bold">Engineering</span>
          <span className="text-gray-400 text-sm">2025 Batch</span>
        </div>
        <h3 className="text-xl font-bold text-orbit-navy mb-2">JEE Advanced Mastery</h3>
        <div className="w-full bg-gray-100 h-2 rounded-full mb-4">
          <div className="bg-orbit-gold h-2 rounded-full w-[65%]" />
        </div>
        <div className="flex justify-between text-sm text-gray-500">
          <span>65% Completed</span>
          <span>120/180 Lessons</span>
        </div>
        <Button className="w-full mt-6" variant="outline">Continue Learning</Button>
      </div>
    ))}
  </div>
);

const ProfileTab = ({ user }: any) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 max-w-2xl">
    <div className="flex items-center gap-6 mb-8">
      <div className="w-24 h-24 bg-orbit-navy rounded-full flex items-center justify-center text-white text-3xl font-bold">
        {user?.name.charAt(0)}
      </div>
      <div>
        <h2 className="text-2xl font-bold text-orbit-navy">{user?.name}</h2>
        <p className="text-gray-500">{user?.email}</p>
        <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase">
          Active Student
        </span>
      </div>
    </div>
    
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
          <input type="text" value="+91 98765 43210" disabled className="w-full px-4 py-2 bg-gray-50 rounded-lg border border-gray-200" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Roll Number</label>
          <input type="text" value="ORB2025001" disabled className="w-full px-4 py-2 bg-gray-50 rounded-lg border border-gray-200" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
        <textarea disabled className="w-full px-4 py-2 bg-gray-50 rounded-lg border border-gray-200" rows={3}>
          123, Student Hostel, Knowledge Park, Agra
        </textarea>
      </div>
    </div>
  </div>
);

export const Dashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [showNotifications, setShowNotifications] = useState(false);

  const playNotificationSound = () => {
    // Simple beep sound
    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
    audio.play().catch(e => console.log("Audio play failed", e));
  };

  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications);
    if (!showNotifications) playNotificationSound();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col p-6 fixed h-full z-20">
        <div className="flex items-center gap-2 mb-10 px-2">
          <div className="w-8 h-8 bg-orbit-navy rounded-lg flex items-center justify-center">
            <div className="w-3 h-3 bg-orbit-gold rounded-full" />
          </div>
          <span className="text-xl font-bold text-orbit-navy">ORBIT<span className="text-orbit-gold">.</span></span>
        </div>

        <nav className="space-y-2 flex-1">
          <SidebarItem 
            icon={TrendingUp} 
            label="Overview" 
            active={activeTab === 'overview'} 
            onClick={() => setActiveTab('overview')}
          />
          <SidebarItem 
            icon={BookOpen} 
            label="My Courses" 
            active={activeTab === 'courses'} 
            onClick={() => setActiveTab('courses')}
          />
          <SidebarItem 
            icon={Calendar} 
            label="Schedule" 
            active={activeTab === 'schedule'} 
            onClick={() => setActiveTab('schedule')}
          />
          <SidebarItem 
            icon={FileText} 
            label="Assignments" 
            active={activeTab === 'assignments'} 
            onClick={() => setActiveTab('assignments')}
          />
          <SidebarItem 
            icon={User} 
            label="Profile" 
            active={activeTab === 'profile'} 
            onClick={() => setActiveTab('profile')}
          />
        </nav>

        <div className="border-t border-gray-100 pt-6 space-y-2">
          <SidebarItem icon={Settings} label="Settings" />
          <div onClick={logout} className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all text-red-500 hover:bg-red-50">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-orbit-navy">Welcome back, {user?.name.split(' ')[0]}!</h1>
            <p className="text-gray-500">Here's what's happening with your prep today.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <button 
                onClick={handleNotificationClick}
                className="p-2 bg-white rounded-full shadow-sm border border-gray-100 relative hover:bg-gray-50 transition-colors"
              >
                <Bell className="w-5 h-5 text-gray-500" />
                <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse" />
              </button>
              
              <AnimatePresence>
                {showNotifications && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden"
                  >
                    <div className="p-4 border-b border-gray-50">
                      <h4 className="font-bold text-orbit-navy text-sm">Notifications</h4>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer">
                          <p className="text-sm text-gray-600">New assignment uploaded for Physics.</p>
                          <span className="text-xs text-gray-400 mt-1 block">2 hours ago</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <div className="w-10 h-10 bg-orbit-navy rounded-full flex items-center justify-center text-white font-bold">
              {user?.name.charAt(0)}
            </div>
          </div>
        </header>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'overview' && <OverviewTab />}
          {activeTab === 'courses' && <MyCoursesTab />}
          {activeTab === 'profile' && <ProfileTab user={user} />}
          {activeTab === 'schedule' && (
            <div className="bg-white p-10 rounded-2xl text-center text-gray-500">
              <Calendar className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>Full schedule calendar integration coming soon.</p>
            </div>
          )}
          {activeTab === 'assignments' && (
             <div className="bg-white p-10 rounded-2xl text-center text-gray-500">
              <FileText className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>No pending assignments.</p>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
};
