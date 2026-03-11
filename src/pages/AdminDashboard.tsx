import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, BookOpen, DollarSign, Search, Plus, Trash2, Edit, BarChart3, Settings, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { cn } from '../lib/utils';

const AdminStat = ({ title, value, icon: Icon, trend }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
    <div className="w-12 h-12 bg-orbit-navy/5 rounded-xl flex items-center justify-center text-orbit-navy">
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <p className="text-gray-500 text-sm">{title}</p>
      <h3 className="text-2xl font-bold text-orbit-navy">{value}</h3>
      {trend && <p className="text-xs text-green-600 font-medium mt-1">{trend}</p>}
    </div>
  </div>
);

const StudentsTab = () => {
    const [students, setStudents] = useState([
        { id: 1, name: 'Arjun Sharma', email: 'arjun@gmail.com', course: 'JEE Advanced', status: 'Active' },
        { id: 2, name: 'Priya Patel', email: 'priya@gmail.com', course: 'NEET', status: 'Active' },
        { id: 3, name: 'Rahul Singh', email: 'rahul@gmail.com', course: 'Foundation', status: 'Inactive' },
        { id: 4, name: 'Sneha Gupta', email: 'sneha@gmail.com', course: 'JEE Mains', status: 'Active' },
      ]);
    
      const handleDelete = (id: number) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
          setStudents(students.filter(s => s.id !== id));
        }
      };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-lg text-orbit-navy">Student Directory</h3>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search students..." 
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-orbit-navy"
              />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Course</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {students.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-orbit-navy/10 rounded-full flex items-center justify-center text-orbit-navy font-bold text-xs">
                          {student.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{student.name}</div>
                          <div className="text-xs text-gray-500">{student.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{student.course}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        student.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {student.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-orbit-navy transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(student.id)}
                          className="p-2 hover:bg-red-50 rounded-lg text-gray-500 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
    )
}

const CoursesTab = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center group hover:border-orbit-gold/50 transition-colors">
                <div>
                    <span className="text-xs font-bold text-orbit-gold uppercase tracking-wider mb-1 block">Engineering</span>
                    <h3 className="text-lg font-bold text-orbit-navy">JEE Advanced Mastery</h3>
                    <p className="text-sm text-gray-500 mt-1">120 Students Enrolled</p>
                </div>
                <Button variant="outline" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">Manage</Button>
            </div>
        ))}
        <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl p-6 flex flex-col items-center justify-center text-gray-400 hover:bg-gray-100 hover:border-gray-300 transition-all cursor-pointer">
            <Plus className="w-8 h-8 mb-2" />
            <span className="font-medium">Create New Course</span>
        </div>
    </div>
)

export const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('students');

  if (user?.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8 pt-24">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-orbit-navy">Admin Portal</h1>
            <p className="text-gray-500">Overview of academy performance and management.</p>
          </div>
          <div className="flex gap-3">
             <Button variant="outline" className="gap-2">
                <BarChart3 className="w-4 h-4" /> Reports
             </Button>
             <Button className="gap-2">
                <Plus className="w-4 h-4" /> Add User
             </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <AdminStat title="Total Students" value="1,240" icon={Users} trend="+12% this month" />
          <AdminStat title="Active Courses" value="12" icon={BookOpen} />
          <AdminStat title="Revenue (MTD)" value="₹ 45.2L" icon={DollarSign} trend="+8% vs last month" />
          <AdminStat title="System Status" value="Healthy" icon={Settings} trend="All systems operational" />
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-white p-1 rounded-xl w-fit border border-gray-100">
            {['students', 'courses', 'financials'].map((tab) => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                        "px-6 py-2 rounded-lg text-sm font-medium transition-all capitalize",
                        activeTab === tab 
                            ? "bg-orbit-navy text-white shadow-sm" 
                            : "text-gray-500 hover:text-orbit-navy hover:bg-gray-50"
                    )}
                >
                    {tab}
                </button>
            ))}
        </div>

        <AnimatePresence mode="wait">
            <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
            >
                {activeTab === 'students' && <StudentsTab />}
                {activeTab === 'courses' && <CoursesTab />}
                {activeTab === 'financials' && (
                    <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 text-center">
                        <AlertCircle className="w-12 h-12 text-orbit-gold mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-orbit-navy">Restricted Access</h3>
                        <p className="text-gray-500 mt-2">Financial data requires 2FA verification. Please contact super admin.</p>
                    </div>
                )}
            </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
