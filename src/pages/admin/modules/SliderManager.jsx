import React, { useState } from 'react';
import {
  Plus,
  Edit3,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Upload,
  CheckCircle2,
  X,
  Image as ImageIcon,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { apiRequest, uploadFileToServer } from '../../../utils/adminApi';

const emptySlideForm = {
  type: 'custom',
  theme: 'navy-gold',
  eyebrow: 'GOVERNMENT COLLEGE DERA BASSI',
  headingLine1: '',
  headingLine2: '',
  title: '',
  description: '',
  primaryBtnText: 'Explore Programmes',
  primaryBtnLink: '#academics',
  secondaryBtnText: 'About Our College',
  secondaryBtnLink: '/about/history',
  image: '',
  isActive: true
};

/**
 * Renders an exact visual preview of a slide matching the public Hero.jsx component.
 */
export const SlideLivePreview = ({ slide }) => {
  if (!slide?.image) {
    return (
      <div className="w-full aspect-[2.45/1] rounded-2xl bg-slate-900 border-2 border-dashed border-slate-700 flex flex-col items-center justify-center text-slate-400 p-6 text-center">
        <ImageIcon size={32} className=" mb-2 text-slate-500" />
        <span className="text-xs font-semibold">Upload or select a slide background image to preview</span>
      </div>
    );
  }

  const isCustom = slide.type === 'custom';
  const theme = slide.theme || (slide.id === 'celebrating-bright-futures' ? 'light-olive' : 'navy-gold');

  return (
    <div className="relative w-full aspect-[2.45/1] rounded-2xl overflow-hidden bg-slate-900 border border-slate-300 shadow-lg select-none">
      <img
        src={slide.image}
        alt={slide.title || 'Slide Preview'}
        className="w-full h-full object-cover object-center"
      />

      {isCustom && theme === 'navy-gold' && (
        <div className="absolute inset-0 z-20 flex items-center">
          <div className="relative z-10 w-full pl-5 sm:pl-8 pr-4">
            <div className="max-w-[50%] sm:max-w-[34%] space-y-1.5 sm:space-y-2.5">
              {slide.eyebrow && (
                <div className="flex items-center gap-1.5">
                  <span className="w-6 h-[2.5px] bg-[#D4AF37] rounded-full shrink-0" />
                  <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.15em] text-[#E5C07B] truncate">
                    {slide.eyebrow}
                  </span>
                </div>
              )}
              <div className="space-y-0 tracking-[-0.03em] leading-[0.96]">
                {slide.headingLine1 && (
                  <div className="text-base sm:text-2xl md:text-3xl font-black text-white">
                    {slide.headingLine1}
                  </div>
                )}
                {slide.headingLine2 && (
                  <div className="text-base sm:text-2xl md:text-3xl font-black text-[#D4AF37]">
                    {slide.headingLine2}
                  </div>
                )}
              </div>
              {slide.description && (
                <p className="text-[8px] sm:text-[11px] text-slate-100 font-medium leading-snug line-clamp-3">
                  {slide.description}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {slide.primaryBtnText && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[8px] sm:text-[10px] font-bold text-[#0C1D3F] bg-[#D4AF37]">
                    <span>{slide.primaryBtnText}</span>
                    <span>→</span>
                  </span>
                )}
                {slide.secondaryBtnText && (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[8px] sm:text-[10px] font-bold text-white bg-white/10 border border-white/40">
                    {slide.secondaryBtnText}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {isCustom && theme === 'light-olive' && (
        <div className="absolute inset-0 z-20 flex items-center">
          <div className="w-full pl-5 sm:pl-9 pr-4">
            <div className="max-w-[52%] sm:max-w-[38%] space-y-1.5 sm:space-y-2.5">
              {slide.eyebrow && (
                <div className="flex items-center gap-1.5">
                  <span className="w-6 h-[2.5px] bg-[#62751D] rounded-full shrink-0" />
                  <span className="text-[7.5px] sm:text-[10px] font-black uppercase tracking-[0.14em] text-[#0A1C3E] truncate">
                    {slide.eyebrow}
                  </span>
                  <span className="w-5 h-[1.5px] bg-[#758280] rounded-full shrink-0" />
                </div>
              )}
              <div className="space-y-0 tracking-[-0.03em] leading-[0.96]">
                {slide.headingLine1 && (
                  <div className="text-base sm:text-2xl md:text-3xl font-black text-[#0A1C3E]">
                    {slide.headingLine1}
                  </div>
                )}
                {slide.headingLine2 && (
                  <div className="text-base sm:text-2xl md:text-3xl font-black text-[#62751D]">
                    {slide.headingLine2}
                  </div>
                )}
              </div>
              {slide.description && (
                <p className="text-[8px] sm:text-[11px] text-[#0B1E43] font-medium leading-snug line-clamp-3">
                  {slide.description}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {slide.primaryBtnText && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[8px] sm:text-[10px] font-bold text-white bg-[#62751D]">
                    <span>{slide.primaryBtnText}</span>
                    <span>→</span>
                  </span>
                )}
                {slide.secondaryBtnText && (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[8px] sm:text-[10px] font-bold text-[#0A1C3E] bg-white border border-[#0A1C3E]">
                    {slide.secondaryBtnText}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {isCustom && theme === 'dark-overlay' && (
        <div className="absolute inset-0 z-20 flex items-center bg-gradient-to-r from-[#0C1D3F]/90 via-[#0C1D3F]/65 to-transparent">
          <div className="w-full pl-5 sm:pl-9 pr-4">
            <div className="max-w-[60%] sm:max-w-[46%] space-y-1.5 sm:space-y-2.5">
              {slide.eyebrow && (
                <div className="flex items-center gap-1.5">
                  <span className="w-6 h-[2.5px] bg-[#CAD182] rounded-full shrink-0" />
                  <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.15em] text-[#CAD182] truncate">
                    {slide.eyebrow}
                  </span>
                </div>
              )}
              <div className="space-y-0 tracking-[-0.03em] leading-[0.96]">
                {slide.headingLine1 && (
                  <div className="text-base sm:text-2xl md:text-3xl font-black text-white">
                    {slide.headingLine1}
                  </div>
                )}
                {slide.headingLine2 && (
                  <div className="text-base sm:text-2xl md:text-3xl font-black text-[#CAD182]">
                    {slide.headingLine2}
                  </div>
                )}
              </div>
              {slide.description && (
                <p className="text-[8px] sm:text-[11px] text-slate-100 font-medium leading-snug line-clamp-3">
                  {slide.description}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {slide.primaryBtnText && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[8px] sm:text-[10px] font-bold text-[#0C1D3F] bg-[#CAD182]">
                    <span>{slide.primaryBtnText}</span>
                    <span>→</span>
                  </span>
                )}
                {slide.secondaryBtnText && (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[8px] sm:text-[10px] font-bold text-white bg-white/10 border border-white/40">
                    {slide.secondaryBtnText}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const SliderManager = ({ slides, onReload, showToast, openModalAutomatically, clearAutoModal }) => {
  const [isModalOpen, setIsModalOpen] = useState(Boolean(openModalAutomatically));
  const [editingSlide, setEditingSlide] = useState(null);
  const [form, setForm] = useState(emptySlideForm);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [saving, setSaving] = useState(false);
  const [previewSlide, setPreviewSlide] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  React.useEffect(() => {
    if (openModalAutomatically) {
      handleOpenCreate();
      if (clearAutoModal) clearAutoModal();
    }
  }, [openModalAutomatically]);

  const handleOpenCreate = () => {
    setEditingSlide(null);
    setForm(emptySlideForm);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (slide) => {
    setEditingSlide(slide);
    setForm({
      type: slide.type || 'custom',
      theme: slide.theme || (slide.id === 'celebrating-bright-futures' ? 'light-olive' : 'navy-gold'),
      eyebrow: slide.eyebrow || '',
      headingLine1: slide.headingLine1 || '',
      headingLine2: slide.headingLine2 || '',
      title: slide.title || '',
      description: slide.description || '',
      primaryBtnText: slide.primaryBtnText || '',
      primaryBtnLink: slide.primaryBtnLink || '',
      secondaryBtnText: slide.secondaryBtnText || '',
      secondaryBtnLink: slide.secondaryBtnLink || '',
      image: slide.image || '',
      isActive: slide.isActive !== false
    });
    setIsModalOpen(true);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploading(true);
      setUploadProgress(10);
      const res = await uploadFileToServer(file, 'slides', setUploadProgress);
      setForm((prev) => ({
        ...prev,
        image: res.url,
        title: prev.title || file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ')
      }));
      showToast(`Slide image uploaded & optimized (${res.sizeFormatted})`, 'success');
    } catch (err) {
      showToast(err.message || 'Image upload failed', 'error');
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleSaveSlide = async (e) => {
    e.preventDefault();
    if (!form.image) {
      showToast('Please upload or provide a slide background image.', 'error');
      return;
    }

    const payload = {
      ...form,
      title:
        form.title.trim() ||
        `${form.headingLine1} ${form.headingLine2}`.trim() ||
        'Government College Dera Bassi Slide'
    };

    try {
      setSaving(true);
      if (editingSlide) {
        await apiRequest(`/api/admin/slides/${encodeURIComponent(editingSlide.id)}`, {
          method: 'PUT',
          body: JSON.stringify(payload)
        });
        showToast('Slide updated and published to live website!', 'success');
      } else {
        await apiRequest('/api/admin/slides', {
          method: 'POST',
          body: JSON.stringify(payload)
        });
        showToast('New homepage slide created and published!', 'success');
      }
      setIsModalOpen(false);
      await onReload();
    } catch (err) {
      showToast(err.message || 'Failed to save slide', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (slide) => {
    try {
      const nextState = slide.isActive === false;
      await apiRequest(`/api/admin/slides/${encodeURIComponent(slide.id)}`, {
        method: 'PUT',
        body: JSON.stringify({ isActive: nextState })
      });
      showToast(
        nextState ? `Slide "${slide.title}" enabled on homepage.` : `Slide "${slide.title}" hidden from homepage.`,
        'success'
      );
      await onReload();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleMoveSlide = async (index, direction) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= slides.length) return;
    const reordered = [...slides];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(newIndex, 0, moved);

    try {
      await apiRequest('/api/admin/slides/reorder', {
        method: 'POST',
        body: JSON.stringify({ orderedIds: reordered.map((s) => s.id) })
      });
      showToast('Homepage slider display order updated!', 'success');
      await onReload();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await apiRequest(`/api/admin/slides/${encodeURIComponent(deleteTarget.id)}`, {
        method: 'DELETE'
      });
      showToast(`Deleted slide "${deleteTarget.title}"`, 'success');
      setDeleteTarget(null);
      await onReload();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#CAD182]/25 px-3 py-1 rounded-full mb-2">
            <Sparkles size={12} />
            <span>Module 1 • Hero Carousel</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#0C1D3F]">
            Homepage Slider Management
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Add, edit, reorder, preview, or toggle visibility of main homepage slides. Changes reflect immediately on the live website.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center justify-center gap-2 bg-[#0C1D3F] hover:bg-[#162B5B] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all shrink-0 cursor-pointer"
        >
          <Plus size={16} className="text-[#CAD182]" />
          <span>Add New Slide</span>
        </button>
      </div>

      {/* Slides List */}
      <div className="space-y-4">
        {slides.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 border border-slate-200 text-center">
            <ImageIcon size={40} className="text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-700">No Homepage Slides Found</h3>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Click "Add New Slide" to upload your first campus banner image.
            </p>
            <button
              onClick={handleOpenCreate}
              className="bg-[#CAD182] text-[#0C1D3F] font-bold text-xs px-4 py-2.5 rounded-xl"
            >
              + Add First Slide
            </button>
          </div>
        ) : (
          slides.map((slide, index) => {
            const isActive = slide.isActive !== false;
            return (
              <div
                key={slide.id}
                className={`bg-white rounded-2xl p-4 sm:p-5 border transition-all shadow-2xs hover:shadow-md ${
                  isActive ? 'border-slate-200' : 'border-slate-200 bg-slate-50/70 opacity-75'
                }`}
              >
                <div className="flex flex-col lg:flex-row items-start lg:items-center gap-5">
                  {/* Order Controls */}
                  <div className="flex lg:flex-col items-center gap-1.5 shrink-0">
                    <span className="w-8 h-8 rounded-lg bg-[#0C1D3F] text-[#CAD182] font-black text-xs flex items-center justify-center shadow-2xs">
                      #{index + 1}
                    </span>
                    <div className="flex lg:flex-col gap-1">
                      <button
                        type="button"
                        disabled={index === 0}
                        onClick={() => handleMoveSlide(index, -1)}
                        title="Move Slide Up"
                        className="p-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-[#CAD182]/30 disabled:opacity-30 text-slate-700 cursor-pointer"
                      >
                        <ArrowUp size={13} />
                      </button>
                      <button
                        type="button"
                        disabled={index === slides.length - 1}
                        onClick={() => handleMoveSlide(index, 1)}
                        title="Move Slide Down"
                        className="p-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-[#CAD182]/30 disabled:opacity-30 text-slate-700 cursor-pointer"
                      >
                        <ArrowDown size={13} />
                      </button>
                    </div>
                  </div>

                  {/* Slide Thumbnail Preview */}
                  <div
                    onClick={() => setPreviewSlide(slide)}
                    className="w-full sm:w-64 aspect-[2.45/1] rounded-xl overflow-hidden bg-slate-900 border border-slate-200 shrink-0 relative group cursor-pointer"
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-white/95 text-[#0C1D3F] text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                        <Eye size={12} /> Preview Slide
                      </span>
                    </div>
                  </div>

                  {/* Slide Info */}
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          isActive
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {isActive ? '● Active on Homepage' : '○ Disabled / Hidden'}
                      </span>

                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F7F8F0] text-[#5C6225] border border-[#D6DC9F]">
                        {slide.type === 'custom' ? 'Rich Text + Buttons Overlay' : 'Pure Banner Image'}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[#0C1D3F] truncate">
                      {slide.headingLine1 || slide.headingLine2
                        ? `${slide.headingLine1} ${slide.headingLine2}`.trim()
                        : slide.title}
                    </h3>

                    {slide.description && (
                      <p className="text-xs text-slate-600 line-clamp-2 max-w-2xl">
                        {slide.description}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 pt-1">
                      <span className="font-mono truncate max-w-xs">{slide.image}</span>
                      {slide.primaryBtnText && (
                        <span className="text-[#0C1D3F] font-semibold bg-slate-100 px-2 py-0.5 rounded">
                          CTA 1: {slide.primaryBtnText} ({slide.primaryBtnLink})
                        </span>
                      )}
                      {slide.secondaryBtnText && (
                        <span className="text-[#0C1D3F] font-semibold bg-slate-100 px-2 py-0.5 rounded">
                          CTA 2: {slide.secondaryBtnText} ({slide.secondaryBtnLink})
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0 w-full lg:w-auto justify-end border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-100">
                    <button
                      type="button"
                      onClick={() => setPreviewSlide(slide)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
                    >
                      <Eye size={14} />
                      <span>Preview</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleActive(slide)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200'
                          : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200'
                      }`}
                    >
                      {isActive ? <EyeOff size={14} /> : <Eye size={14} />}
                      <span>{isActive ? 'Disable' : 'Enable'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenEdit(slide)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b5bd65] transition-colors cursor-pointer"
                    >
                      <Edit3 size={14} />
                      <span>Edit</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeleteTarget(slide)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors cursor-pointer"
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

      {/* ADD / EDIT SLIDE MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="sticky top-0 z-30 bg-[#0C1D3F] text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#CAD182]">
              <div>
                <h3 className="text-lg font-black">
                  {editingSlide ? 'Edit Homepage Slide' : 'Create New Homepage Slide'}
                </h3>
                <p className="text-xs text-slate-300">
                  Configure background image, overlay typography, action buttons, and live preview.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveSlide} className="p-6 space-y-6">
              {/* LIVE INTERACTIVE PREVIEW */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-black uppercase tracking-wider text-[#0C1D3F]">
                    Live Homepage Slide Preview (2.45 : 1 Aspect Ratio)
                  </label>
                  <span className="text-[11px] text-slate-500">
                    Updates in real-time as you type
                  </span>
                </div>
                <SlideLivePreview slide={form} />
              </div>

              {/* IMAGE UPLOAD SECTION */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  1. Slide Background Image *
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <label className="inline-flex items-center justify-center gap-2 bg-[#0C1D3F] hover:bg-[#162B5B] text-white font-bold text-xs px-4 py-3 rounded-xl cursor-pointer shrink-0 shadow-xs">
                    <Upload size={15} className="text-[#CAD182]" />
                    <span>{uploading ? `Optimizing & Uploading (${uploadProgress}%)` : 'Upload New Image'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleFileUpload}
                      disabled={uploading}
                      className="hidden"
                    />
                  </label>
                  <input
                    type="text"
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    placeholder="Or paste image path e.g. /images/slides/annual-convocation-ceremony.webp"
                    className="flex-1 px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#0C1D3F]"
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
              </div>

              {/* SLIDE LAYOUT MODE & THEME */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    2. Slide Display Mode
                  </label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-[#0C1D3F]"
                  >
                    <option value="custom">Rich Text + CTA Buttons Overlay</option>
                    <option value="image">Pure Visual Banner (No Text Overlay)</option>
                  </select>
                </div>

                {form.type === 'custom' && (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Overlay Style Theme
                    </label>
                    <select
                      value={form.theme}
                      onChange={(e) => setForm({ ...form, theme: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-[#0C1D3F]"
                    >
                      <option value="navy-gold">Convocation Navy & Gold (Dark Left Panel)</option>
                      <option value="light-olive">Sunny Campus Navy & Olive (White Left Fade)</option>
                      <option value="dark-overlay">Full Dark Gradient Overlay (Universal Photo)</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Visibility Status
                  </label>
                  <select
                    value={form.isActive ? 'active' : 'disabled'}
                    onChange={(e) => setForm({ ...form, isActive: e.target.value === 'active' })}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-[#0C1D3F]"
                  >
                    <option value="active">Active (Visible on Homepage)</option>
                    <option value="disabled">Disabled (Hidden Draft)</option>
                  </select>
                </div>
              </div>

              {/* SLIDE TEXT & BUTTON FIELDS */}
              {form.type === 'custom' ? (
                <div className="space-y-4 border-t border-slate-200 pt-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Top Eyebrow Label
                      </label>
                      <input
                        type="text"
                        value={form.eyebrow}
                        onChange={(e) => setForm({ ...form, eyebrow: e.target.value })}
                        placeholder="e.g. ANNUAL CONVOCATION"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Heading Line 1
                      </label>
                      <input
                        type="text"
                        value={form.headingLine1}
                        onChange={(e) => setForm({ ...form, headingLine1: e.target.value })}
                        placeholder="e.g. Honouring"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Heading Line 2 (Accent)
                      </label>
                      <input
                        type="text"
                        value={form.headingLine2}
                        onChange={(e) => setForm({ ...form, headingLine2: e.target.value })}
                        placeholder="e.g. Our Graduates"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Subtitle / Description Paragraph
                    </label>
                    <textarea
                      rows={2}
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      placeholder="Short inspiring summary displayed below the main heading..."
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                      <div className="text-xs font-extrabold uppercase text-[#0C1D3F]">
                        Primary Action Button
                      </div>
                      <input
                        type="text"
                        value={form.primaryBtnText}
                        onChange={(e) => setForm({ ...form, primaryBtnText: e.target.value })}
                        placeholder="Button Text (e.g. Explore Campus Life)"
                        className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-lg"
                      />
                      <input
                        type="text"
                        value={form.primaryBtnLink}
                        onChange={(e) => setForm({ ...form, primaryBtnLink: e.target.value })}
                        placeholder="Button Link (e.g. #academics or /courses)"
                        className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-lg"
                      />
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                      <div className="text-xs font-extrabold uppercase text-[#0C1D3F]">
                        Secondary Action Button
                      </div>
                      <input
                        type="text"
                        value={form.secondaryBtnText}
                        onChange={(e) => setForm({ ...form, secondaryBtnText: e.target.value })}
                        placeholder="Button Text (e.g. College History)"
                        className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-lg"
                      />
                      <input
                        type="text"
                        value={form.secondaryBtnLink}
                        onChange={(e) => setForm({ ...form, secondaryBtnLink: e.target.value })}
                        placeholder="Button Link (e.g. /about/history)"
                        className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-lg"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-200 pt-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Slide Alt Title (Accessibility & SEO)
                    </label>
                    <input
                      type="text"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      placeholder="e.g. Government College Dera Bassi Campus"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Optional Click-Through URL
                    </label>
                    <input
                      type="text"
                      value={form.primaryBtnLink}
                      onChange={(e) => setForm({ ...form, primaryBtnLink: e.target.value })}
                      placeholder="e.g. https://admission.punjab.gov.in (optional)"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>
                </div>
              )}

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b5bd65] shadow-md cursor-pointer"
                >
                  <CheckCircle2 size={16} />
                  <span>{saving ? 'Saving...' : editingSlide ? 'Publish Slide Updates' : 'Publish New Slide'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* STANDALONE PREVIEW MODAL */}
      {previewSlide && (
        <div
          onClick={() => setPreviewSlide(null)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-5xl w-full p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#5C6225] bg-[#CAD182]/30 px-2.5 py-0.5 rounded-full">
                  Exact Homepage Rendering Preview
                </span>
                <h3 className="text-lg font-black text-[#0C1D3F] mt-1">{previewSlide.title}</h3>
              </div>
              <button
                onClick={() => setPreviewSlide(null)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <SlideLivePreview slide={previewSlide} />
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200 text-center">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 size={22} />
            </div>
            <h3 className="text-lg font-black text-[#0C1D3F]">Delete Homepage Slide?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Are you sure you want to permanently remove <strong>"{deleteTarget.title}"</strong> from the homepage slider? Tip: You can also click "Disable" to hide it temporarily.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-700 cursor-pointer"
              >
                Yes, Delete Slide
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SliderManager;
