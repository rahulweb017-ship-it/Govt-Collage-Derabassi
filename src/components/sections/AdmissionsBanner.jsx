import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BellRing,
  Calendar,
  FileText,
  FileImage,
  FileSpreadsheet,
  File,
  Download,
  ExternalLink,
  ArrowRight,
  X,
  Eye,
  GraduationCap,
  Pin
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';

function getDocBadge(notice) {
  const type = (notice.documentType || '').toLowerCase();
  const url = (notice.documentUrl || '').toLowerCase();
  const name = (notice.documentName || '').toLowerCase();
  const combined = `${type} ${url} ${name}`;

  if (type === 'image' || /\.(jpg|jpeg|png|webp|gif|jfif)(\?|$)/i.test(combined)) {
    return {
      kind: 'image',
      label: 'View Image',
      extBadge: 'IMG',
      Icon: FileImage,
      cls: 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100'
    };
  }
  if (type === 'pdf' || /\.pdf(\?|$)/i.test(combined)) {
    return {
      kind: 'pdf',
      label: 'PDF Document',
      extBadge: 'PDF',
      Icon: FileText,
      cls: 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100'
    };
  }
  if (type === 'word' || /\.(doc|docx)(\?|$)/i.test(combined)) {
    return {
      kind: 'word',
      label: 'Word Doc',
      extBadge: 'WORD',
      Icon: FileText,
      cls: 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100'
    };
  }
  if (type === 'excel' || /\.(xls|xlsx|csv)(\?|$)/i.test(combined)) {
    return {
      kind: 'excel',
      label: 'Excel Sheet',
      extBadge: 'XLS',
      Icon: FileSpreadsheet,
      cls: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
    };
  }
  return {
    kind: 'document',
    label: 'Attachment',
    extBadge: 'DOC',
    Icon: File,
    cls: 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
  };
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  } catch {
    return dateStr;
  }
}

