import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, PieChart, Pie, LineChart, Line, Legend
} from 'recharts';
import {
  FaUsers, FaBuilding, FaCalendarCheck, FaEnvelopeOpenText,
  FaMoneyBillWave, FaProjectDiagram, FaTasks, FaLightbulb, FaBriefcase,
  FaUserCircle, FaClock, FaCheckCircle, FaSpinner, FaCalendarAlt,
  FaArrowUp, FaChevronRight, FaPlus
} from 'react-icons/fa';

// Mock data for Admin charts
const workforceData = [
  { month: 'Jan', employees: 85, payroll: 420 },
  { month: 'Feb', employees: 95, payroll: 470 },
  { month: 'Mar', employees: 110, payroll: 550 },
  { month: 'Apr', employees: 118, payroll: 590 },
  { month: 'May', employees: 124, payroll: 610 },
  { month: 'Jun', employees: 128, payroll: 630 },
];

const deptData = [
  { name: 'Engineering', count: 45, color: '#3b82f6' },
  { name: 'HR', count: 12, color: '#10b981' },
  { name: 'Marketing', count: 20, color: '#f59e0b' },
  { name: 'Design', count: 15, color: '#8b5cf6' },
  { name: 'Sales', count: 36, color: '#ef4444' },
];

const attendancePie = [
  { name: 'Present', value: 112, color: '#10b981' },
  { name: 'On Leave', value: 12, color: '#f59e0b' },
  { name: 'Absent', value: 4, color: '#ef4444' },
];

