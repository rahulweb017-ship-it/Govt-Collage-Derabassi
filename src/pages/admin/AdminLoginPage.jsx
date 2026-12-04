import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ShieldCheck,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  ArrowLeft
} from 'lucide-react';
import { apiRequest, getAuthToken, setAuthSession } from '../../utils/adminApi';

const AdminLoginPage = () => {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = getAuthToken();
    if (token) {
      apiRequest('/api/auth/me')
        .then(() => navigate('/admin', { replace: true }))
        .catch(() => {});
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!identifier.trim() || !password) {
      setError('Please enter both your administrator email/username and password.');
      return;
    }

    try {
      setLoading(true);
      const data = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          email: identifier.trim(),
          password
        })
      });
      setAuthSession(data.token, data.user);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0C1D3F] flex flex-col justify-between relative overflow-hidden font-sans select-none">
      {/* Subtle Background Accents */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#CAD182]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#CAD182]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Return Bar */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-8 pt-6 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#CAD182] hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-4 py-2 rounded-xl border border-white/10"
        >
          <ArrowLeft size={15} />
          <span>Back to Public Website</span>
        </Link>
        <div className="text-right hidden sm:block">
          <span className="text-[11px] font-bold uppercase tracking-widest text-slate-300">
            AISHE: C-22140 • NAAC B++ Accredited
          </span>
        </div>
      </div>

      {/* Main Login Card */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
          {/* Card Header */}
          <div className="bg-gradient-to-br from-[#0C1D3F] via-[#132956] to-[#1D3557] px-8 py-7 text-center border-b-4 border-[#CAD182]">
            <div className="w-16 h-16 rounded-2xl bg-white/10 border border-[#CAD182]/40 flex items-center justify-center mx-auto mb-3 shadow-inner">
              <img
                src="/images/logo-gcdb.png"
                alt="GCDB Emblem"
                className="w-12 h-12 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#CAD182]/20 border border-[#CAD182]/40 text-[#CAD182] text-[10px] font-black uppercase tracking-widest mb-2">
              <ShieldCheck size={12} />
              <span>Authorized Staff Portal</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              GCDB Admin Panel
            </h1>
            <p className="text-xs text-slate-300 mt-1">
              Government College, Dera Bassi • Content Management System
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="p-7 sm:p-8 space-y-5">
            {error && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-700 font-medium">
                <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Administrator Email or Username
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Enter your email or username"
                  autoComplete="username"
                  className="w-full pl-10 pr-4 py-3 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:bg-white focus:border-[#0C1D3F] focus:ring-2 focus:ring-[#CAD182]/50 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  autoComplete="current-password"
                  className="w-full pl-10 pr-11 py-3 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:bg-white focus:border-[#0C1D3F] focus:ring-2 focus:ring-[#CAD182]/50 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"
                  aria-label="Toggle Password Visibility"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#0C1D3F] hover:bg-[#162B5B] disabled:opacity-60 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 text-sm cursor-pointer"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-[#CAD182] border-t-transparent rounded-full animate-spin" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight size={16} className="text-[#CAD182]" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Footer Note */}
      <div className="relative z-10 text-center pb-6 px-4 text-xs text-slate-400">
        © 2026 Government College, Dera Bassi • Secure Institutional CMS
      </div>
    </div>
  );
};

export default AdminLoginPage;
