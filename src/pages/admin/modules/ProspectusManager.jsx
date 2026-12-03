import React, { useState, useEffect } from 'react';
import {
  FileText,
  Upload,
  Plus,
  Edit3,
  Trash2,
  Star,
  Download,
  ExternalLink,
  CheckCircle2,
  X,
  BookOpen,
  Eye
} from 'lucide-react';
import { apiRequest, uploadFileToServer } from '../../../utils/adminApi';

const emptyProspectusForm = {
  year: '2027-28',
  title: 'Prospectus 2027-28',
  session: 'Academic Session 2027–2028',
  file: '',
  size: '',
  isLatest: true
};

const ProspectusManager = ({ prospectuses, onReload, showToast, openModalAutomatically, clearAutoModal }) => {
  const [isModalOpen, setIsModalOpen] = useState(Boolean(openModalAutomatically));
  const [editingProsp, setEditingProsp] = useState(null);
  const [form, setForm] = useState(emptyProspectusForm);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [saving, setSaving] = useState(false);
  const [previewPdf, setPreviewPdf] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    if (openModalAutomatically) {
      handleOpenCreate();
      if (clearAutoModal) clearAutoModal();
    }
  }, [openModalAutomatically]);

  const handleOpenCreate = () => {
    setEditingProsp(null);
    setForm(emptyProspectusForm);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingProsp(item);
    setForm({
      year: item.year || '',
      title: item.title || '',
      session: item.session || '',
      file: item.file || '',
      size: item.size || '',
      isLatest: Boolean(item.isLatest)
    });
    setIsModalOpen(true);
  };

  const handleYearChange = (val) => {
    setForm((prev) => ({
      ...prev,
      year: val,
      title: editingProsp ? prev.title : `Prospectus ${val}`,
      session: editingProsp ? prev.session : `Academic Session ${val}`
    }));
  };

  const handlePdfUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
      showToast('Please select a valid PDF document (.pdf).', 'error');
      return;
    }

    try {
      setUploading(true);
      setUploadProgress(15);
      const res = await uploadFileToServer(file, 'prospectus', setUploadProgress);
      setForm((prev) => ({
        ...prev,
        file: res.url,
        size: res.sizeFormatted
      }));
      showToast(`Prospectus PDF uploaded (${res.sizeFormatted})`, 'success');
    } catch (err) {
      showToast(err.message || 'PDF upload failed', 'error');
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.year.trim() || !form.file.trim()) {
      showToast('Please provide the Academic Year and upload/select a PDF file.', 'error');
      return;
    }

    try {
      setSaving(true);
      if (editingProsp) {
        await apiRequest(`/api/admin/prospectus/${encodeURIComponent(editingProsp.id)}`, {
          method: 'PUT',
          body: JSON.stringify(form)
        });
        showToast(`Updated "${form.title}" successfully!`, 'success');
      } else {
        await apiRequest('/api/admin/prospectus', {
          method: 'POST',
          body: JSON.stringify(form)
        });
        showToast(`Published "${form.title}"! Older editions preserved in archive.`, 'success');
      }
      setIsModalOpen(false);
      await onReload();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleSetLatest = async (item) => {
    if (item.isLatest) return;
    try {
      await apiRequest(`/api/admin/prospectus/${encodeURIComponent(item.id)}/set-latest`, {
        method: 'POST'
      });
      showToast(`"${item.title}" is now set as the Featured / Latest Prospectus!`, 'success');
      await onReload();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await apiRequest(`/api/admin/prospectus/${encodeURIComponent(deleteTarget.id)}`, {
        method: 'DELETE'
      });
      showToast(`Deleted "${deleteTarget.title}" from archive.`, 'success');
      setDeleteTarget(null);
      await onReload();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const featuredProsp = (prospectuses || []).find((p) => p.isLatest) || prospectuses?.[0];

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#CAD182]/25 px-3 py-1 rounded-full mb-2">
            <BookOpen size={12} />
            <span>Module 3 • Official Academic Brochures</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#0C1D3F]">
            Prospectus & Archive Management
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Upload new session prospectus PDFs, set the featured edition for the Navbar & Prospectus page, and maintain historical archives.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center justify-center gap-2 bg-[#0C1D3F] hover:bg-[#162B5B] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all shrink-0 cursor-pointer"
        >
          <Plus size={16} className="text-[#CAD182]" />
          <span>Upload New Session Prospectus</span>
        </button>
      </div>

      {/* Featured Prospectus Banner */}
      {featuredProsp && (
        <div className="bg-gradient-to-r from-[#0C1D3F] to-[#173166] rounded-2xl p-6 text-white border-l-8 border-[#CAD182] shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 bg-[#CAD182] text-[#0C1D3F] text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full">
              <Star size={11} className="fill-current" />
              <span>Currently Featured Prospectus</span>
            </div>
            <h3 className="text-lg sm:text-xl font-black">{featuredProsp.title}</h3>
            <p className="text-xs text-slate-300">
              {featuredProsp.session} • File Size: <strong>{featuredProsp.size || 'PDF'}</strong> • Path:{' '}
              <code className="text-[#CAD182]">{featuredProsp.file}</code>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setPreviewPdf(featuredProsp)}
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-4 py-2.5 rounded-xl border border-white/20 cursor-pointer"
            >
              <Eye size={14} />
              <span>Preview PDF</span>
            </button>
            <a
              href={featuredProsp.file}
              download
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] text-xs font-bold px-4 py-2.5 rounded-xl shadow"
            >
              <Download size={14} />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      )}

      {/* Prospectus Archive List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-sm font-black uppercase tracking-wider text-[#0C1D3F]">
            All Prospectuses ({prospectuses?.length || 0} Editions)
          </h3>
          <span className="text-xs text-slate-500">
            Synced with Top Navbar Dropdown & /prospectus Page
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {(prospectuses || []).map((item) => (
            <div
              key={item.id || item.year}
              className={`px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-colors ${
                item.isLatest ? 'bg-[#F7F8F0]/70' : 'hover:bg-slate-50'
              }`}
            >
              <div className="flex items-start sm:items-center gap-4 min-w-0">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 font-bold ${
                    item.isLatest
                      ? 'bg-[#0C1D3F] text-[#CAD182]'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <FileText size={20} />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-bold text-[#0C1D3F]">{item.title}</span>
                    {item.isLatest ? (
                      <span className="bg-emerald-600 text-white text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full tracking-wider">
                        ★ Featured (Latest)
                      </span>
                    ) : (
                      <span className="bg-slate-200 text-slate-600 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full">
                        Archive
                      </span>
                    )}
                    <span className="text-xs font-semibold text-slate-500">
                      ({item.size || 'PDF'})
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5 flex flex-wrap items-center gap-3">
                    <span>Session: <strong>{item.year}</strong></span>
                    <span>•</span>
                    <span className="font-mono text-[11px] text-slate-400 truncate max-w-md">
                      {item.file}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-2 shrink-0 justify-end">
                {!item.isLatest && (
                  <button
                    type="button"
                    onClick={() => handleSetLatest(item)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-[#5C6225] bg-[#F7F8F0] hover:bg-[#CAD182]/40 border border-[#D6DC9F] transition-colors cursor-pointer"
                  >
                    <Star size={13} />
                    <span>Set as Featured</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setPreviewPdf(item)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                >
                  <Eye size={13} />
                  <span>Preview</span>
                </button>

                <a
                  href={item.file}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200"
                >
                  <Download size={13} />
                  <span>Download</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleOpenEdit(item)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b5bd65] cursor-pointer"
                >
                  <Edit3 size={13} />
                  <span>Edit</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  className="p-1.5 rounded-xl text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 cursor-pointer"
                  title="Delete Prospectus"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ADD / EDIT PROSPECTUS MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 space-y-5 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-lg font-black text-[#0C1D3F]">
                  {editingProsp ? 'Edit Prospectus Document' : 'Upload New Session Prospectus'}
                </h3>
                <p className="text-xs text-slate-500">
                  Upload official PDF brochure and set academic session metadata.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Academic Year *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.year}
                    onChange={(e) => handleYearChange(e.target.value)}
                    placeholder="e.g. 2026-27"
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Document Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g. Prospectus 2026-27"
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Academic Session Subtitle
                </label>
                <input
                  type="text"
                  value={form.session}
                  onChange={(e) => setForm({ ...form, session: e.target.value })}
                  placeholder="e.g. Academic Session 2026–2027 (Current)"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              {/* PDF File Upload */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Prospectus PDF Document *
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <label className="inline-flex items-center justify-center gap-2 bg-[#0C1D3F] hover:bg-[#162B5B] text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer shrink-0">
                    <Upload size={14} className="text-[#CAD182]" />
                    <span>{uploading ? `Uploading PDF (${uploadProgress}%)` : 'Upload PDF File'}</span>
                    <input
                      type="file"
                      accept="application/pdf,.pdf"
                      onChange={handlePdfUpload}
                      disabled={uploading}
                      className="hidden"
                    />
                  </label>
                  <input
                    type="text"
                    value={form.file}
                    onChange={(e) => setForm({ ...form, file: e.target.value })}
                    placeholder="/uploads/prospectus/Prospectus-GCDB.pdf"
                    className="flex-1 px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
                  />
                </div>

                {uploading && (
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#62751D] transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <label className="text-xs font-semibold text-slate-600">File Size Label:</label>
                  <input
                    type="text"
                    value={form.size}
                    onChange={(e) => setForm({ ...form, size: e.target.value })}
                    placeholder="e.g. 3.3 MB"
                    className="w-32 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              {/* Featured Checkbox */}
              <label className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F7F8F0] border border-[#D6DC9F] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isLatest}
                  onChange={(e) => setForm({ ...form, isLatest: e.target.checked })}
                  className="mt-0.5 w-4 h-4 accent-[#0C1D3F]"
                />
                <div className="text-xs">
                  <div className="font-bold text-[#0C1D3F]">
                    Set as Latest / Featured Prospectus
                  </div>
                  <div className="text-slate-600 mt-0.5">
                    Highlights this document with the green "LATEST" badge in the Navbar and top of the Prospectus page. Older editions remain accessible in the archive.
                  </div>
                </div>
              </label>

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
                  disabled={saving || uploading}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b5bd65] shadow cursor-pointer"
                >
                  <CheckCircle2 size={15} />
                  <span>{saving ? 'Saving...' : editingProsp ? 'Save Changes' : 'Publish Prospectus'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PDF PREVIEW MODAL */}
      {previewPdf && (
        <div
          onClick={() => setPreviewPdf(null)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-4xl w-full h-[85vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="bg-[#0C1D3F] text-white px-6 py-3.5 flex items-center justify-between border-b-2 border-[#CAD182]">
              <div>
                <h4 className="text-sm font-black">{previewPdf.title} — Document Preview</h4>
                <p className="text-[11px] text-slate-300">{previewPdf.file}</p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={previewPdf.file}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 bg-[#CAD182] text-[#0C1D3F] text-xs font-bold px-3 py-1.5 rounded-lg"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink size={12} />
                </a>
                <button
                  onClick={() => setPreviewPdf(null)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            <iframe
              src={previewPdf.file}
              title={previewPdf.title}
              className="flex-1 w-full bg-slate-100"
            />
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
            <h3 className="text-lg font-black text-[#0C1D3F]">Delete Prospectus?</h3>
            <p className="text-xs text-slate-600">
              Are you sure you want to remove <strong>"{deleteTarget.title}"</strong> from the prospectus archive?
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

export default ProspectusManager;
