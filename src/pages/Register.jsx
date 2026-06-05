import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FaUser, FaEnvelope, FaLock, FaPhone, FaEye, FaEyeSlash, FaBuilding } from 'react-icons/fa';
import { validateEmail, validatePassword } from '../utils/validators';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    employeeId: '',
    department: '',
    email: '',
    phone: '',
    username: '',
    password: '',
    confirmPassword: ''
  });
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!validateEmail(formData.email)) newErrors.email = 'Invalid email format';
    
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.employeeId.trim()) newErrors.employeeId = 'Employee ID is required';
    if (!formData.department.trim()) newErrors.department = 'Department is required';
    if (!formData.username.trim()) newErrors.username = 'Username is required';
    else if (formData.username.length < 3) newErrors.username = 'Username must be at least 3 characters';

    if (!formData.password) newErrors.password = 'Password is required';
    else if (!validatePassword(formData.password)) newErrors.password = 'Password must be at least 6 characters';

    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!agreeTerms) newErrors.agreeTerms = 'You must agree to the Terms and Conditions';
    
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      // Simulate success and log the user in
      const result = await login(formData.username, formData.password);
      if (result.success) {
        navigate('/dashboard', { replace: true });
      }
    } catch (err) {
      setErrors({ submit: 'Registration failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-slate-950 px-4 py-12 overflow-hidden select-none">
      {/* Dynamic Animated Gradient Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-[30%] -right-[10%] w-[60%] h-[60%] bg-emerald-600/20 dark:bg-emerald-600/15 rounded-full filter blur-[120px] animate-pulse" />
        <div className="absolute -bottom-[30%] -left-[10%] w-[60%] h-[60%] bg-blue-600/20 dark:bg-blue-600/15 rounded-full filter blur-[120px] animate-pulse delay-2000" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-lg"
      >
        {/* Brand Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-400 bg-clip-text text-transparent drop-shadow-sm">
            Thiran360 AI
          </h1>
          <p className="text-sm font-semibold text-slate-400 mt-2 uppercase tracking-widest">
            "We Build Digital Experiences"
          </p>
        </div>

        {/* Glassmorphic Form Card */}
        <div className="bg-white/5 dark:bg-slate-900/40 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/10 dark:border-slate-800">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white">Create Your Account</h2>
            <p className="text-slate-400 text-xs mt-1">Get started with Thiran360 AI Workforce Hub today.</p>
          </div>

          {errors.submit && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-3 mb-5 bg-red-950/40 border border-red-500/30 rounded-2xl"
            >
              <p className="text-red-400 text-xs font-semibold">{errors.submit}</p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <FaUser className="absolute left-4 top-3.5 text-slate-500" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full pl-11 pr-4 py-3 bg-white/5 dark:bg-slate-950/50 text-white placeholder-slate-500 rounded-2xl border border-white/10 dark:border-slate-850 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent transition text-sm"
                  />
                </div>
                {errors.name && <p className="text-red-400 text-[11px] mt-1 font-semibold">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Email
                </label>
                <div className="relative">
                  <FaEnvelope className="absolute left-4 top-3.5 text-slate-500" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full pl-11 pr-4 py-3 bg-white/5 dark:bg-slate-950/50 text-white placeholder-slate-500 rounded-2xl border border-white/10 dark:border-slate-850 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent transition text-sm"
                  />
                </div>
                {errors.email && <p className="text-red-400 text-[11px] mt-1 font-semibold">{errors.email}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {/* Phone */}
               <div>
                 <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                   Phone
                 </label>
                 <div className="relative">
                   <FaPhone className="absolute left-4 top-3.5 text-slate-500" />
                   <input
                     type="tel"
                     name="phone"
                     value={formData.phone}
                     onChange={handleChange}
                     placeholder="+1 (555) 000-0000"
                     className="w-full pl-11 pr-4 py-3 bg-white/5 dark:bg-slate-950/50 text-white placeholder-slate-500 rounded-2xl border border-white/10 dark:border-slate-850 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent transition text-sm"
                   />
                 </div>
                 {errors.phone && <p className="text-red-400 text-[11px] mt-1 font-semibold">{errors.phone}</p>}
               </div>
               {/* Employee ID */}
               <div>
                 <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                   Employee ID
                 </label>
                 <div className="relative">
                   <FaUser className="absolute left-4 top-3.5 text-slate-500" />
                   <input
                     type="text"
                     name="employeeId"
                     value={formData.employeeId}
                     onChange={handleChange}
                     placeholder="EMP12345"
                     className="w-full pl-11 pr-4 py-3 bg-white/5 dark:bg-slate-950/50 text-white placeholder-slate-500 rounded-2xl border border-white/10 dark:border-slate-850 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent transition text-sm"
                   />
                 </div>
                 {errors.employeeId && <p className="text-red-400 text-[11px] mt-1 font-semibold">{errors.employeeId}</p>}
               </div>
               {/* Department */}
               <div>
                 <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                   Department
                 </label>
                 <div className="relative">
                   <FaBuilding className="absolute left-4 top-3.5 text-slate-500" />
                   <input
                     type="text"
                     name="department"
                     value={formData.department}
                     onChange={handleChange}
                     placeholder="Engineering"
                     className="w-full pl-11 pr-4 py-3 bg-white/5 dark:bg-slate-950/50 text-white placeholder-slate-500 rounded-2xl border border-white/10 dark:border-slate-850 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent transition text-sm"
                   />
                 </div>
                 {errors.department && <p className="text-red-400 text-[11px] mt-1 font-semibold">{errors.department}</p>}
               </div>

              {/* Username */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Username
                </label>
                <div className="relative">
                  <FaUser className="absolute left-4 top-3.5 text-slate-500" />
                  <input
                    type="text"
                     name="username"
                     value={formData.username}
                     onChange={handleChange}
                     placeholder="johndoe"
                     className="w-full pl-11 pr-4 py-3 bg-white/5 dark:bg-slate-950/50 text-white placeholder-slate-500 rounded-2xl border border-white/10 dark:border-slate-850 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent transition text-sm"
                   />
                </div>
                {errors.username && <p className="text-red-400 text-[11px] mt-1 font-semibold">{errors.username}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Password */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Password
                </label>
                <div className="relative">
                  <FaLock className="absolute left-4 top-3.5 text-slate-500" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                     name="password"
                     value={formData.password}
                     onChange={handleChange}
                     placeholder="••••••••"
                     className="w-full pl-11 pr-12 py-3 bg-white/5 dark:bg-slate-950/50 text-white placeholder-slate-500 rounded-2xl border border-white/10 dark:border-slate-850 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent transition text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-3.5 text-slate-500 hover:text-white transition"
                  >
                    {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                  </button>
                </div>
                {errors.password && <p className="text-red-400 text-[11px] mt-1 font-semibold">{errors.password}</p>}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <FaLock className="absolute left-4 top-3.5 text-slate-500" />
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-12 py-3 bg-white/5 dark:bg-slate-950/50 text-white placeholder-slate-500 rounded-2xl border border-white/10 dark:border-slate-850 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent transition text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-4 top-3.5 text-slate-500 hover:text-white transition"
                  >
                    {showConfirm ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                  </button>
                </div>
                {errors.confirmPassword && <p className="text-red-400 text-[11px] mt-1 font-semibold">{errors.confirmPassword}</p>}
              </div>
            </div>

            {/* Terms and Conditions Checkbox */}
            <div className="pt-2 flex flex-col">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => {
                    setAgreeTerms(e.target.checked);
                    if (errors.agreeTerms) setErrors(prev => ({ ...prev, agreeTerms: '' }));
                  }}
                  className="w-4.5 h-4.5 rounded bg-white/5 border border-white/10 text-emerald-600 focus:ring-emerald-500/50 focus:ring-offset-0 focus:outline-none"
                />
                <span className="text-xs text-slate-300 font-medium">
                  I agree to the <span className="text-emerald-400 hover:underline">Terms & Conditions</span> and <span className="text-emerald-400 hover:underline">Privacy Policy</span>.
                </span>
              </label>
              {errors.agreeTerms && <p className="text-red-400 text-[11px] mt-1.5 font-semibold">{errors.agreeTerms}</p>}
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={loading}
              className="w-full mt-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold py-3.5 rounded-2xl transition shadow-lg shadow-emerald-500/10 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </motion.button>

            {/* Link back to Login */}
            <div className="text-center pt-2">
              <p className="text-slate-400 text-xs">
                Already have an account?{' '}
                <Link to="/login" className="text-emerald-400 hover:text-emerald-300 font-semibold transition">
                  Sign in
                </Link>
              </p>
            </div>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-[10px] text-slate-600 mt-8">
          © 2026 Thiran360 AI. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
