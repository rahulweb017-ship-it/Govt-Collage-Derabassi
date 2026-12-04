import React, { useState, useMemo, useEffect } from 'react';
import {
  BellRing,
  Plus,
  Search,
  Edit3,
  Trash2,
  Pin,
  Eye,
  EyeOff,
  FileText,
  FileImage,
  FileSpreadsheet,
  File,
  Upload,
  CheckCircle2,
  X,
  Calendar,
  ExternalLink,
  Download
} from 'lucide-react';
import { apiRequest, uploadFileToServer } from '../../../utils/adminApi';

const BADGE_PRESETS = ['NEW', 'IMPORTANT', 'URGENT', 'EXAM', 'ADMISSION', 'SCHOLARSHIP', 'HOLIDAY'];

const emptyForm = {
  headline: '',
  supportingText: '',
  badgeText: 'NEW',
  date: new Date().toISOString().slice(0, 10),
  expiryDate: '',
  status: 'published',
  isPinned: false,
  documentUrl: '',
  documentName: '',
  documentType: '',
  documentSize: '',
  link: ''
};

function getDocMeta(type, url = '', name = '') {
  const lower = `${type || ''} ${url || ''} ${name || ''}`.toLowerCase();
  if (type === 'image' || /\.(jpg|jpeg|png|webp|gif|jfif)(\?|$)/i.test(lower)) {
    return { label: 'IMAGE', Icon: FileImage, color: 'bg-purple-50 text-purple-700 border-purple-200' };
  }
  if (type === 'pdf' || /\.pdf(\?|$)/i.test(lower)) {
    return { label: 'PDF', Icon: FileText, color: 'bg-red-50 text-red-700 border-red-200' };
  }
  if (type === 'word' || /\.(doc|docx)(\?|$)/i.test(lower)) {
    return { label: 'WORD', Icon: FileText, color: 'bg-blue-50 text-blue-700 border-blue-200' };
  }
  if (type === 'excel' || /\.(xls|xlsx|csv)(\?|$)/i.test(lower)) {
    return { label: 'EXCEL', Icon: FileSpreadsheet, color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
  }
  return { label: 'DOC', Icon: File, color: 'bg-slate-100 text-slate-700 border-slate-200' };
}

const StudentNoticeManager = ({
  studentNotices = [],
  onReload,
  showToast,
  openModalAutomatically,
  clearAutoModal
}) => {
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(Boolean(openModalAutomatically));
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [uploadingDoc, setUploadingDoc] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const todayStr = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    if (openModalAutomatically) {
      handleOpenCreate();
      if (clearAutoModal) clearAutoModal();
    }
  }, [openModalAutomatically]);

  const isExpired = (item) =>
    Boolean(item.expiryDate && item.expiryDate.trim() !== '' && item.expiryDate < todayStr);

  const filteredItems = useMemo(() => {
    return (studentNotices || []).filter((item) => {
      const expired = isExpired(item);
      if (filterStatus === 'PUBLISHED' && (item.status !== 'published' || expired)) return false;
      if (filterStatus === 'PINNED' && !item.isPinned) return false;
      if (filterStatus === 'DRAFT' && item.status !== 'draft') return false;
      if (filterStatus === 'EXPIRED' && !expired) return false;

      const q = searchQuery.trim().toLowerCase();
      if (q) {
        return (
          (item.headline || '').toLowerCase().includes(q) ||
          (item.supportingText || '').toLowerCase().includes(q) ||
          (item.badgeText || '').toLowerCase().includes(q) ||
          (item.documentName || '').toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [studentNotices, filterStatus, searchQuery, todayStr]);

  const handleOpenCreate = () => {
    setEditingItem(null);
    setForm({
      ...emptyForm,
      date: new Date().toISOString().slice(0, 10)
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setForm({
      headline: item.headline || '',
      supportingText: item.supportingText || '',
      badgeText: item.badgeText || 'NEW',
      date: item.date || todayStr,
      expiryDate: item.expiryDate || '',
      status: item.status || 'published',
      isPinned: Boolean(item.isPinned),
      documentUrl: item.documentUrl || '',
      documentName: item.documentName || '',
      documentType: item.documentType || '',
      documentSize: item.documentSize || '',
      link: item.link || ''
    });
    setIsModalOpen(true);
  };

  const handleDocumentUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploadingDoc(true);
      const res = await uploadFileToServer(file, 'student-notices', setUploadProgress);
      setForm((prev) => ({
        ...prev,
        documentUrl: res.url,
        documentName: res.originalName || file.name,
        documentType: res.fileType || '',
        documentSize: res.sizeFormatted || ''
      }));
      showToast(`Uploaded "${file.name}" (${res.sizeFormatted})`, 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setUploadingDoc(false);
      setUploadProgress(0);
      e.target.value = '';
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.headline.trim()) {
      showToast('Please enter a student notice headline.', 'error');
      return;
    }

    try {
      setSaving(true);
      if (editingItem) {
        await apiRequest(`/api/admin/student-notices/${encodeURIComponent(editingItem.id)}`, {
          method: 'PUT',
          body: JSON.stringify(form)
        });
        showToast('Student notice updated successfully!', 'success');
      } else {
        await apiRequest('/api/admin/student-notices', {
          method: 'POST',
          body: JSON.stringify(form)
        });
        showToast('New student notice published to Homepage!', 'success');
      }
      setIsModalOpen(false);
      await onReload();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleQuickToggle = async (item, field) => {
    try {
      const update =
        field === 'status'
          ? { status: item.status === 'published' ? 'draft' : 'published' }
          : { [field]: !item[field] };

      await apiRequest(`/api/admin/student-notices/${encodeURIComponent(item.id)}`, {
        method: 'PUT',
        body: JSON.stringify(update)
      });
      showToast('Student notice updated!', 'success');
      await onReload();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await apiRequest(`/api/admin/student-notices/${encodeURIComponent(deleteTarget.id)}`, {
        method: 'DELETE'
      });
      showToast(`Deleted "${deleteTarget.headline}"`, 'success');
      setDeleteTarget(null);
      await onReload();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const activeCount = (studentNotices || []).filter(
    (n) => n.status === 'published' && !isExpired(n)
  ).length;

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-red-700 bg-red-50 border border-red-200 px-3 py-1 rounded-full mb-2">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
            <span>Homepage Red-Badge Section • Student Notices Board</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#0C1D3F]">
            Student Notices Management
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Publish official student notices (Headline, Supporting Text &amp; Documents: JPG, PNG, PDF, Word, Excel) displayed live beside Admissions Open on the Homepage.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenCreate}
          className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all cursor-pointer shrink-0"
        >
          <Plus size={16} />
          <span>Add Student Notice</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'ALL', label: `All (${studentNotices.length})` },
            { id: 'PUBLISHED', label: `Live (${activeCount})` },
            { id: 'PINNED', label: 'Pinned' },
            { id: 'DRAFT', label: 'Drafts' },
            { id: 'EXPIRED', label: 'Expired' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterStatus(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filterStatus === tab.id
                  ? 'bg-[#0C1D3F] text-[#CAD182]'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search student notices..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0C1D3F]"
          />
        </div>
      </div>

      {/* Student Notices Cards */}
      <div className="space-y-3">
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 border border-slate-200 text-center space-y-3">
            <BellRing size={32} className="mx-auto text-slate-300" />
            <p className="text-sm font-bold text-[#0C1D3F]">No student notices match your filter.</p>
            <button
              type="button"
              onClick={handleOpenCreate}
              className="inline-flex items-center gap-1.5 bg-red-600 text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
            >
              <Plus size={14} /> Create First Student Notice
            </button>
          </div>
        ) : (
          filteredItems.map((item) => {
            const expired = isExpired(item);
            const docMeta = item.documentUrl
              ? getDocMeta(item.documentType, item.documentUrl, item.documentName)
              : null;
            const DocIcon = docMeta?.Icon;

            return (
              <div
                key={item.id}
                className={`bg-white rounded-2xl p-5 border shadow-2xs transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
                  item.isPinned ? 'border-red-300 bg-red-50/20' : 'border-slate-200'
                }`}
              >
                <div className="space-y-2 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-600 text-white shadow-2xs">
                      {item.badgeText || 'NEW'}
                    </span>

                    {item.isPinned && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                        <Pin size={10} /> Pinned
                      </span>
                    )}

                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        expired
                          ? 'bg-slate-100 text-slate-500 border-slate-200'
                          : item.status === 'published'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}
                    >
                      {expired ? 'Expired' : item.status === 'published' ? 'Published Live' : 'Draft'}
                    </span>

                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 font-medium">
                      <Calendar size={11} />
                      {item.date}
                    </span>
                  </div>

                  <h3 className="text-base font-black text-[#0C1D3F] leading-snug">
                    {item.headline}
                  </h3>

                  {item.supportingText && (
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {item.supportingText}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {item.documentUrl && docMeta && (
                      <a
                        href={item.documentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-lg border ${docMeta.color} hover:opacity-90`}
                      >
                        <DocIcon size={12} />
                        <span className="truncate max-w-[200px]">
                          {item.documentName || 'Attached Document'}
                        </span>
                        <span className="text-[10px] opacity-80">
                          ({docMeta.label}{item.documentSize ? ` • ${item.documentSize}` : ''})
                        </span>
                        <Download size={11} />
                      </a>
                    )}

                    {item.link && (
                      <a
                        href={item.link}
                        target={item.link.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0C1D3F] bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-lg"
                      >
                        <ExternalLink size={11} />
                        <span className="truncate max-w-[180px]">{item.link}</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleQuickToggle(item, 'isPinned')}
                    title={item.isPinned ? 'Unpin' : 'Pin to top'}
                    className={`p-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                      item.isPinned
                        ? 'bg-amber-100 border-amber-300 text-amber-800'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Pin size={14} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleQuickToggle(item, 'status')}
                    title={item.status === 'published' ? 'Move to Draft' : 'Publish Live'}
                    className="p-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
                  >
                    {item.status === 'published' ? <Eye size={14} /> : <EyeOff size={14} />}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenEdit(item)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0C1D3F] hover:bg-[#162B5B] text-[#CAD182] text-xs font-bold cursor-pointer"
                  >
                    <Edit3 size={13} />
                    <span>Edit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 cursor-pointer"
                    title="Delete Notice"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* CREATE / EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden my-6">
            <div className="bg-[#0C1D3F] px-6 py-4 flex items-center justify-between border-b-2 border-red-500">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1 bg-red-600 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full">
                  <BellRing size={11} /> Student Notice
                </span>
                <h3 className="text-base sm:text-lg font-black text-white">
                  {editingItem ? 'Edit Student Notice' : 'Publish New Student Notice'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-5 max-h-[78vh] overflow-y-auto">
              {/* Headline */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Notice Headline *
                </label>
                <input
                  type="text"
                  required
                  value={form.headline}
                  onChange={(e) => setForm({ ...form, headline: e.target.value })}
                  placeholder="e.g., Semester Exam Date Sheet & Roll No. Slip Notice"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-[#0C1D3F]"
                />
              </div>

              {/* Supporting Text */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Supporting Text / Details
                </label>
                <textarea
                  rows={3}
                  value={form.supportingText}
                  onChange={(e) => setForm({ ...form, supportingText: e.target.value })}
                  placeholder="Write supporting instructions, deadlines, venue, or important details for students..."
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-[#0C1D3F]"
                />
              </div>

              {/* Red Highlight Badge + Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Red Badge Label
                  </label>
                  <input
                    type="text"
                    value={form.badgeText}
                    onChange={(e) => setForm({ ...form, badgeText: e.target.value })}
                    placeholder="NEW"
                    maxLength={18}
                    className="w-full px-3 py-2 text-xs font-bold uppercase bg-red-50/60 border border-red-200 text-red-700 rounded-xl focus:outline-none focus:border-red-500"
                  />
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {BADGE_PRESETS.slice(0, 4).map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setForm({ ...form, badgeText: preset })}
                        className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 cursor-pointer"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Publish Date
                  </label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Auto-Expiry (Optional)
                  </label>
                  <input
                    type="date"
                    value={form.expiryDate}
                    onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              {/* Document Upload (JPG, PNG, PDF, Word, Excel, PPT, TXT) */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-dashed border-slate-300 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-black text-[#0C1D3F]">
                      Attach Document or Image (Optional)
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Supports JPG, PNG, WEBP, PDF, Word (.doc, .docx), Excel (.xls, .xlsx), PPT &amp; TXT
                    </div>
                  </div>
                  <label className="inline-flex items-center gap-1.5 bg-[#0C1D3F] hover:bg-[#162B5B] text-[#CAD182] text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer shrink-0">
                    <Upload size={13} />
                    <span>{uploadingDoc ? `Uploading ${uploadProgress}%` : 'Choose File'}</span>
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png,.webp,.gif,.pdf,.doc,.docx,.xls,.xlsx,.csv,.ppt,.pptx,.txt,.rtf"
                      onChange={handleDocumentUpload}
                      disabled={uploadingDoc}
                      className="hidden"
                    />
                  </label>
                </div>

                {form.documentUrl && (
                  <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {form.documentType === 'image' ||
                      /\.(jpg|jpeg|png|webp|gif)$/i.test(form.documentUrl) ? (
                        <img
                          src={form.documentUrl}
                          alt="Notice Attachment"
                          className="w-12 h-12 rounded-lg object-cover border border-slate-200 shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-red-50 text-red-700 border border-red-200 flex items-center justify-center shrink-0">
                          <FileText size={18} />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#0C1D3F] truncate">
                          {form.documentName || form.documentUrl}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {(form.documentType || 'document').toUpperCase()}
                          {form.documentSize ? ` • ${form.documentSize}` : ''}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          documentUrl: '',
                          documentName: '',
                          documentType: '',
                          documentSize: ''
                        }))
                      }
                      className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer shrink-0"
                      title="Remove attachment"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
              </div>

              {/* Optional Link + Status Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Optional Page / Portal Link
                  </label>
                  <input
                    type="text"
                    value={form.link}
                    onChange={(e) => setForm({ ...form, link: e.target.value })}
                    placeholder="e.g., /scholarships or https://..."
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>

                <div className="flex items-center gap-4 pb-1">
                  <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isPinned}
                      onChange={(e) => setForm({ ...form, isPinned: e.target.checked })}
                      className="rounded border-slate-300 text-red-600 focus:ring-red-500"
                    />
                    <span>Pin to Top</span>
                  </label>

                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="px-3 py-2 text-xs font-bold bg-slate-50 border border-slate-300 rounded-xl"
                  >
                    <option value="published">Published (Live)</option>
                    <option value="draft">Save as Draft</option>
                  </select>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || uploadingDoc}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-700 shadow-md disabled:opacity-50 cursor-pointer"
                >
                  <CheckCircle2 size={15} />
                  <span>{saving ? 'Saving...' : editingItem ? 'Update Notice' : 'Publish Student Notice'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <h3 className="text-lg font-black text-[#0C1D3F]">Delete Student Notice?</h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Are you sure you want to delete <strong>&ldquo;{deleteTarget.headline}&rdquo;</strong>? It will be immediately removed from the Homepage Student Notices board.
            </p>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-700 text-white cursor-pointer"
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

export default StudentNoticeManager;
