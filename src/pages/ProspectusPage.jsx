import React, { useState } from 'react';
import {
  Download,
  Home,
  Search,
  ExternalLink,
  CheckCircle,
  BookOpen
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCms } from '../context/CmsContext';

const ProspectusPage = () => {
  const { prospectuses } = useCms();
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = (prospectuses || []).filter(
    (item) =>
      (item.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.year || '').includes(searchTerm)
  );

  return (
    <div className="min-h-screen bg-[#F8F9FA] pt-8 sm:pt-12 pb-24 font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center space-x-2 text-xs text-slate-500 mb-6">
          <Link to="/" className="hover:text-[#b1ba61] flex items-center gap-1 font-medium">
            <Home size={13} />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="text-[#b1ba61] font-bold">Prospectus</span>
        </div>

        {/* Header Title Section */}
        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#b1ba61]/10 text-[#b1ba61] rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                <BookOpen size={13} />
                <span>Official College Brochures</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
                College Prospectus
              </h1>
              <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
                Download official prospectuses of Government College, Dera Bassi containing admission criteria, course structures, fee frameworks, and statutory academic guidelines.
              </p>
            </div>

            {/* Quick Search */}
            <div className="w-full md:w-72 shrink-0">
              <div className="relative">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by year..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-[#b1ba61] focus:ring-1 focus:ring-[#b1ba61] transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Prospectus List */}
        <div className="space-y-3 mb-12">
          {filtered.map((item) => (
            <div
              key={item.id || item.year}
              className="bg-[#F8F9FA] hover:bg-white border border-slate-200/80 rounded-lg px-6 py-4.5 flex items-center justify-between transition-all duration-200 shadow-2xs hover:shadow-sm group"
            >
              {/* Left Side: Title */}
              <div className="flex items-center space-x-3.5 min-w-0">
                <span className="text-slate-800 font-bold text-base sm:text-[17px] tracking-tight">
                  {item.title}
                </span>
                {item.isLatest && (
                  <span className="bg-emerald-600 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded shadow-2xs tracking-wider">
                    Latest
                  </span>
                )}
                {item.size && (
                  <span className="hidden sm:inline-block text-xs text-slate-400 font-medium">
                    ({item.size})
                  </span>
                )}
              </div>

              {/* Right Side: Preview & Download Buttons */}
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={item.file}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-[#0C1D3F] px-2.5 py-1 rounded hover:bg-slate-100 transition-colors"
                >
                  <span>Preview</span>
                  <ExternalLink size={12} />
                </a>
                <a
                  href={item.file}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#4D7C0F] hover:text-[#365314] font-bold text-sm sm:text-base flex items-center gap-1.5 px-3 py-1 rounded hover:bg-emerald-50/60 transition-colors"
                >
                  <span>Download</span>
                  <Download size={15} className="transition-transform group-hover:translate-y-0.5" />
                </a>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="bg-white rounded-xl p-10 text-center border border-slate-200 text-slate-500">
              No prospectus found matching "{searchTerm}".
            </div>
          )}
        </div>

        {/* Additional Admission Information Box */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 border border-amber-200">
              <CheckCircle size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                Important Information for Prospective Students
              </h3>
              <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                Candidates applying for Undergraduate and Postgraduate programmes must refer to the latest Prospectus for admission eligibility, subject combinations, reservation policies, and merit calculations set by Department of Higher Education (DHE) Punjab and Punjabi University, Patiala.
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold">
                <a
                  href="https://admission.punjab.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#b1ba61] hover:underline"
                >
                  <span>Centralized Punjab Admission Portal</span>
                  <ExternalLink size={12} />
                </a>
                <span className="text-slate-300">|</span>
                <Link to="/students/anti-ragging" className="text-slate-700 hover:text-[#b1ba61]">
                  Anti-Ragging & Sexual Harassment Cell
                </Link>
                <span className="text-slate-300">|</span>
                <Link to="/about/calendar" className="text-slate-700 hover:text-[#b1ba61]">
                  Academic Calendar 2026–27
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProspectusPage;