const AdmissionsBanner = () => {
  const { studentNotices = [] } = useCms();
  const [activeNotice, setActiveNotice] = useState(null);

  const todayStr = new Date().toISOString().slice(0, 10);
  const liveStudentNotices = studentNotices.filter(
    (n) => n.status !== 'draft' && (!n.expiryDate || n.expiryDate >= todayStr)
  );

  return (
    <section id="admissions" className="bg-ivory-100 py-6 sm:py-8">
      <div className="section-container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {/* LEFT SIDE (50%): ADMISSIONS OPEN */}
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#CAD182]/70 relative overflow-hidden shadow-sm flex flex-col justify-between lg:h-[305px]">
            {/* Decorative Corner */}
            <div className="absolute top-0 right-0 w-28 h-28 bg-[#F7F8F0] rounded-bl-full opacity-75 pointer-events-none" />

            <div className="relative z-10 space-y-3">
              <div className="inline-flex items-center gap-1.5 bg-[#F7F8F0] text-[#5C6225] border border-[#D6DC9F] px-3 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-widest">
                <GraduationCap size={13} />
                <span>Admissions Open</span>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight leading-tight">
                  Session 2026–27
                </h2>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Centralized merit-based admissions affiliated to Punjabi University, Patiala (NEP 2020 framework).
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {['B.A.', 'B.Com', 'B.Com (Hons)', 'B.Sc.', 'BCA', 'M.Com'].map((prog) => (
                  <span
                    key={prog}
                    className="bg-[#F4F6FA] text-[#0C1D3F] border border-slate-200/80 text-[11px] px-2.5 py-1 rounded-full font-bold"
                  >
                    {prog}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-4 pt-3.5 border-t border-slate-100 space-y-2">
              <a
                href="https://admission.punjab.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#CAD182] hover:bg-[#B5BD67] text-[#0C1D3F] font-black text-xs sm:text-sm rounded-xl px-5 py-2.5 transition-colors shadow-sm"
              >
                <span>Start Your Application</span>
                <ArrowRight size={15} />
              </a>

              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-500 font-medium">Via Punjab Govt. Portal</span>
                <Link
                  to="/students/admission-rules"
                  className="font-bold text-[#0C1D3F] hover:text-[#5C6225] transition-colors"
                >
                  Admission Rules &rarr;
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE (50%): STUDENT NOTICES (HIGHLIGHTED RED BADGE) */}
          <div
            id="student-notices"
            className="bg-white rounded-2xl border-2 border-red-200/90 shadow-sm overflow-hidden flex flex-col lg:h-[305px]"
          >
            {/* Highlighted Red-Badge Single-Row Header Strip */}
            <div className="bg-gradient-to-r from-[#0C1D3F] via-[#132956] to-[#0C1D3F] px-4 sm:px-5 py-3 border-b-2 border-red-600 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="inline-flex items-center gap-1.5 bg-red-600 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                  <BellRing size={11} />
                  <span>Student Notices</span>
                </span>
                <h2 className="text-xs sm:text-sm font-black text-white tracking-tight truncate">
                  Important Circulars &amp; Updates
                </h2>
              </div>

              <span className="text-[10px] font-bold text-red-100 bg-red-600/35 border border-red-400/40 px-2.5 py-0.5 rounded-full shrink-0 whitespace-nowrap">
                {liveStudentNotices.length} Live
              </span>
            </div>

            {/* Scrollable Notices List */}
            <div className="divide-y divide-slate-100 max-h-[225px] lg:max-h-none overflow-y-auto flex-1 bg-white">
              {liveStudentNotices.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500">
                  No active student notices at the moment. Check back soon for official circulars.
                </div>
              ) : (
                liveStudentNotices.map((notice) => {
                  const doc = notice.documentUrl ? getDocBadge(notice) : null;
                  const DocIcon = doc?.Icon;

                  return (
                    <div
                      key={notice.id}
                      className={`px-4 py-2.5 sm:px-5 sm:py-3 hover:bg-red-50/35 transition-colors ${
                        notice.isPinned ? 'bg-red-50/20' : ''
                      }`}
                    >
                      <div className="min-w-0 space-y-1">
                        {/* Red Badge + Date Row */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center bg-red-600 text-white text-[9.5px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
                            {notice.badgeText || 'NEW'}
                          </span>
                          {notice.isPinned && (
                            <span className="inline-flex items-center gap-0.5 text-[9.5px] font-bold text-red-700 bg-red-50 border border-red-200 px-1.5 py-0.5 rounded-full">
                              <Pin size={8} /> Pinned
                            </span>
                          )}
                          {notice.date && (
                            <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-slate-500">
                              <Calendar size={10} className="text-red-500" />
                              {formatDate(notice.date)}
                            </span>
                          )}
                        </div>

                        {/* Headline */}
                        <button
                          type="button"
                          onClick={() => setActiveNotice(notice)}
                          className="text-left block group cursor-pointer"
                        >
                          <h3 className="text-xs sm:text-[13.5px] font-black text-[#0C1D3F] group-hover:text-red-700 transition-colors leading-snug">
                            {notice.headline}
                          </h3>
                        </button>

                        {/* Supporting Text */}
                        {notice.supportingText && (
                          <p className="text-[11px] text-slate-600 leading-snug line-clamp-1">
                            {notice.supportingText}
                          </p>
                        )}

                        {/* Action Chips: Document (JPG/PNG/PDF/Word) + Link + Details */}
                        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                          {notice.documentUrl && doc && (
                            <a
                              href={notice.documentUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1 text-[10.5px] font-bold px-2 py-0.5 rounded-md border transition-colors ${doc.cls}`}
                            >
                              <DocIcon size={11} />
                              <span>{doc.extBadge}</span>
                              <span className="max-w-[140px] truncate hidden sm:inline">
                                {notice.documentName || doc.label}
                              </span>
                              <Download size={10} />
                            </a>
                          )}

                          {notice.link &&
                            (notice.link.startsWith('http') ? (
                              <a
                                href={notice.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#0C1D3F] bg-slate-100 hover:bg-slate-200 px-2 py-0.5 rounded-md transition-colors"
                              >
                                <span>Open Link</span>
                                <ExternalLink size={10} />
                              </a>
                            ) : (
                              <Link
                                to={notice.link}
                                className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#0C1D3F] bg-slate-100 hover:bg-slate-200 px-2 py-0.5 rounded-md transition-colors"
                              >
                                <span>View Page</span>
                                <ArrowRight size={10} />
                              </Link>
                            ))}

                          <button
                            type="button"
                            onClick={() => setActiveNotice(notice)}
                            className="inline-flex items-center gap-1 text-[10.5px] font-bold text-red-700 hover:text-red-800 px-1.5 py-0.5 rounded-md hover:bg-red-50 transition-colors cursor-pointer"
                          >
                            <Eye size={10} />
                            <span>Details</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Strip */}
            <div className="px-4 sm:px-5 py-2 bg-[#FAF9F5] border-t border-slate-200/80 flex items-center justify-between text-[10.5px] text-slate-600">
              <span className="font-semibold truncate">
                Official Notice Board • Updated by College Admin
              </span>
              <Link
                to="/academics/calendar"
                className="font-bold text-red-700 hover:text-red-800 whitespace-nowrap ml-2"
              >
                Academic Calendar &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* STUDENT NOTICE DETAIL & ATTACHMENT PREVIEW MODAL */}
      {activeNotice && (
        <div
          onClick={() => setActiveNotice(null)}
          className="fixed inset-0 z-[100] bg-[#0C1D3F]/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col"
          >
            <div className="bg-[#0C1D3F] px-6 py-4 border-b-2 border-red-600 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="bg-red-600 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full">
                  {activeNotice.badgeText || 'NEW'}
                </span>
                <span className="text-xs font-bold text-slate-200">
                  Student Notice {activeNotice.date ? `• ${formatDate(activeNotice.date)}` : ''}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveNotice(null)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                aria-label="Close notice details"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto">
              <h3 className="text-lg sm:text-xl font-black text-[#0C1D3F] leading-snug">
                {activeNotice.headline}
              </h3>

              {activeNotice.supportingText && (
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {activeNotice.supportingText}
                </p>
              )}

              {/* Inline Image Preview if JPG/PNG/WEBP */}
              {activeNotice.documentUrl && getDocBadge(activeNotice).kind === 'image' && (
                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
                  <img
                    src={activeNotice.documentUrl}
                    alt={activeNotice.headline}
                    className="w-full max-h-[420px] object-contain mx-auto"
                  />
                </div>
              )}

              {/* Download / Open Controls */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {activeNotice.documentUrl && (
                  <a
                    href={activeNotice.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download={getDocBadge(activeNotice).kind === 'word' || getDocBadge(activeNotice).kind === 'excel'}
                    className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-sm transition-colors"
                  >
                    <Download size={14} />
                    <span>
                      Open / Download {activeNotice.documentName || getDocBadge(activeNotice).label}
                      {activeNotice.documentSize ? ` (${activeNotice.documentSize})` : ''}
                    </span>
                  </a>
                )}

                {activeNotice.link &&
                  (activeNotice.link.startsWith('http') ? (
                    <a
                      href={activeNotice.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#0C1D3F] hover:bg-[#162B5B] text-[#CAD182] text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
                    >
                      <span>Open Official Link</span>
                      <ExternalLink size={13} />
                    </a>
                  ) : (
                    <Link
                      to={activeNotice.link}
                      onClick={() => setActiveNotice(null)}
                      className="inline-flex items-center gap-1.5 bg-[#0C1D3F] hover:bg-[#162B5B] text-[#CAD182] text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
                    >
                      <span>Go to Page</span>
                      <ArrowRight size={13} />
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AdmissionsBanner;
