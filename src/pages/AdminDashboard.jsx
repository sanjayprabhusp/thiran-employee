import React from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import {
  FaUsers, FaBuilding, FaCalendarCheck, FaEnvelopeOpenText,
  FaMoneyBillWave, FaProjectDiagram, FaTasks, FaLightbulb, FaBriefcase, FaGraduationCap
} from 'react-icons/fa';
import DashboardCards from '../components/DashboardCards';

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

const AdminDashboard = () => {
  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Admin Dashboard</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Welcome back, Administrator. Here's what is happening with Thiran360 AI today.
        </p>
      </div>

      {/* KPI Cards (DashboardCards component) */}
      <DashboardCards />

      {/* Analytics Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        
        {/* Workforce Growth & Payroll Trend (Area Chart) */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Workforce Growth & Payroll Trend</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={workforceData}>
                <defs>
                  <linearGradient id="colorEmp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-100 dark:stroke-gray-700" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="employees" name="Total Staff" stroke="#3b82f6" fillOpacity={1} fill="url(#colorEmp)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Strength (Bar Chart) */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Department Distribution</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-100 dark:stroke-gray-700" />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip />
                <Bar dataKey="count" name="Staff Members" radius={[10, 10, 0, 0]}>
                  {deptData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attendance Breakdown (Pie Chart) */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Today's Attendance Rates</h3>
          <div className="flex flex-col md:flex-row items-center justify-around h-80">
            <div className="w-full md:w-1/2 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={attendancePie}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {attendancePie.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3">
              {attendancePie.map((item) => (
                <div key={item.name} className="flex items-center space-x-3 text-sm font-medium">
                  <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-650 dark:text-gray-300">{item.name}: {item.value} Staff</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Project Velocity (Line Chart) */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Task Resolution Speed</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={workforceData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-100 dark:stroke-gray-700" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="payroll" name="Resolved Tasks" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Corporate Overview & Company Section (Thiran360 AI details) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* CEO Profile Card */}
        <div className="lg:col-span-1 bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl shadow-xl p-6 flex flex-col justify-between">
          <div>
            <span className="bg-white/20 text-xs px-3 py-1 rounded-full font-semibold">CEO Message</span>
            <p className="mt-6 text-lg italic font-light leading-relaxed">
              "We Build Digital Experiences that bridge intelligence and human potential. Empowering teams is key to scalable automation."
            </p>
          </div>
          <div className="mt-8 flex items-center space-x-4 border-t border-white/20 pt-4">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center font-bold text-xl">
              DT
            </div>
            <div>
              <h4 className="font-bold text-base">Dr. Thavanesan</h4>
              <p className="text-xs text-blue-200">Founder & CEO, Thiran360 AI</p>
            </div>
          </div>
        </div>

        {/* Company Products */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center">
              <FaLightbulb className="text-blue-500 mr-2" /> Our Products
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <span className="mt-1 w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Workforce Hub</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Complete AI-powered corporate automation & HR portal.</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <span className="mt-1 w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200">AI Support Agent</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Autonomous customer desk handling ticket creation & responses.</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <span className="mt-1 w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Predictive CRM</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Forecasting lead conversions using multi-model neural networks.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 text-xs text-gray-400">
            Product Line v2.4 (Active Release)
          </div>
        </div>

        {/* Company Services */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center">
              <FaBriefcase className="text-indigo-500 mr-2" /> Strategic Services
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <span className="mt-1 w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200">AI Transformation Consulting</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Helping Fortune-500s migrate traditional logic pipelines to LLMs.</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <span className="mt-1 w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Custom LLM Finetuning</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Training specialized weights on private corporate data deposits safely.</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <span className="mt-1 w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Enterprise Automation</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Building custom logic bridges, web scraping routines, and OCR models.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 text-xs text-gray-400">
            Consulting Engagements: 14 Active Projects
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
