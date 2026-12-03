import React, { useState, useMemo, useEffect } from 'react';
import {
  Plus,
  Upload,
  Image as ImageIcon,
  Newspaper,
  Search,
  Edit3,
  Trash2,
  ArrowLeft,
  ArrowRight,
  Eye,
  X,
  CheckCircle2,
  FolderOpen
} from 'lucide-react';
import { apiRequest, uploadFileToServer } from '../../../utils/adminApi';

const photoCategories = [
  'NAAC Peer Team & Dignitaries',
  'Cultural & Youth Festival',
  'Annual Convocation',
  'Alumni & Campus Development',
  'Teej & Heritage Celebrations',
  'NSS & Social Outreach',
  'Workshops & National Days',
  'Blood Donation & Health Camps',
  'Academic & Lab Activities',
  'Sports & Awareness Rallies',
  'Talent Hunt & Seminars'
];

const newsNewspapers = [
  'The Tribune / Punjabi Tribune',
  'Dainik Bhaskar / Jagbani',
  'Amar Ujala',
  'Punjab Kesari',
  'Rozana Spokesman',
  'Dainik Jagran',
  'Regional Press'
];

const emptySingleForm = {
  galleryType: 'photo',
  src: '',
  fileName: '',
  title: '',
  category: photoCategories[0],
  row: 1,
  date: new Date().toISOString().slice(0, 10),
  dateLabel: 'Press Coverage',
  description: ''
};

