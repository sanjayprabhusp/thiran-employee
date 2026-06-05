import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FaUser, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';

const Login = () => {
  const [username, setUsername] = useState('admin360');
  const [password, setPassword] = useState('admin360@ai');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login, user } = useAuth();

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!username.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);
    try {
      const result = await login(username.trim(), password);
      if (result.success) {
        navigate('/dashboard', { replace: true });
      } else {
        setError('Invalid credentials.');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-slate-950 px-4 py-12 overflow-hidden select-none">
      {/* Dynamic Animated Gradient Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-[30%] -left-[10%] w-[60%] h-[60%] bg-blue-600/20 dark:bg-blue-600/15 rounded-full filter blur-[120px] animate-pulse" />
        <div className="absolute -bottom-[30%] -right-[10%] w-[60%] h-[60%] bg-indigo-600/20 dark:bg-indigo-600/15 rounded-full filter blur-[120px] animate-pulse delay-2000" />
        <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] bg-purple-600/10 dark:bg-purple-600/5 rounded-full filter blur-[100px] animate-pulse delay-1000" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Brand Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block"
          >
            <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent drop-shadow-sm">
              Thiran360 AI
            </h1>
            <p className="text-sm font-semibold text-slate-400 mt-2 uppercase tracking-widest">
              "We Build Digital Experiences"
            </p>
          </motion.div>
        </div>

        {/* Glassmorphic Form Card */}
        <div className="bg-white/5 dark:bg-slate-900/40 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/10 dark:border-slate-800">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white">Welcome back</h2>
            <p className="text-slate-400 text-xs mt-1">Access the enterprise corporate automation hub.</p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-3 mb-5 bg-red-950/40 border border-red-500/30 rounded-2xl"
            >
              <p className="text-red-400 text-xs font-semibold">{error}</p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username */}
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                Username
              </label>
              <div className="relative">
                <FaUser className="absolute left-4 top-3.5 text-slate-500" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  className="w-full pl-11 pr-4 py-3 bg-white/5 dark:bg-slate-950/50 text-white placeholder-slate-500 rounded-2xl border border-white/10 dark:border-slate-850 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition text-sm"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Password
                </label>
              </div>
              <div className="relative">
                <FaLock className="absolute left-4 top-3.5 text-slate-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-12 py-3 bg-white/5 dark:bg-slate-950/50 text-white placeholder-slate-500 rounded-2xl border border-white/10 dark:border-slate-850 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3 text-slate-500 hover:text-white transition"
                >
                  {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                </button>
              </div>
            </div>

            {/* Sign In Button */}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={loading}
              className="w-full mt-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold py-3.5 rounded-2xl transition shadow-lg shadow-blue-500/10 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              {loading ? 'Authenticating...' : 'Sign In'}
            </motion.button>

            {/* Mock Credentials Badge */}
            <div className="p-3.5 bg-blue-950/20 border border-blue-500/20 rounded-2xl">
              <p className="text-[11px] text-blue-300 font-bold mb-1">Demo Credentials:</p>
              <p className="text-[11px] text-blue-400/80">Admin: <span className="font-semibold text-blue-300">admin360</span> / <span className="font-semibold text-blue-300">admin360@ai</span></p>
              <p className="text-[11px] text-blue-400/80">Staff: Any other credentials will simulate a staff portal.</p>
            </div>

            {/* Register Route link */}
            <div className="text-center pt-2">
              <p className="text-slate-400 text-xs">
                Don't have an account?{' '}
                <Link to="/register" className="text-blue-400 hover:text-blue-300 font-semibold transition">
                  Create one now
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

export default Login;
