import React, { useState, useMemo, useEffect } from 'react';
import {
  Megaphone,
  Plus,
  Search,
  Edit3,
  Trash2,
  Pin,
  Radio,
  Eye,
  EyeOff,
  FileText,
  Upload,
  CheckCircle2,
  X,
  Calendar,
  Clock,
  ExternalLink
} from 'lucide-react';
import { apiRequest, uploadFileToServer } from '../../../utils/adminApi';

const defaultCategories = [
  'Admissions',
  'Examinations',
  'Scholarships',
  'Sports',
  'Community Outreach',
  'General Notices'
];

const emptyNoticeForm = {
  title: '',
  titleGurmukhi: '',
  description: '',
  date: new Date().toISOString().slice(0, 10),
  expiryDate: '',
  category: 'General Notices',
  status: 'published',
  isFeatured: false,
  showInTicker: true,
  isNew: true,
  attachmentUrl: '',
  imageUrl: '',
  link: ''
};

const NoticeManager = ({ notices, onReload, showToast, openModalAutomatically, clearAutoModal }) => {
  const [filterStatus, setFilterStatus] = useState('ALL'); // ALL | PUBLISHED | TICKER | FEATURED | DRAFT | EXPIRED
  const [filterCategory, setFilterCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(Boolean(openModalAutomatically));
  const [editingNotice, setEditingNotice] = useState(null);
  const [form, setForm] = useState(emptyNoticeForm);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [saving, setSaving] = useState(false);

  const [previewNotice, setPreviewNotice] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const todayStr = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    if (openModalAutomatically) {
      handleOpenCreate();
      if (clearAutoModal) clearAutoModal();
    }
  }, [openModalAutomatically]);

  const isExpired = (notice) => {
    return Boolean(notice.expiryDate && notice.expiryDate.trim() !== '' && notice.expiryDate < todayStr);
  };

  const filteredNotices = useMemo(() => {
    return (notices || []).filter((n) => {
      const expired = isExpired(n);
      if (filterStatus === 'PUBLISHED' && (n.status !== 'published' || expired)) return false;
      if (filterStatus === 'TICKER' && (!n.showInTicker || n.status !== 'published' || expired)) return false;
      if (filterStatus === 'FEATURED' && !n.isFeatured) return false;
      if (filterStatus === 'DRAFT' && n.status !== 'draft') return false;
      if (filterStatus === 'EXPIRED' && !expired) return false;

      if (filterCategory !== 'ALL' && n.category !== filterCategory) return false;

      const q = searchQuery.trim().toLowerCase();
      if (q) {
        return (
          (n.title || '').toLowerCase().includes(q) ||
          (n.description || '').toLowerCase().includes(q) ||
          (n.category || '').toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [notices, filterStatus, filterCategory, searchQuery, todayStr]);

  const handleOpenCreate = () => {
    setEditingNotice(null);
    setForm({
      ...emptyNoticeForm,
      date: new Date().toISOString().slice(0, 10)
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingNotice(item);
    setForm({
      title: item.title || '',
      titleGurmukhi: item.titleGurmukhi || '',
      description: item.description || '',
      date: item.date || todayStr,
      expiryDate: item.expiryDate || '',
      category: item.category || 'General Notices',
      status: item.status || 'published',
      isFeatured: Boolean(item.isFeatured),
      showInTicker: item.showInTicker !== false,
      isNew: Boolean(item.isNew),
      attachmentUrl: item.attachmentUrl || '',
      imageUrl: item.imageUrl || '',
      link: item.link || ''
    });
    setIsModalOpen(true);
  };

  const handlePdfUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploadingPdf(true);
      const res = await uploadFileToServer(file, 'notices', setUploadProgress);
      setForm((prev) => ({
        ...prev,
        attachmentUrl: res.url,
        link: prev.link || res.url
      }));
      showToast(`Notice PDF attachment uploaded (${res.sizeFormatted})`, 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setUploadingPdf(false);
      setUploadProgress(0);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploadingImg(true);
      const res = await uploadFileToServer(file, 'notices', setUploadProgress);
      setForm((prev) => ({
        ...prev,
        imageUrl: res.url
      }));
      showToast(`Notice cover image uploaded (${res.sizeFormatted})`, 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setUploadingImg(false);
      setUploadProgress(0);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      showToast('Please enter a notice title.', 'error');
      return;
    }

    try {
      setSaving(true);
      if (editingNotice) {
        await apiRequest(`/api/admin/notices/${encodeURIComponent(editingNotice.id)}`, {
          method: 'PUT',
          body: JSON.stringify(form)
        });
        showToast('Notice updated successfully!', 'success');
      } else {
        await apiRequest('/api/admin/notices', {
          method: 'POST',
          body: JSON.stringify(form)
        });
        showToast('New notice created and published!', 'success');
      }
      setIsModalOpen(false);
      await onReload();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleQuickToggle = async (notice, field) => {
    try {
      let update = {};
      if (field === 'status') {
        update.status = notice.status === 'published' ? 'draft' : 'published';
      } else {
        update[field] = !notice[field];
      }

      await apiRequest(`/api/admin/notices/${encodeURIComponent(notice.id)}`, {
        method: 'PUT',
        body: JSON.stringify(update)
      });

      showToast('Notice settings updated!', 'success');
      await onReload();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await apiRequest(`/api/admin/notices/${encodeURIComponent(deleteTarget.id)}`, {
        method: 'DELETE'
      });
      showToast(`Deleted notice "${deleteTarget.title}"`, 'success');
      setDeleteTarget(null);
      await onReload();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const activeTickerNotices = (notices || []).filter(
    (n) => n.status === 'published' && n.showInTicker && !isExpired(n)
  );

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#CAD182]/25 px-3 py-1 rounded-full mb-2">
            <Megaphone size={12} />
            <span>Module 4 • Circulars, Ticker & Bulletins</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#0C1D3F]">
            Notice & Announcement Management
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Publish official notices, attach PDFs, pin featured stories, control the homepage Latest News ticker, and set automatic expiry dates.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center justify-center gap-2 bg-[#0C1D3F] hover:bg-[#162B5B] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all shrink-0 cursor-pointer"
        >
          <Plus size={16} className="text-[#CAD182]" />
          <span>Create New Notice</span>
        </button>
      </div>

      {/* Live Homepage Ticker Preview Strip */}
      <div className="bg-[#0C1D3F] border-2 border-[#CAD182] rounded-2xl p-3.5 shadow-sm flex items-center gap-3 overflow-hidden">
        <div className="shrink-0 flex items-center gap-1.5 bg-[#CAD182] text-[#0C1D3F] text-[11px] font-black px-3 py-1 rounded-md uppercase tracking-wider">
          <Radio size={13} className="animate-pulse" />
          <span>Live Ticker ({activeTickerNotices.length})</span>
        </div>
        <div className="flex-1 overflow-x-auto whitespace-nowrap text-xs text-white font-medium space-x-6 py-0.5">
          {activeTickerNotices.length === 0 ? (
            <span className="text-slate-400 italic">
              No active notices enabled for the homepage ticker. Toggle "In Ticker" on any notice below.
            </span>
          ) : (
            activeTickerNotices.map((item) => (
              <span key={item.id} className="inline-flex items-center">
                <span className="text-[#CAD182] font-bold mr-1.5">●</span>
                <span>{item.title}</span>
                {item.isNew && (
                  <span className="ml-1.5 bg-red-600 text-white text-[9px] px-1.5 py-0.5 rounded font-bold uppercase">
                    New
                  </span>
                )}
              </span>
            ))
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-2xs flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        {/* Status Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'ALL', label: `All (${notices?.length || 0})` },
            { id: 'PUBLISHED', label: 'Published' },
            { id: 'TICKER', label: `Homepage Ticker (${activeTickerNotices.length})` },
            { id: 'FEATURED', label: 'Featured / Pinned' },
            { id: 'DRAFT', label: 'Drafts' },
            { id: 'EXPIRED', label: 'Expired' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterStatus(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                filterStatus === tab.id
                  ? 'bg-[#0C1D3F] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search & Category Select */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notices..."
              className="w-full sm:w-56 pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-[#0C1D3F]"
            />
          </div>

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-300 rounded-xl text-slate-700"
          >
            <option value="ALL">All Categories</option>
            {defaultCategories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Notices List */}
      <div className="space-y-3">
        {filteredNotices.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 border border-slate-200 text-center">
            <Megaphone size={38} className="text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-700">No Matching Notices Found</h3>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Create a new notice or clear your active filters.
            </p>
            <button
              onClick={handleOpenCreate}
              className="bg-[#CAD182] text-[#0C1D3F] font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer"
            >
              + Create Notice
            </button>
          </div>
        ) : (
          filteredNotices.map((notice) => {
            const expired = isExpired(notice);
            const isPub = notice.status === 'published' && !expired;

            return (
              <div
                key={notice.id}
                className={`bg-white rounded-2xl p-5 border transition-all shadow-2xs hover:shadow-md ${
                  expired
                    ? 'border-red-200 bg-red-50/20 opacity-80'
                    : notice.status === 'draft'
                    ? 'border-slate-200 bg-slate-50/70'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* Left Content */}
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      {/* Status Badge */}
                      {expired ? (
                        <span className="bg-red-100 text-red-800 border border-red-300 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                          ⊗ Expired (Auto-Hidden)
                        </span>
                      ) : isPub ? (
                        <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                          ● Published
                        </span>
                      ) : (
                        <span className="bg-amber-100 text-amber-800 border border-amber-300 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                          ○ Draft (Unpublished)
                        </span>
                      )}

                      {/* Category Badge */}
                      <span className="bg-[#F7F8F0] text-[#5C6225] border border-[#D6DC9F] text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full">
                        {notice.category}
                      </span>

                      {/* Featured Badge */}
                      {notice.isFeatured && (
                        <span className="bg-[#0C1D3F] text-[#CAD182] text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full flex items-center gap-1">
                          <Pin size={10} /> Featured Story
                        </span>
                      )}

                      {/* Ticker Badge */}
                      {notice.showInTicker && !expired && (
                        <span className="bg-blue-50 text-blue-800 border border-blue-200 text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full">
                          ★ In Homepage Ticker
                        </span>
                      )}

                      {notice.isNew && (
                        <span className="bg-red-600 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded">
                          NEW Badge
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-[#0C1D3F]">{notice.title}</h3>
                    {notice.titleGurmukhi && (
                      <p className="font-gurmukhi text-xs text-[#5C6225] font-semibold">
                        {notice.titleGurmukhi}
                      </p>
                    )}
                    {notice.description && (
                      <p className="text-xs text-slate-600 line-clamp-2 max-w-3xl">
                        {notice.description}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-500 pt-1">
                      <span className="inline-flex items-center gap-1">
                        <Calendar size={12} className="text-[#5C6225]" />
                        Published: <strong>{notice.date || 'N/A'}</strong>
                      </span>

                      {notice.expiryDate && (
                        <span
                          className={`inline-flex items-center gap-1 ${
                            expired ? 'text-red-600 font-bold' : 'text-amber-700'
                          }`}
                        >
                          <Clock size={12} />
                          Expires: <strong>{notice.expiryDate}</strong>
                        </span>
                      )}

                      {notice.attachmentUrl && (
                        <a
                          href={notice.attachmentUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[#0C1D3F] font-bold underline hover:text-[#5C6225]"
                        >
                          <FileText size={12} />
                          <span>PDF Attachment</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Quick Toggles & Actions */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0 justify-end border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-100">
                    {/* Toggle Ticker */}
                    <button
                      type="button"
                      onClick={() => handleQuickToggle(notice, 'showInTicker')}
                      title="Toggle Homepage Ticker Display"
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        notice.showInTicker
                          ? 'bg-blue-50 text-blue-800 border-blue-200 hover:bg-blue-100'
                          : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <Radio size={12} />
                      <span>{notice.showInTicker ? 'Ticker: ON' : 'Ticker: OFF'}</span>
                    </button>

                    {/* Toggle Featured */}
                    <button
                      type="button"
                      onClick={() => handleQuickToggle(notice, 'isFeatured')}
                      title="Pin as Featured Homepage News"
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        notice.isFeatured
                          ? 'bg-[#0C1D3F] text-[#CAD182] border-[#0C1D3F]'
                          : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <Pin size={12} />
                      <span>{notice.isFeatured ? 'Pinned' : 'Pin'}</span>
                    </button>

                    {/* Publish / Unpublish */}
                    <button
                      type="button"
                      onClick={() => handleQuickToggle(notice, 'status')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        notice.status === 'published'
                          ? 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                          : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                      }`}
                    >
                      {notice.status === 'published' ? <EyeOff size={12} /> : <Eye size={12} />}
                      <span>{notice.status === 'published' ? 'Unpublish' : 'Publish'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPreviewNotice(notice)}
                      className="p-2 rounded-xl text-slate-700 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                      title="Preview Notice"
                    >
                      <Eye size={14} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenEdit(notice)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b5bd65] cursor-pointer"
                    >
                      <Edit3 size={13} />
                      <span>Edit</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeleteTarget(notice)}
                      className="p-1.5 rounded-xl text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 cursor-pointer"
                      title="Delete Notice"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* CREATE / EDIT NOTICE MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="sticky top-0 z-20 bg-[#0C1D3F] text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#CAD182]">
              <div>
                <h3 className="text-lg font-black">
                  {editingNotice ? 'Edit Official Notice' : 'Create & Publish Official Notice'}
                </h3>
                <p className="text-xs text-slate-300">
                  Manage notice details, PDF circular attachment, homepage ticker, and automatic expiry.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Notice Title (English) *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Centralized Merit Registration Portal Live for UG & PG Programmes"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Title in Punjabi / Gurmukhi (Optional — Used on Lead Story)
                </label>
                <input
                  type="text"
                  value={form.titleGurmukhi}
                  onChange={(e) => setForm({ ...form, titleGurmukhi: e.target.value })}
                  placeholder="ਸਰਕਾਰੀ ਕਾਲਜ ਡੇਰਾਬੱਸੀ..."
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl font-gurmukhi"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                  >
                    {defaultCategories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Publish Date
                  </label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Auto-Expiry Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={form.expiryDate}
                    onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Notice Description / Summary
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Enter detailed notification instructions or summary..."
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              {/* PDF Attachment & Optional Image Upload */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="text-xs font-extrabold uppercase text-[#0C1D3F]">
                    PDF Circular Attachment (Optional)
                  </div>
                  <label className="inline-flex items-center gap-1.5 bg-[#0C1D3F] text-white text-xs font-bold px-3 py-2 rounded-lg cursor-pointer">
                    <Upload size={13} className="text-[#CAD182]" />
                    <span>{uploadingPdf ? 'Uploading PDF...' : 'Upload PDF Circular'}</span>
                    <input
                      type="file"
                      accept="application/pdf,.pdf"
                      onChange={handlePdfUpload}
                      className="hidden"
                    />
                  </label>
                  <input
                    type="text"
                    value={form.attachmentUrl}
                    onChange={(e) => setForm({ ...form, attachmentUrl: e.target.value })}
                    placeholder="Or paste PDF URL..."
                    className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                  />
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="text-xs font-extrabold uppercase text-[#0C1D3F]">
                    Featured Cover Image (Optional)
                  </div>
                  <label className="inline-flex items-center gap-1.5 bg-[#0C1D3F] text-white text-xs font-bold px-3 py-2 rounded-lg cursor-pointer">
                    <Upload size={13} className="text-[#CAD182]" />
                    <span>{uploadingImg ? 'Uploading Image...' : 'Upload Cover Photo'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                  <input
                    type="text"
                    value={form.imageUrl}
                    onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                    placeholder="Or paste image URL..."
                    className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Target Action Link / URL (Optional)
                </label>
                <input
                  type="text"
                  value={form.link}
                  onChange={(e) => setForm({ ...form, link: e.target.value })}
                  placeholder="e.g. https://admission.punjab.gov.in or /scholarships"
                  className="w-full px-3.5 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              {/* Checkboxes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F7F8F0] border border-[#D6DC9F] cursor-pointer text-xs font-bold text-[#0C1D3F]">
                  <input
                    type="checkbox"
                    checked={form.status === 'published'}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.checked ? 'published' : 'draft' })
                    }
                    className="w-4 h-4 accent-[#0C1D3F]"
                  />
                  <span>Publish Immediately</span>
                </label>

                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F7F8F0] border border-[#D6DC9F] cursor-pointer text-xs font-bold text-[#0C1D3F]">
                  <input
                    type="checkbox"
                    checked={form.showInTicker}
                    onChange={(e) => setForm({ ...form, showInTicker: e.target.checked })}
                    className="w-4 h-4 accent-[#0C1D3F]"
                  />
                  <span>Show in Homepage "Latest News" Ticker</span>
                </label>

                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer text-xs font-bold text-slate-800">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                    className="w-4 h-4 accent-[#0C1D3F]"
                  />
                  <span>Pin as Featured Homepage News Card</span>
                </label>

                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer text-xs font-bold text-slate-800">
                  <input
                    type="checkbox"
                    checked={form.isNew}
                    onChange={(e) => setForm({ ...form, isNew: e.target.checked })}
                    className="w-4 h-4 accent-[#0C1D3F]"
                  />
                  <span>Display Red "NEW" Blinking Badge</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || uploadingPdf || uploadingImg}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b5bd65] shadow cursor-pointer"
                >
                  <CheckCircle2 size={15} />
                  <span>{saving ? 'Saving...' : editingNotice ? 'Update Notice' : 'Publish Notice'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PREVIEW NOTICE MODAL */}
      {previewNotice && (
        <div
          onClick={() => setPreviewNotice(null)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-xl w-full p-6 space-y-4 shadow-2xl border border-slate-200"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-[10px] font-black uppercase tracking-wider text-[#5C6225] bg-[#CAD182]/30 px-2.5 py-1 rounded-full">
                {previewNotice.category} • {previewNotice.date}
              </span>
              <button
                onClick={() => setPreviewNotice(null)}
                className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {previewNotice.imageUrl && (
              <img
                src={previewNotice.imageUrl}
                alt={previewNotice.title}
                className="w-full h-48 object-cover rounded-2xl border border-slate-200"
              />
            )}

            {previewNotice.titleGurmukhi && (
              <p className="font-gurmukhi text-sm font-bold text-[#5C6225]">
                {previewNotice.titleGurmukhi}
              </p>
            )}
            <h3 className="text-lg font-black text-[#0C1D3F]">{previewNotice.title}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {previewNotice.description || 'No additional description provided.'}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {previewNotice.attachmentUrl && (
                <a
                  href={previewNotice.attachmentUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#0C1D3F] text-white text-xs font-bold px-4 py-2 rounded-xl"
                >
                  <FileText size={13} className="text-[#CAD182]" />
                  <span>Open PDF Circular</span>
                </a>
              )}
              {previewNotice.link && (
                <a
                  href={previewNotice.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#CAD182] text-[#0C1D3F] text-xs font-bold px-4 py-2 rounded-xl"
                >
                  <span>Visit Action Link</span>
                  <ExternalLink size={13} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl text-center">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 size={22} />
            </div>
            <h3 className="text-lg font-black text-[#0C1D3F]">Delete Notice?</h3>
            <p className="text-xs text-slate-600">
              Permanently delete <strong>"{deleteTarget.title}"</strong>?
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-700 cursor-pointer"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NoticeManager;