const GalleryManager = ({ gallery, onReload, showToast, openModalAutomatically, clearAutoModal }) => {
  const [activeSubTab, setActiveSubTab] = useState('photo'); // 'photo' | 'news'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 12;

  // Single "Add New Image" Modal State
  const [isSingleAddOpen, setIsSingleAddOpen] = useState(false);
  const [singleForm, setSingleForm] = useState(emptySingleForm);
  const [savingSingle, setSavingSingle] = useState(false);

  // Multi-Upload Modal State
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [batchType, setBatchType] = useState('photo');
  const [batchCategory, setBatchCategory] = useState(photoCategories[0]);
  const [batchRow, setBatchRow] = useState(1);
  const [batchDate, setBatchDate] = useState(new Date().toISOString().slice(0, 10));
  const [batchDateLabel, setBatchDateLabel] = useState('Press Coverage');
  const [batchDescription, setBatchDescription] = useState('');
  const [uploadedBatchItems, setUploadedBatchItems] = useState([]);
  const [uploadingFiles, setUploadingFiles] = useState(false);
  const [uploadStatusText, setUploadStatusText] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [savingBatch, setSavingBatch] = useState(false);

  // Edit Single Item Modal
  const [editingItem, setEditingItem] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);

  // Preview & Delete
  const [lightboxItem, setLightboxItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    if (openModalAutomatically) {
      handleOpenMultiUpload(activeSubTab);
      if (clearAutoModal) clearAutoModal();
    }
  }, [openModalAutomatically]);

  const itemsByType = useMemo(() => {
    return (gallery || []).filter((g) => (g.galleryType || 'photo') === activeSubTab);
  }, [gallery, activeSubTab]);

  const categoriesList = useMemo(() => {
    const set = new Set(itemsByType.map((i) => i.category).filter(Boolean));
    return ['ALL', ...Array.from(set)];
  }, [itemsByType]);

  const filteredItems = useMemo(() => {
    return itemsByType.filter((item) => {
      const matchesCat = selectedCategory === 'ALL' || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        (item.title || '').toLowerCase().includes(q) ||
        (item.category || '').toLowerCase().includes(q) ||
        (item.description || '').toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [itemsByType, selectedCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const paginatedItems = filteredItems.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSubTabChange = (type) => {
    setActiveSubTab(type);
    setSelectedCategory('ALL');
    setCurrentPage(1);
  };

  // Open Single "Add New Image" Modal
  const handleOpenSingleAdd = (type = activeSubTab) => {
    setSingleForm({
      ...emptySingleForm,
      galleryType: type,
      category: type === 'news' ? newsNewspapers[0] : photoCategories[0],
      date: new Date().toISOString().slice(0, 10)
    });
    setIsSingleAddOpen(true);
  };

  const handleSingleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploadingFiles(true);
      setUploadProgress(15);
      const res = await uploadFileToServer(file, 'gallery', setUploadProgress);
      const cleanTitle = file.name
        .replace(/\.[^/.]+$/, '')
        .replace(/[-_]/g, ' ')
        .replace(/\b\w/g, (l) => l.toUpperCase());

      setSingleForm((prev) => ({
        ...prev,
        src: res.url,
        fileName: res.fileName,
        title: prev.title || cleanTitle
      }));
      showToast(`Image uploaded & optimized (${res.sizeFormatted})`, 'success');
    } catch (err) {
      showToast(err.message || 'Image upload failed', 'error');
    } finally {
      setUploadingFiles(false);
      setUploadProgress(0);
    }
  };

  const handleSaveSingleAdd = async (e) => {
    e.preventDefault();
    if (!singleForm.src) {
      showToast('Please upload an image file or provide an image URL.', 'error');
      return;
    }

    try {
      setSavingSingle(true);
      await apiRequest('/api/admin/gallery', {
        method: 'POST',
        body: JSON.stringify({
          items: [
            {
              ...singleForm,
              title: singleForm.title.trim() || 'Campus Event Highlight',
              description:
                singleForm.description.trim() ||
                `${singleForm.category} — Government College Dera Bassi official archive.`
            }
          ]
        })
      });
      showToast('New image added and published to gallery!', 'success');
      setIsSingleAddOpen(false);
      setActiveSubTab(singleForm.galleryType);
      setCurrentPage(1);
      await onReload();
    } catch (err) {
      showToast(err.message || 'Failed to add image', 'error');
    } finally {
      setSavingSingle(false);
    }
  };

  // Open Multi-Image Upload Modal
  const handleOpenMultiUpload = (type = activeSubTab) => {
    setBatchType(type);
    setBatchCategory(type === 'news' ? newsNewspapers[0] : photoCategories[0]);
    setBatchRow(1);
    setBatchDate(new Date().toISOString().slice(0, 10));
    setBatchDateLabel('Press Coverage');
    setBatchDescription('');
    setUploadedBatchItems([]);
    setIsUploadModalOpen(true);
  };

  const handleMultiFileSelect = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploadingFiles(true);
    const newlyUploaded = [];

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        setUploadStatusText(`Optimizing & uploading image ${i + 1} of ${files.length}: ${file.name}`);
        const res = await uploadFileToServer(file, 'gallery', (p) => {
          const overall = Math.round(((i + p / 100) / files.length) * 100);
          setUploadProgress(overall);
        });

        const cleanTitle = file.name
          .replace(/\.[^/.]+$/, '')
          .replace(/[-_]/g, ' ')
          .replace(/\b\w/g, (l) => l.toUpperCase());

        newlyUploaded.push({
          src: res.url,
          fileName: res.fileName,
          sizeFormatted: res.sizeFormatted,
          title: cleanTitle
        });
      }

      setUploadedBatchItems((prev) => [...prev, ...newlyUploaded]);
      showToast(`Successfully uploaded and optimized ${newlyUploaded.length} image(s)!`, 'success');
    } catch (err) {
      showToast(err.message || 'Error uploading images', 'error');
    } finally {
      setUploadingFiles(false);
      setUploadStatusText('');
      setUploadProgress(0);
    }
  };

  const handlePublishBatch = async (e) => {
    e.preventDefault();
    if (uploadedBatchItems.length === 0) {
      showToast('Please select and upload at least one image first.', 'error');
      return;
    }

    try {
      setSavingBatch(true);
      const itemsPayload = uploadedBatchItems.map((u) => ({
        galleryType: batchType,
        src: u.src,
        fileName: u.fileName,
        title: u.title || 'Campus Event Highlight',
        category: batchCategory,
        row: Number(batchRow) || 1,
        date: batchDate,
        dateLabel: batchDateLabel || batchCategory,
        description:
          batchDescription ||
          `${batchCategory} — Government College Dera Bassi official archive.`
      }));

      await apiRequest('/api/admin/gallery', {
        method: 'POST',
        body: JSON.stringify({ items: itemsPayload })
      });

      showToast(
        `Published ${itemsPayload.length} new image(s) to ${
          batchType === 'news' ? 'News Gallery' : 'Photo Gallery'
        }!`,
        'success'
      );
      setIsUploadModalOpen(false);
      setActiveSubTab(batchType);
      setCurrentPage(1);
      await onReload();
    } catch (err) {
      showToast(err.message || 'Failed to save gallery items', 'error');
    } finally {
      setSavingBatch(false);
    }
  };

  const handleSaveEditItem = async (e) => {
    e.preventDefault();
    if (!editingItem) return;
    try {
      setSavingEdit(true);
      await apiRequest(`/api/admin/gallery/${encodeURIComponent(editingItem.id)}`, {
        method: 'PUT',
        body: JSON.stringify(editingItem)
      });
      showToast('Gallery image details updated!', 'success');
      setEditingItem(null);
      await onReload();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSavingEdit(false);
    }
  };

  const handleReplaceSingleImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !editingItem) return;
    try {
      setUploadingFiles(true);
      const res = await uploadFileToServer(file, 'gallery', setUploadProgress);
      setEditingItem((prev) => ({
        ...prev,
        src: res.url,
        fileName: res.fileName
      }));
      showToast(`Image replaced (${res.sizeFormatted})`, 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setUploadingFiles(false);
      setUploadProgress(0);
    }
  };

  const handleMoveItem = async (itemId, direction) => {
    const fullList = [...itemsByType];
    const idx = fullList.findIndex((i) => i.id === itemId);
    const swapIdx = idx + direction;
    if (idx === -1 || swapIdx < 0 || swapIdx >= fullList.length) return;

    const [moved] = fullList.splice(idx, 1);
    fullList.splice(swapIdx, 0, moved);

    const otherTypeItems = (gallery || []).filter((g) => (g.galleryType || 'photo') !== activeSubTab);
    const combinedIds = [...fullList.map((i) => i.id), ...otherTypeItems.map((i) => i.id)];

    try {
      await apiRequest('/api/admin/gallery/reorder', {
        method: 'POST',
        body: JSON.stringify({ orderedIds: combinedIds })
      });
      showToast('Gallery display order updated!', 'success');
      await onReload();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await apiRequest(`/api/admin/gallery/${encodeURIComponent(deleteTarget.id)}`, {
        method: 'DELETE'
      });
      showToast(`Deleted "${deleteTarget.title}" from gallery.`, 'success');
      setDeleteTarget(null);
      await onReload();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const photoCount = (gallery || []).filter((g) => (g.galleryType || 'photo') === 'photo').length;
  const newsCount = (gallery || []).filter((g) => g.galleryType === 'news').length;

  return (
    <div className="space-y-6">
      {/* Header Card with Two Action Buttons: "+ Add New Images" & "Upload Multiple Images" */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#CAD182]/25 px-3 py-1 rounded-full mb-2">
            <ImageIcon size={12} />
            <span>Module 2 • Media & Press Archive</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#0C1D3F]">
            Gallery Management (Photo & News Gallery)
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Add new images, upload multiple photos at once, organize into Photo Gallery or News Gallery, and control display sequence.
          </p>
        </div>

        {/* Action Buttons Group */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleOpenSingleAdd(activeSubTab)}
            className="inline-flex items-center justify-center gap-2 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-sm transition-all cursor-pointer"
          >
            <Plus size={16} />
            <span>Add New Images</span>
          </button>

          <button
            type="button"
            onClick={() => handleOpenMultiUpload(activeSubTab)}
            className="inline-flex items-center justify-center gap-2 bg-[#0C1D3F] hover:bg-[#162B5B] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all cursor-pointer"
          >
            <Upload size={16} className="text-[#CAD182]" />
            <span>Upload Multiple Images</span>
          </button>
        </div>
      </div>

      {/* Sub-Tabs + Search + Category Filter Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-2xs flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        {/* Sub-Tabs */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-100 p-1.5 rounded-xl self-start">
          <button
            type="button"
            onClick={() => handleSubTabChange('photo')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'photo'
                ? 'bg-[#0C1D3F] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#0C1D3F]'
            }`}
          >
            <ImageIcon size={14} className={activeSubTab === 'photo' ? 'text-[#CAD182]' : ''} />
            <span>Photo Gallery ({photoCount})</span>
          </button>

          <button
            type="button"
            onClick={() => handleSubTabChange('news')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'news'
                ? 'bg-[#0C1D3F] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#0C1D3F]'
            }`}
          >
            <Newspaper size={14} className={activeSubTab === 'news' ? 'text-[#CAD182]' : ''} />
            <span>News Gallery ({newsCount})</span>
          </button>
        </div>

        {/* Search & Category Filter */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1 max-w-2xl">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder={`Search ${activeSubTab === 'news' ? 'newspaper clippings' : 'campus photos'}...`}
              className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-[#0C1D3F]"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3.5 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-700 font-semibold focus:outline-none focus:border-[#0C1D3F]"
          >
            {categoriesList.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'ALL' ? 'All Categories / Albums' : cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Gallery Grid */}
      {paginatedItems.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 border border-slate-200 text-center">
          <FolderOpen size={40} className="text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-700">No Matching Gallery Items</h3>
          <p className="text-xs text-slate-500 mt-1 mb-4">
            Try clearing your search filter or upload new images to this gallery.
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => handleOpenSingleAdd(activeSubTab)}
              className="bg-[#CAD182] text-[#0C1D3F] font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer"
            >
              + Add New Images
            </button>
            <button
              onClick={() => handleOpenMultiUpload(activeSubTab)}
              className="bg-[#0C1D3F] text-white font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer"
            >
              Upload Multiple Images
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {paginatedItems.map((item) => {
            const globalIdx = itemsByType.findIndex((i) => i.id === item.id);
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col group"
              >
                {/* Image Thumbnail */}
                <div
                  onClick={() => setLightboxItem(item)}
                  className="aspect-[4/3] bg-slate-900 relative overflow-hidden cursor-pointer"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2.5 left-2.5 bg-[#0C1D3F]/85 backdrop-blur-xs text-[#CAD182] text-[10px] font-black px-2.5 py-0.5 rounded-full">
                    #{globalIdx + 1} {item.row ? `• Row ${item.row}` : ''}
                  </div>
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-[#0C1D3F] text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow">
                      <Eye size={13} /> View Full Image
                    </span>
                  </div>
                </div>

                {/* Card Details */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-2 py-0.5 rounded border border-[#D6DC9F] truncate">
                        {item.category || 'Campus Event'}
                      </span>
                      {item.date && (
                        <span className="text-[10px] text-slate-400 font-medium shrink-0">
                          {item.date}
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-bold text-[#0C1D3F] line-clamp-1" title={item.title}>
                      {item.title}
                    </h4>
                    {item.description && (
                      <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                        {item.description}
                      </p>
                    )}
                  </div>

                  {/* Card Actions */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-1">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={globalIdx <= 0}
                        onClick={() => handleMoveItem(item.id, -1)}
                        title="Move Earlier"
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-[#CAD182]/40 disabled:opacity-30 text-slate-700 cursor-pointer"
                      >
                        <ArrowLeft size={13} />
                      </button>
                      <button
                        type="button"
                        disabled={globalIdx >= itemsByType.length - 1}
                        onClick={() => handleMoveItem(item.id, 1)}
                        title="Move Later"
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-[#CAD182]/40 disabled:opacity-30 text-slate-700 cursor-pointer"
                      >
                        <ArrowRight size={13} />
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEditingItem({ ...item })}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0C1D3F] bg-[#CAD182]/50 hover:bg-[#CAD182] transition-colors cursor-pointer"
                      >
                        <Edit3 size={12} />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        className="p-1.5 rounded-lg text-red-600 bg-red-50 hover:bg-red-100 transition-colors cursor-pointer"
                        title="Delete Image"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="bg-white rounded-2xl px-5 py-3.5 border border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500 font-medium">
            Showing page <strong>{currentPage}</strong> of <strong>{totalPages}</strong> ({filteredItems.length} total items)
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 hover:bg-slate-200 disabled:opacity-40 cursor-pointer"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#0C1D3F] text-white disabled:opacity-40 cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* =================================================================
          SINGLE "ADD NEW IMAGES" MODAL (WITH SWITCH TO MULTI-UPLOAD BUTTON)
      ================================================================= */}
      {isSingleAddOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="sticky top-0 z-20 bg-[#0C1D3F] text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#CAD182]">
              <div>
                <h3 className="text-lg font-black">Add New Image to Gallery</h3>
                <p className="text-xs text-slate-300">
                  Upload a new photo or newspaper clipping with complete details.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsSingleAddOpen(false);
                    handleOpenMultiUpload(singleForm.galleryType);
                  }}
                  className="bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] text-[11px] font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                >
                  + Batch Multi-Upload
                </button>
                <button
                  onClick={() => setIsSingleAddOpen(false)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <form onSubmit={handleSaveSingleAdd} className="p-6 space-y-4">
              {/* Image Preview & Upload */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                {singleForm.src ? (
                  <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
                    <img
                      src={singleForm.src}
                      alt="Preview"
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="aspect-[16/7] rounded-xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400">
                    <ImageIcon size={28} className="mb-1" />
                    <span className="text-xs font-semibold">No image selected yet</span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <label className="inline-flex items-center justify-center gap-2 bg-[#0C1D3F] hover:bg-[#162B5B] text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer shrink-0">
                    <Upload size={14} className="text-[#CAD182]" />
                    <span>{uploadingFiles ? `Uploading (${uploadProgress}%)` : 'Choose Image File'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleSingleFileUpload}
                      disabled={uploadingFiles}
                      className="hidden"
                    />
                  </label>
                  <input
                    type="text"
                    value={singleForm.src}
                    onChange={(e) => setSingleForm({ ...singleForm, src: e.target.value })}
                    placeholder="Or paste image URL / path..."
                    className="flex-1 px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Image Title *
                </label>
                <input
                  type="text"
                  required
                  value={singleForm.title}
                  onChange={(e) => setSingleForm({ ...singleForm, title: e.target.value })}
                  placeholder="e.g. Annual Convocation Ceremony Highlights"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Gallery Section
                  </label>
                  <select
                    value={singleForm.galleryType}
                    onChange={(e) => {
                      const nextType = e.target.value;
                      setSingleForm({
                        ...singleForm,
                        galleryType: nextType,
                        category: nextType === 'news' ? newsNewspapers[0] : photoCategories[0]
                      });
                    }}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                  >
                    <option value="photo">Photo Gallery</option>
                    <option value="news">News Gallery (Press Clipping)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    {singleForm.galleryType === 'news' ? 'Newspaper Name' : 'Album Category'}
                  </label>
                  <input
                    type="text"
                    list="single-gallery-categories"
                    value={singleForm.category}
                    onChange={(e) => setSingleForm({ ...singleForm, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                  />
                  <datalist id="single-gallery-categories">
                    {(singleForm.galleryType === 'news' ? newsNewspapers : photoCategories).map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    value={singleForm.date}
                    onChange={(e) => setSingleForm({ ...singleForm, date: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>

                {singleForm.galleryType === 'photo' ? (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Carousel Row (1–11)
                    </label>
                    <select
                      value={singleForm.row}
                      onChange={(e) => setSingleForm({ ...singleForm, row: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((r) => (
                        <option key={r} value={r}>
                          Row #{r}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Section / Tag Label
                    </label>
                    <input
                      type="text"
                      value={singleForm.dateLabel}
                      onChange={(e) => setSingleForm({ ...singleForm, dateLabel: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Description / Caption
                </label>
                <textarea
                  rows={2}
                  value={singleForm.description}
                  onChange={(e) => setSingleForm({ ...singleForm, description: e.target.value })}
                  placeholder="Optional caption or press clipping summary..."
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsSingleAddOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingSingle || uploadingFiles}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b5bd65] shadow cursor-pointer"
                >
                  <CheckCircle2 size={15} />
                  <span>{savingSingle ? 'Publishing...' : 'Publish Image'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MULTI-IMAGE UPLOAD MODAL */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="sticky top-0 z-20 bg-[#0C1D3F] text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#CAD182]">
              <div>
                <h3 className="text-lg font-black">Multi-Image Gallery Upload</h3>
                <p className="text-xs text-slate-300">
                  Select one or multiple images at once. Images are automatically optimized before saving.
                </p>
              </div>
              <button
                onClick={() => setIsUploadModalOpen(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handlePublishBatch} className="p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Target Gallery
                  </label>
                  <select
                    value={batchType}
                    onChange={(e) => {
                      const nextType = e.target.value;
                      setBatchType(nextType);
                      setBatchCategory(nextType === 'news' ? newsNewspapers[0] : photoCategories[0]);
                    }}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                  >
                    <option value="photo">Photo Gallery (Campus Events)</option>
                    <option value="news">News Gallery (Press Clippings)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    {batchType === 'news' ? 'Newspaper / Publication' : 'Album Category'}
                  </label>
                  <input
                    type="text"
                    list="gallery-categories-datalist"
                    value={batchCategory}
                    onChange={(e) => setBatchCategory(e.target.value)}
                    placeholder="Select or type category..."
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                  />
                  <datalist id="gallery-categories-datalist">
                    {(batchType === 'news' ? newsNewspapers : photoCategories).map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>

                {batchType === 'photo' ? (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Carousel Row (1–11)
                    </label>
                    <select
                      value={batchRow}
                      onChange={(e) => setBatchRow(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((r) => (
                        <option key={r} value={r}>
                          Row #{r}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Section / Tag Label
                    </label>
                    <input
                      type="text"
                      value={batchDateLabel}
                      onChange={(e) => setBatchDateLabel(e.target.value)}
                      placeholder="e.g. Press Coverage / Sports"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Event / Publication Date
                  </label>
                  <input
                    type="date"
                    value={batchDate}
                    onChange={(e) => setBatchDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Default Description / Caption
                  </label>
                  <input
                    type="text"
                    value={batchDescription}
                    onChange={(e) => setBatchDescription(e.target.value)}
                    placeholder="Optional caption applied to uploaded images..."
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              {/* Dropzone */}
              <div className="border-2 border-dashed border-[#0C1D3F]/30 bg-[#F7F8F0]/60 rounded-2xl p-6 text-center">
                <Upload size={28} className="text-[#5C6225] mx-auto mb-2" />
                <p className="text-sm font-bold text-[#0C1D3F]">
                  Select Multiple Images from Your Computer
                </p>
                <p className="text-xs text-slate-500 mt-1 mb-4">
                  Supports JPG, PNG, WEBP. Large DSLR photos are automatically compressed and optimized.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <label className="inline-flex items-center gap-2 bg-[#0C1D3F] hover:bg-[#162B5B] text-white text-xs font-bold px-5 py-3 rounded-xl cursor-pointer shadow">
                    <Plus size={15} className="text-[#CAD182]" />
                    <span>{uploadingFiles ? 'Uploading & Optimizing...' : 'Choose Image Files'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={handleMultiFileSelect}
                      disabled={uploadingFiles}
                      className="hidden"
                    />
                  </label>

                  <button
                    type="button"
                    onClick={() =>
                      setUploadedBatchItems((prev) => [
                        ...prev,
                        {
                          src: '',
                          fileName: 'custom-image.jpg',
                          sizeFormatted: 'URL',
                          title: `Campus Highlight #${prev.length + 1}`
                        }
                      ])
                    }
                    className="inline-flex items-center gap-1.5 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] text-xs font-bold px-4 py-3 rounded-xl cursor-pointer shadow-2xs"
                  >
                    <Plus size={14} />
                    <span>Add New Image by URL</span>
                  </button>
                </div>

                {uploadingFiles && (
                  <div className="mt-4 max-w-md mx-auto space-y-1.5">
                    <div className="text-xs font-semibold text-[#0C1D3F]">{uploadStatusText}</div>
                    <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#62751D] transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Uploaded Previews List */}
              {uploadedBatchItems.length > 0 && (
                <div className="space-y-2.5">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#0C1D3F]">
                    Ready to Publish ({uploadedBatchItems.length} Image{uploadedBatchItems.length > 1 ? 's' : ''}) — Customize Titles Below:
                  </div>
                  <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
                    {uploadedBatchItems.map((u, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200"
                      >
                        {u.src ? (
                          <img
                            src={u.src}
                            alt={u.title}
                            className="w-16 h-12 rounded-lg object-cover shrink-0 border border-slate-200"
                          />
                        ) : (
                          <div className="w-16 h-12 rounded-lg bg-slate-200 flex items-center justify-center shrink-0">
                            <ImageIcon size={16} className="text-slate-500" />
                          </div>
                        )}
                        <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={u.title}
                            onChange={(e) => {
                              const next = [...uploadedBatchItems];
                              next[idx].title = e.target.value;
                              setUploadedBatchItems(next);
                            }}
                            placeholder="Image title..."
                            className="w-full px-3 py-1.5 text-xs font-semibold bg-white border border-slate-300 rounded-lg"
                          />
                          {u.sizeFormatted === 'URL' && (
                            <input
                              type="text"
                              value={u.src}
                              onChange={(e) => {
                                const next = [...uploadedBatchItems];
                                next[idx].src = e.target.value;
                                setUploadedBatchItems(next);
                              }}
                              placeholder="Paste image URL (/images/...)"
                              className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                            />
                          )}
                        </div>
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded shrink-0">
                          {u.sizeFormatted}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setUploadedBatchItems(uploadedBatchItems.filter((_, i) => i !== idx))
                          }
                          className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingBatch || uploadingFiles || uploadedBatchItems.length === 0}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b5bd65] disabled:opacity-50 shadow-md cursor-pointer"
                >
                  <CheckCircle2 size={16} />
                  <span>
                    {savingBatch
                      ? 'Publishing...'
                      : `Publish ${uploadedBatchItems.length} Image(s) to Gallery`}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT SINGLE GALLERY ITEM MODAL */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 space-y-5 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-lg font-black text-[#0C1D3F]">Edit Gallery Image Details</h3>
              <button
                onClick={() => setEditingItem(null)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSaveEditItem} className="space-y-4">
              <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-2xl border border-slate-200">
                <img
                  src={editingItem.src}
                  alt={editingItem.title}
                  className="w-28 h-20 object-cover rounded-xl border border-slate-200 shrink-0"
                />
                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-700">Replace Image File</div>
                  <label className="inline-flex items-center gap-1.5 bg-[#0C1D3F] text-white text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer">
                    <Upload size={13} className="text-[#CAD182]" />
                    <span>{uploadingFiles ? 'Uploading...' : 'Upload Replacement'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleReplaceSingleImage}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Image Title *
                </label>
                <input
                  type="text"
                  required
                  value={editingItem.title || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Gallery Section
                  </label>
                  <select
                    value={editingItem.galleryType || 'photo'}
                    onChange={(e) => setEditingItem({ ...editingItem, galleryType: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                  >
                    <option value="photo">Photo Gallery</option>
                    <option value="news">News Gallery</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    {editingItem.galleryType === 'news' ? 'Newspaper Name' : 'Album Category'}
                  </label>
                  <input
                    type="text"
                    value={editingItem.category || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    value={editingItem.date || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, date: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>

                {editingItem.galleryType === 'photo' ? (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Carousel Row (1–11)
                    </label>
                    <select
                      value={editingItem.row || 1}
                      onChange={(e) => setEditingItem({ ...editingItem, row: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((r) => (
                        <option key={r} value={r}>
                          Row #{r}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Badge Tag Label
                    </label>
                    <input
                      type="text"
                      value={editingItem.dateLabel || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, dateLabel: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Description / Summary
                </label>
                <textarea
                  rows={3}
                  value={editingItem.description || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="px-5 py-2 rounded-xl text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b5bd65] cursor-pointer"
                >
                  {savingEdit ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* LIGHTBOX PREVIEW MODAL */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl"
          >
            <div className="bg-slate-900 max-h-[70vh] flex items-center justify-center relative">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.title}
                className="max-h-[70vh] w-auto object-contain"
              />
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white hover:bg-black cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-5 flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#CAD182]/30 px-2.5 py-0.5 rounded-full">
                  {lightboxItem.category}
                </span>
                <h4 className="text-base font-black text-[#0C1D3F] mt-1">{lightboxItem.title}</h4>
                {lightboxItem.description && (
                  <p className="text-xs text-slate-600 mt-1">{lightboxItem.description}</p>
                )}
              </div>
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
            <h3 className="text-lg font-black text-[#0C1D3F]">Delete Gallery Image?</h3>
            <p className="text-xs text-slate-600">
              Remove <strong>"{deleteTarget.title}"</strong> from the {deleteTarget.galleryType === 'news' ? 'News Gallery' : 'Photo Gallery'}?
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

export default GalleryManager;
