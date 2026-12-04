import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  Image as ImageIcon,
  FileText,
  Megaphone,
  ShieldCheck,
  LogOut,
  ExternalLink,
  Plus,
  Upload,
  Clock,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
  RefreshCw,
  ArrowRight,
  Lock,
  Radio,
  Star,
  BellRing
} from 'lucide-react';
import {
  apiRequest,
  getAuthToken,
  getAuthUser,
  clearAuthSession
} from '../../utils/adminApi';
import { useCms } from '../../context/CmsContext';
import SliderManager from './modules/SliderManager';
import GalleryManager from './modules/GalleryManager';
import ProspectusManager from './modules/ProspectusManager';
import NoticeManager from './modules/NoticeManager';
import StudentNoticeManager from './modules/StudentNoticeManager';

const navModules = [
  { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
  { id: 'student-notices', label: 'Student Notices', icon: BellRing, badgeKey: 'studentNotices', isRedHighlight: true },
  { id: 'slider', label: 'Homepage Slider', icon: Layers, badgeKey: 'slides' },
  { id: 'gallery', label: 'Gallery Management', icon: ImageIcon, badgeKey: 'gallery' },
  { id: 'prospectus', label: 'Prospectus Archive', icon: FileText, badgeKey: 'prospectuses' },
  { id: 'notices', label: 'Notices & Ticker', icon: Megaphone, badgeKey: 'notices' },
  { id: 'security', label: 'Security & Password', icon: Lock }
];

const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const { refreshCms } = useCms();

  const [activeTab, setActiveTab] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('tab') || 'overview';
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [adminUser, setAdminUser] = useState(() => getAuthUser());
  const [loading, setLoading] = useState(true);
  const [autoOpenModal, setAutoOpenModal] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('action') === 'add';
  });

  const [dbState, setDbState] = useState({
    slides: [],
    gallery: [],
    prospectuses: [],
    notices: [],
    studentNotices: [],
    activityLog: []
  });

  const [toast, setToast] = useState(null);

  // Security password change state
  const [pwdForm, setPwdForm] = useState({
    name: adminUser?.name || 'Principal Office / Site Administrator',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [savingPwd, setSavingPwd] = useState(false);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 4200);
  }, []);

  const loadDashboardData = useCallback(async () => {
    const token = getAuthToken();
    if (!token) {
      navigate('/admin/login', { replace: true });
      return;
    }

    try {
      const data = await apiRequest('/api/admin/dashboard');
      setDbState({
        slides: data.slides || [],
        gallery: data.gallery || [],
        prospectuses: data.prospectuses || [],
        notices: data.notices || [],
        studentNotices: data.studentNotices || [],
        activityLog: data.activityLog || []
      });
      await refreshCms();
    } catch (err) {
      if (err.message?.includes('Unauthorized')) {
        navigate('/admin/login', { replace: true });
      } else {
        showToast(err.message || 'Failed to load dashboard data', 'error');
      }
    } finally {
      setLoading(false);
    }
  }, [navigate, refreshCms, showToast]);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  const handleLogout = () => {
    clearAuthSession();
    navigate('/admin/login', { replace: true });
  };

  const handleQuickAction = (targetTab) => {
    setActiveTab(targetTab);
    setAutoOpenModal(true);
    setSidebarOpen(false);
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (!pwdForm.currentPassword || !pwdForm.newPassword) {
      showToast('Please enter your current and new password.', 'error');
      return;
    }
    if (pwdForm.newPassword !== pwdForm.confirmPassword) {
      showToast('New password and confirmation do not match.', 'error');
      return;
    }

    try {
      setSavingPwd(true);
      await apiRequest('/api/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({
          currentPassword: pwdForm.currentPassword,
          newPassword: pwdForm.newPassword,
          name: pwdForm.name
        })
      });
      setPwdForm((prev) => ({
        ...prev,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      }));
      showToast('Administrator password & profile updated successfully!', 'success');
      await loadDashboardData();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSavingPwd(false);
    }
  };

  const activeSlidesCount = dbState.slides.filter((s) => s.isActive !== false).length;
  const photoGalleryCount = dbState.gallery.filter((g) => (g.galleryType || 'photo') === 'photo').length;
  const newsGalleryCount = dbState.gallery.filter((g) => g.galleryType === 'news').length;
  const featuredProsp = dbState.prospectuses.find((p) => p.isLatest) || dbState.prospectuses[0];
  const todayStr = new Date().toISOString().slice(0, 10);
  const publishedNoticesCount = dbState.notices.filter(
    (n) => n.status === 'published' && (!n.expiryDate || n.expiryDate >= todayStr)
  ).length;
  const tickerNoticesCount = dbState.notices.filter(
    (n) => n.status === 'published' && n.showInTicker && (!n.expiryDate || n.expiryDate >= todayStr)
  ).length;

  const publishedStudentNoticesCount = (dbState.studentNotices || []).filter(
    (n) => n.status === 'published' && (!n.expiryDate || n.expiryDate >= todayStr)
  ).length;

  const badgeCounts = {
    slides: `${activeSlidesCount}/${dbState.slides.length}`,
    gallery: dbState.gallery.length,
    prospectuses: dbState.prospectuses.length,
    notices: publishedNoticesCount,
    studentNotices: publishedStudentNoticesCount
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F4F6F9] flex flex-col items-center justify-center p-6">
        <div className="w-10 h-10 border-4 border-[#0C1D3F] border-t-[#CAD182] rounded-full animate-spin mb-4" />
        <p className="text-sm font-bold text-[#0C1D3F]">Loading GCD Admin Panel...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F6F9] flex font-sans text-slate-800">
      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-md animate-bounce">
          <div
            className={`px-5 py-3.5 rounded-2xl shadow-2xl border flex items-center gap-3 text-xs sm:text-sm font-bold ${
              toast.type === 'error'
                ? 'bg-red-600 text-white border-red-700'
                : 'bg-[#0C1D3F] text-white border-[#CAD182]'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertCircle size={18} className="text-white shrink-0" />
            ) : (
              <CheckCircle2 size={18} className="text-[#CAD182] shrink-0" />
            )}
            <span>{toast.message}</span>
            <button
              onClick={() => setToast(null)}
              className="ml-2 p-1 rounded hover:bg-white/10 cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      {/* MOBILE SIDEBAR BACKDROP */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* LEFT SIDEBAR */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-[#0C1D3F] text-white flex flex-col justify-between border-r border-slate-800 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Brand Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white/10 border border-[#CAD182]/40 flex items-center justify-center shrink-0">
                <img
                  src="/images/logo-gcdb.png"
                  alt="GCD"
                  className="w-8 h-8 object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <div>
                <div className="text-[10px] font-black uppercase tracking-widest text-[#CAD182]">
                  CMS Admin Portal
                </div>
                <div className="text-sm font-black text-white leading-tight">
                  GC Dera Bassi
                </div>
              </div>
            </div>

            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg bg-white/10 text-white"
            >
              <X size={16} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            <div className="px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-slate-400">
              Website Management
            </div>
            {navModules.map((mod) => {
              const Icon = mod.icon;
              const isActive = activeTab === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(mod.id);
                    setAutoOpenModal(false);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#CAD182] text-[#0C1D3F] shadow-md'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={17} className={isActive ? 'text-[#0C1D3F]' : 'text-[#CAD182]'} />
                    <span>{mod.label}</span>
                  </div>
                  {mod.badgeKey && (
                    <span
                      className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                        mod.isRedHighlight
                          ? 'bg-red-600 text-white'
                          : isActive
                            ? 'bg-[#0C1D3F] text-[#CAD182]'
                            : 'bg-white/10 text-slate-200'
                      }`}
                    >
                      {badgeCounts[mod.badgeKey]}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Admin Info & Logout */}
        <div className="p-4 border-t border-white/10 space-y-3 bg-[#08152E]">
          <div className="px-3 py-2 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <ShieldCheck size={14} className="text-[#CAD182] shrink-0" />
              <span className="truncate">{adminUser?.name || 'Administrator'}</span>
            </div>
            <div className="text-[11px] text-slate-400 truncate mt-0.5">
              {adminUser?.email || 'admin@gcderabassi.ac.in'}
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-red-300 bg-red-500/10 hover:bg-red-500/20 border border-red-400/20 transition-colors cursor-pointer"
          >
            <LogOut size={14} />
            <span>Sign Out of Admin Panel</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4 shadow-2xs">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 text-[#0C1D3F]"
            >
              <Menu size={18} />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-black text-[#0C1D3F]">
                {navModules.find((m) => m.id === activeTab)?.label || 'Admin Dashboard'}
              </h1>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                Government College, Dera Bassi • Live Content Management System
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={loadDashboardData}
              title="Refresh Data"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <RefreshCw size={13} />
              <span className="hidden sm:inline">Sync</span>
            </button>

            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b5bd65] transition-colors shadow-2xs"
            >
              <span>View Live Website</span>
              <ExternalLink size={13} />
            </Link>
          </div>
        </header>

        {/* Page Body */}
        <main className="p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-8 flex-1">
          {/* ===============================================================
              TAB 0: DASHBOARD OVERVIEW
          =============================================================== */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Welcome Banner */}
              <div className="bg-gradient-to-r from-[#0C1D3F] via-[#132956] to-[#1D3557] rounded-3xl p-6 sm:p-8 text-white border-b-4 border-[#CAD182] shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#CAD182]/20 border border-[#CAD182]/40 text-[#CAD182] text-[10px] font-black uppercase tracking-widest">
                    <ShieldCheck size={12} />
                    <span>Live Database Connected • Zero Code Edits Needed</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                    Welcome back, {adminUser?.name?.split('/')[0] || 'Administrator'}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                    Manage homepage hero banners, campus photo & press galleries, academic prospectuses, and official student notices from one unified workspace.
                  </p>
                </div>

                {/* Quick Action Buttons */}
                <div className="grid grid-cols-2 gap-2.5 shrink-0">
                  <button
                    onClick={() => handleQuickAction('slider')}
                    className="flex items-center gap-2 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] font-bold text-xs px-4 py-3 rounded-xl shadow cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Add Slide</span>
                  </button>
                  <button
                    onClick={() => handleQuickAction('gallery')}
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs px-4 py-3 rounded-xl cursor-pointer"
                  >
                    <Upload size={14} className="text-[#CAD182]" />
                    <span>Upload Photos</span>
                  </button>
                  <button
                    onClick={() => handleQuickAction('prospectus')}
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs px-4 py-3 rounded-xl cursor-pointer"
                  >
                    <FileText size={14} className="text-[#CAD182]" />
                    <span>New Prospectus</span>
                  </button>
                  <button
                    onClick={() => handleQuickAction('notices')}
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs px-4 py-3 rounded-xl cursor-pointer"
                  >
                    <Megaphone size={14} className="text-[#CAD182]" />
                    <span>Post Notice</span>
                  </button>
                  <button
                    onClick={() => handleQuickAction('student-notices')}
                    className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-4 py-3 rounded-xl shadow cursor-pointer col-span-2"
                  >
                    <BellRing size={14} />
                    <span>+ Post Student Notice (Red Badge Board)</span>
                  </button>
                </div>
              </div>

              {/* 4 SUMMARY KPI CARDS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {/* Card 1: Slider */}
                <div
                  onClick={() => setActiveTab('slider')}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-11 h-11 rounded-xl bg-[#0C1D3F] text-[#CAD182] flex items-center justify-center">
                      <Layers size={20} />
                    </div>
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      {activeSlidesCount} Active
                    </span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
                    {dbState.slides.length} Slides
                  </div>
                  <p className="text-xs text-slate-500 mt-1 flex items-center justify-between">
                    <span>Homepage Hero Carousel</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform text-[#5C6225]" />
                  </p>
                </div>

                {/* Card 2: Gallery */}
                <div
                  onClick={() => setActiveTab('gallery')}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-11 h-11 rounded-xl bg-[#0C1D3F] text-[#CAD182] flex items-center justify-center">
                      <ImageIcon size={20} />
                    </div>
                    <span className="text-[11px] font-bold text-[#5C6225] bg-[#F7F8F0] px-2.5 py-0.5 rounded-full border border-[#D6DC9F]">
                      {photoGalleryCount} Photos • {newsGalleryCount} Press
                    </span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
                    {dbState.gallery.length} Items
                  </div>
                  <p className="text-xs text-slate-500 mt-1 flex items-center justify-between">
                    <span>Photo & News Galleries</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform text-[#5C6225]" />
                  </p>
                </div>

                {/* Card 3: Prospectus */}
                <div
                  onClick={() => setActiveTab('prospectus')}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-11 h-11 rounded-xl bg-[#0C1D3F] text-[#CAD182] flex items-center justify-center">
                      <FileText size={20} />
                    </div>
                    <span className="text-[11px] font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                      Latest: {featuredProsp?.year || 'N/A'}
                    </span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
                    {dbState.prospectuses.length} PDFs
                  </div>
                  <p className="text-xs text-slate-500 mt-1 flex items-center justify-between">
                    <span>Prospectus & Archive</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform text-[#5C6225]" />
                  </p>
                </div>

                {/* Card 4: Notices */}
                <div
                  onClick={() => setActiveTab('notices')}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-11 h-11 rounded-xl bg-[#0C1D3F] text-[#CAD182] flex items-center justify-center">
                      <Megaphone size={20} />
                    </div>
                    <span className="text-[11px] font-bold text-blue-800 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                      {tickerNoticesCount} in Ticker
                    </span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
                    {publishedNoticesCount} Active
                  </div>
                  <p className="text-xs text-slate-500 mt-1 flex items-center justify-between">
                    <span>Notices & Announcements</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform text-[#5C6225]" />
                  </p>
                </div>
              </div>

              {/* TWO-COLUMN SECTION: MODULE SHORTCUTS & RECENT ACTIVITY */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left 7 Cols: Module Status Overview */}
                <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h3 className="text-base font-black text-[#0C1D3F]">
                      Live Website Modules
                    </h3>
                    <span className="text-xs text-slate-500">Click any module to manage</span>
                  </div>

                  <div className="space-y-3">
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-bold text-[#0C1D3F]">
                          1. Homepage Hero Slider
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Currently rotating {activeSlidesCount} active slides including Convocation & Sunny Campus Graduates.
                        </p>
                      </div>
                      <button
                        onClick={() => setActiveTab('slider')}
                        className="shrink-0 bg-[#0C1D3F] text-[#CAD182] text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer"
                      >
                        Manage Slides →
                      </button>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-bold text-[#0C1D3F]">
                          2. Photo & News Galleries
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {photoGalleryCount} campus photos across 11 rows & {newsGalleryCount} newspaper clippings.
                        </p>
                      </div>
                      <button
                        onClick={() => setActiveTab('gallery')}
                        className="shrink-0 bg-[#0C1D3F] text-[#CAD182] text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer"
                      >
                        Manage Gallery →
                      </button>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-bold text-[#0C1D3F]">
                          3. Prospectus Archive & Featured PDF
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Featured: <strong>{featuredProsp?.title}</strong> ({featuredProsp?.size}) + {Math.max(0, dbState.prospectuses.length - 1)} archived editions.
                        </p>
                      </div>
                      <button
                        onClick={() => setActiveTab('prospectus')}
                        className="shrink-0 bg-[#0C1D3F] text-[#CAD182] text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer"
                      >
                        Manage PDFs →
                      </button>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-bold text-[#0C1D3F]">
                          4. Official Notices & Homepage Ticker
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {publishedNoticesCount} published notices ({tickerNoticesCount} scrolling in homepage Latest News marquee).
                        </p>
                      </div>
                      <button
                        onClick={() => setActiveTab('notices')}
                        className="shrink-0 bg-[#0C1D3F] text-[#CAD182] text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer"
                      >
                        Manage Notices →
                      </button>
                    </div>

                    <div className="p-4 rounded-2xl bg-red-50/70 border border-red-200 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-bold text-[#0C1D3F] flex items-center gap-2 flex-wrap">
                          <span>5. Student Notices Board (Homepage Section 2)</span>
                          <span className="text-[10px] font-black uppercase bg-red-600 text-white px-2 py-0.5 rounded-full">
                            Red Badge
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {publishedStudentNoticesCount} live student notices displayed beside Admissions Open (JPG, PNG, PDF, Word).
                        </p>
                      </div>
                      <button
                        onClick={() => setActiveTab('student-notices')}
                        className="shrink-0 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer"
                      >
                        Manage Student Notices →
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right 5 Cols: Recent Activity Log */}
                <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                      <h3 className="text-base font-black text-[#0C1D3F] flex items-center gap-2">
                        <Clock size={16} className="text-[#5C6225]" />
                        <span>Recent Activity Audit Log</span>
                      </h3>
                      <span className="text-[11px] font-bold text-slate-400">
                        Last {Math.min(8, dbState.activityLog.length)} Actions
                      </span>
                    </div>

                    <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                      {dbState.activityLog.slice(0, 10).map((act) => (
                        <div
                          key={act.id}
                          className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3"
                        >
                          <div className="w-2 h-2 rounded-full bg-[#62751D] mt-1.5 shrink-0" />
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-bold text-[#0C1D3F] leading-snug">
                              {act.action}
                            </div>
                            <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-500 mt-1">
                              <span className="font-semibold text-[#5C6225] bg-[#CAD182]/25 px-2 py-0.5 rounded">
                                {act.module}
                              </span>
                              <span>•</span>
                              <span>{new Date(act.timestamp).toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ===============================================================
              TAB 1: HOMEPAGE SLIDER MANAGEMENT
          =============================================================== */}
          {activeTab === 'slider' && (
            <SliderManager
              slides={dbState.slides}
              onReload={loadDashboardData}
              showToast={showToast}
              openModalAutomatically={autoOpenModal}
              clearAutoModal={() => setAutoOpenModal(false)}
            />
          )}

          {/* ===============================================================
              TAB 2: GALLERY MANAGEMENT
          =============================================================== */}
          {activeTab === 'gallery' && (
            <GalleryManager
              gallery={dbState.gallery}
              onReload={loadDashboardData}
              showToast={showToast}
              openModalAutomatically={autoOpenModal}
              clearAutoModal={() => setAutoOpenModal(false)}
            />
          )}

          {/* ===============================================================
              TAB 3: PROSPECTUS MANAGEMENT
          =============================================================== */}
          {activeTab === 'prospectus' && (
            <ProspectusManager
              prospectuses={dbState.prospectuses}
              onReload={loadDashboardData}
              showToast={showToast}
              openModalAutomatically={autoOpenModal}
              clearAutoModal={() => setAutoOpenModal(false)}
            />
          )}

          {/* ===============================================================
              TAB 4: NOTICE & ANNOUNCEMENT MANAGEMENT
          =============================================================== */}
          {activeTab === 'notices' && (
            <NoticeManager
              notices={dbState.notices}
              onReload={loadDashboardData}
              showToast={showToast}
              openModalAutomatically={autoOpenModal}
              clearAutoModal={() => setAutoOpenModal(false)}
            />
          )}

          {/* ===============================================================
              TAB 4B: STUDENT NOTICES MANAGEMENT (HOMEPAGE RED BADGE BOARD)
          =============================================================== */}
          {activeTab === 'student-notices' && (
            <StudentNoticeManager
              studentNotices={dbState.studentNotices}
              onReload={loadDashboardData}
              showToast={showToast}
              openModalAutomatically={autoOpenModal}
              clearAutoModal={() => setAutoOpenModal(false)}
            />
          )}

          {/* ===============================================================
              TAB 5: SECURITY & PASSWORD SETTINGS
          =============================================================== */}
          {activeTab === 'security' && (
            <div className="max-w-xl bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#CAD182]/25 px-3 py-1 rounded-full mb-2">
                  <Lock size={12} />
                  <span>Account Security</span>
                </div>
                <h2 className="text-xl font-black text-[#0C1D3F]">
                  Administrator Profile & Password
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Update your administrator display name or change your login password.
                </p>
              </div>

              <form onSubmit={handlePasswordChange} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Administrator Display Name
                  </label>
                  <input
                    type="text"
                    value={pwdForm.name}
                    onChange={(e) => setPwdForm({ ...pwdForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Current Password *
                  </label>
                  <input
                    type="password"
                    required
                    value={pwdForm.currentPassword}
                    onChange={(e) => setPwdForm({ ...pwdForm, currentPassword: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      New Password *
                    </label>
                    <input
                      type="password"
                      required
                      value={pwdForm.newPassword}
                      onChange={(e) => setPwdForm({ ...pwdForm, newPassword: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Confirm New Password *
                    </label>
                    <input
                      type="password"
                      required
                      value={pwdForm.confirmPassword}
                      onChange={(e) => setPwdForm({ ...pwdForm, confirmPassword: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={savingPwd}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b5bd65] shadow cursor-pointer"
                >
                  <CheckCircle2 size={15} />
                  <span>{savingPwd ? 'Updating...' : 'Update Security Credentials'}</span>
                </button>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