const Dashboard = () => {
  const { user } = useAuth();
  const [clockedIn, setClockedIn] = useState(false);
  const [clockTime, setClockTime] = useState('--:--:--');
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Review Thiran360 AI workflow pipelines', completed: false, priority: 'High' },
    { id: 2, text: 'Analyze Q3 corporate scaling dashboard', completed: true, priority: 'Medium' },
    { id: 3, text: 'Deploy custom LLM fine-tuning model to dev-server', completed: false, priority: 'High' },
    { id: 4, text: 'Prepare slides for strategic client onboarding', completed: false, priority: 'Low' },
  ]);

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleClockInOut = () => {
    if (!clockedIn) {
      const now = new Date();
      setClockTime(now.toLocaleTimeString());
      setClockedIn(true);
    } else {
      setClockedIn(false);
    }
  };

  const getGreeting = () => {
    const hrs = new Date().getHours();
    if (hrs < 12) return 'Good Morning';
    if (hrs < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 80 } }
  };

  const isAdmin = user?.role === 'admin';

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-8 pb-12"
    >
      {/* Header Widget */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-blue-900/80 dark:to-indigo-950/80 p-8 shadow-2xl text-white border border-white/10"
      >
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-96 h-96 bg-white/5 rounded-full filter blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="bg-white/20 dark:bg-white/10 backdrop-blur-md text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">
              {isAdmin ? 'System Administrator' : 'Staff Portal'}
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold mt-3 tracking-tight">
              {getGreeting()}, {user?.name || user?.username || 'Valued User'}!
            </h1>
            <p className="text-blue-100 dark:text-blue-200 mt-2 text-sm max-w-xl">
              {isAdmin
                ? "Here is the real-time operational dashboard for Thiran360 AI. Monitor growth, tasks velocity, and corporate services performance."
                : "Welcome back! Check your tasks, record your attendance, and review outstanding payroll status below."}
            </p>
          </div>

          <div className="flex-shrink-0">
            {!isAdmin && (
              <button
                onClick={handleClockInOut}
                className={`flex items-center space-x-3 px-6 py-3.5 rounded-2xl font-bold transition shadow-lg backdrop-blur-md border ${
                  clockedIn
                    ? 'bg-emerald-600/90 text-white border-emerald-400/35 hover:bg-emerald-700'
                    : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
                }`}
              >
                <FaClock className="animate-spin-slow" />
                <span>{clockedIn ? `Clocked In (${clockTime})` : 'Clock In Now'}</span>
              </button>
            )}
            {isAdmin && (
              <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                <FaCalendarAlt className="text-xl text-blue-300" />
                <div className="text-right">
                  <p className="text-xs text-blue-200 font-semibold uppercase">Today's Date</p>
                  <p className="font-bold text-sm">{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* KPI Cards section */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {isAdmin ? (
          <>
            <div className="bg-white/50 dark:bg-gray-800/40 backdrop-blur-md border border-gray-150 dark:border-gray-800 rounded-2xl p-6 shadow-xl flex items-center space-x-4">
              <div className="p-4 rounded-xl bg-blue-500/10 text-blue-500">
                <FaUsers className="text-2xl" />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Total Employees</p>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mt-1">128</h3>
                <span className="text-emerald-500 text-xs font-bold flex items-center mt-1">
                  <FaArrowUp className="mr-1" /> +12% MoM
                </span>
              </div>
            </div>

            <div className="bg-white/50 dark:bg-gray-800/40 backdrop-blur-md border border-gray-150 dark:border-gray-800 rounded-2xl p-6 shadow-xl flex items-center space-x-4">
              <div className="p-4 rounded-xl bg-purple-500/10 text-purple-500">
                <FaBuilding className="text-2xl" />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Departments</p>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mt-1">8 Active</h3>
                <span className="text-gray-400 text-xs font-medium block mt-1">Full cross-departmental</span>
              </div>
            </div>

            <div className="bg-white/50 dark:bg-gray-800/40 backdrop-blur-md border border-gray-150 dark:border-gray-800 rounded-2xl p-6 shadow-xl flex items-center space-x-4">
              <div className="p-4 rounded-xl bg-emerald-500/10 text-emerald-500">
                <FaCalendarCheck className="text-2xl" />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Attendance Rate</p>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mt-1">94.8%</h3>
                <span className="text-emerald-500 text-xs font-bold flex items-center mt-1">
                  <FaArrowUp className="mr-1" /> +0.5% today
                </span>
              </div>
            </div>

            <div className="bg-white/50 dark:bg-gray-800/40 backdrop-blur-md border border-gray-150 dark:border-gray-800 rounded-2xl p-6 shadow-xl flex items-center space-x-4">
              <div className="p-4 rounded-xl bg-amber-500/10 text-amber-500">
                <FaEnvelopeOpenText className="text-2xl" />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Pending Leaves</p>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mt-1">3 Requests</h3>
                <span className="text-red-500 text-xs font-semibold block mt-1">Requires review</span>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="bg-white/50 dark:bg-gray-800/40 backdrop-blur-md border border-gray-150 dark:border-gray-800 rounded-2xl p-6 shadow-xl flex items-center space-x-4">
              <div className="p-4 rounded-xl bg-blue-500/10 text-blue-500">
                <FaTasks className="text-2xl" />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">My Completed Tasks</p>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mt-1">14 / 18</h3>
                <span className="text-emerald-500 text-xs font-bold block mt-1">78% Completion Rate</span>
              </div>
            </div>

            <div className="bg-white/50 dark:bg-gray-800/40 backdrop-blur-md border border-gray-150 dark:border-gray-800 rounded-2xl p-6 shadow-xl flex items-center space-x-4">
              <div className="p-4 rounded-xl bg-emerald-500/10 text-emerald-500">
                <FaCalendarCheck className="text-2xl" />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Days Present (Month)</p>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mt-1">21 / 22</h3>
                <span className="text-emerald-500 text-xs font-bold block mt-1">Excellent punctuality</span>
              </div>
            </div>

            <div className="bg-white/50 dark:bg-gray-800/40 backdrop-blur-md border border-gray-150 dark:border-gray-800 rounded-2xl p-6 shadow-xl flex items-center space-x-4">
              <div className="p-4 rounded-xl bg-indigo-500/10 text-indigo-500">
                <FaMoneyBillWave className="text-2xl" />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Next Payroll Date</p>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mt-1">June 28</h3>
                <span className="text-gray-400 text-xs font-medium block mt-1">Direct Deposit Processed</span>
              </div>
            </div>

            <div className="bg-white/50 dark:bg-gray-800/40 backdrop-blur-md border border-gray-150 dark:border-gray-800 rounded-2xl p-6 shadow-xl flex items-center space-x-4">
              <div className="p-4 rounded-xl bg-purple-500/10 text-purple-500">
                <FaProjectDiagram className="text-2xl" />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Active Projects</p>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mt-1">3 Projects</h3>
                <span className="text-indigo-500 text-xs font-semibold block mt-1">Thiran360 AI Engine v4</span>
              </div>
            </div>
          </>
        )}
      </motion.div>

      {/* Main Content Sections */}
      {isAdmin ? (
        /* Admin-specific charts & modules */
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 xl:grid-cols-2 gap-8"
        >
          {/* Workforce Growth */}
          <div className="bg-white/50 dark:bg-gray-800/40 backdrop-blur-md border border-gray-150 dark:border-gray-800 p-6 rounded-2xl shadow-xl">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Workforce Growth Trend</h3>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={workforceData}>
                  <defs>
                    <linearGradient id="adminColorEmp" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-gray-100 dark:stroke-gray-700" />
                  <XAxis dataKey="month" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.8)', borderColor: '#374151', borderRadius: '12px', color: '#fff' }} />
                  <Area type="monotone" dataKey="employees" name="Staff Count" stroke="#3b82f6" fillOpacity={1} fill="url(#adminColorEmp)" strokeWidth={2.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Department Strengths */}
          <div className="bg-white/50 dark:bg-gray-800/40 backdrop-blur-md border border-gray-150 dark:border-gray-800 p-6 rounded-2xl shadow-xl">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Department Distribution</h3>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={deptData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-gray-100 dark:stroke-gray-700" />
                  <XAxis dataKey="name" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.8)', borderColor: '#374151', borderRadius: '12px', color: '#fff' }} />
                  <Bar dataKey="count" name="Staff Strength" radius={[8, 8, 0, 0]}>
                    {deptData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Attendance Pie Chart */}
          <div className="bg-white/50 dark:bg-gray-800/40 backdrop-blur-md border border-gray-150 dark:border-gray-800 p-6 rounded-2xl shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Today's Attendance Rates</h3>
              <div className="flex flex-col sm:flex-row items-center justify-around h-64">
                <div className="w-48 h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={attendancePie}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {attendancePie.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.8)', borderColor: '#374151', borderRadius: '12px', color: '#fff' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-3 mt-4 sm:mt-0">
                  {attendancePie.map((item) => (
                    <div key={item.name} className="flex items-center space-x-3 text-sm font-semibold">
                      <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-gray-650 dark:text-gray-300">{item.name}: {item.value} Staff</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* CEO / Enterprise Overview */}
          <div className="bg-gradient-to-br from-indigo-700 to-purple-800 text-white rounded-2xl shadow-xl p-6 border border-white/10 flex flex-col justify-between">
            <div>
              <span className="bg-white/20 text-xs px-3 py-1 rounded-full font-bold uppercase">Corporate Vision</span>
              <p className="mt-6 text-xl italic font-light leading-relaxed">
                "We Build Digital Experiences that bridge intelligence and human potential. Empowering teams is key to scalable automation."
              </p>
            </div>
            <div className="mt-8 flex items-center space-x-4 border-t border-white/20 pt-4">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center font-bold text-xl">
                DT
              </div>
              <div>
                <h4 className="font-bold text-base">Dr. Thavanesan</h4>
                <p className="text-xs text-indigo-200">Founder & CEO, Thiran360 AI</p>
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        /* Employee specific content (Tasks list, Clock log, projects etc.) */
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* My Tasks lists */}
          <div className="lg:col-span-2 bg-white/50 dark:bg-gray-800/40 backdrop-blur-md border border-gray-150 dark:border-gray-800 p-6 rounded-2xl shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-800 dark:text-white">Active Tasks Assignment</h3>
                <span className="text-xs font-bold text-blue-500 hover:underline cursor-pointer flex items-center">
                  Add Task <FaPlus className="ml-1" />
                </span>
              </div>
              <div className="space-y-4">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => toggleTask(task.id)}
                    className={`flex items-center justify-between p-4 rounded-xl border transition duration-200 cursor-pointer ${
                      task.completed
                        ? 'bg-gray-50/50 dark:bg-gray-850/30 border-gray-200 dark:border-gray-800 opacity-60'
                        : 'bg-white dark:bg-gray-850/80 border-gray-150 dark:border-gray-700 hover:scale-[1.01] hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        task.completed
                          ? 'border-emerald-500 bg-emerald-500 text-white'
                          : 'border-gray-400 dark:border-gray-600'
                      }`}>
                        {task.completed && <FaCheckCircle size={12} />}
                      </div>
                      <span className={`text-sm font-medium ${
                        task.completed
                          ? 'line-through text-gray-400 dark:text-gray-500'
                          : 'text-gray-750 dark:text-gray-250'
                      }`}>
                        {task.text}
                      </span>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-bold uppercase ${
                      task.priority === 'High'
                        ? 'bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400'
                        : task.priority === 'Medium'
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400'
                          : 'bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400'
                    }`}>
                      {task.priority}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-700 text-center">
              <span className="text-xs text-gray-450">Last updated: Just now</span>
            </div>
          </div>

          {/* Quick Info & Support section */}
          <div className="space-y-6">
            {/* Thiran360 AI Strategic Solutions */}
            <div className="bg-white/50 dark:bg-gray-800/40 backdrop-blur-md border border-gray-150 dark:border-gray-800 p-6 rounded-2xl shadow-xl flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-gray-800 dark:text-white mb-4 flex items-center">
                  <FaLightbulb className="text-blue-500 mr-2" /> strategic Services
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <span className="mt-1 w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                    <div>
                      <h4 className="text-xs font-semibold text-gray-800 dark:text-gray-200">AI Transformation Consulting</h4>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400">Migrating traditional logic pipelines to LLMs.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <span className="mt-1 w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                    <div>
                      <h4 className="text-xs font-semibold text-gray-800 dark:text-gray-200">Custom LLM Fine-Tuning</h4>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400">Training domain specialized LLM weights securely.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-150 dark:border-gray-800 text-xs text-gray-400 flex justify-between items-center">
                <span>Core Engineering Unit</span>
                <span className="text-blue-500 flex items-center hover:underline cursor-pointer">
                  Details <FaChevronRight className="ml-1 text-[10px]" />
                </span>
              </div>
            </div>

            {/* Shift hours details */}
            <div className="bg-gradient-to-br from-indigo-800 to-indigo-950 text-white p-6 rounded-2xl shadow-xl border border-white/10">
              <h3 className="text-base font-bold flex items-center mb-3">
                <FaUserCircle className="mr-2 text-indigo-300" /> Shift Details
              </h3>
              <p className="text-xs text-indigo-200 leading-relaxed mb-4">
                Your primary rostered shift is **General Hours (09:00 - 18:00)**. Ensure you record your clock-ins for payroll calculation.
              </p>
              <div className="bg-white/10 p-3 rounded-xl flex items-center justify-between border border-white/15 text-xs">
                <span>Rostered Hours:</span>
                <span className="font-bold">40 hrs / week</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Dashboard;
