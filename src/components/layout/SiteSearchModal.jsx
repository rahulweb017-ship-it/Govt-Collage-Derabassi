import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  ArrowRight,
  ExternalLink,
  Download,
  FileText,
  Sparkles,
  BookOpen,
  Building2,
  Users,
  GraduationCap,
  Bell,
  Compass,
  CornerDownLeft
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import {
  staticSearchItems,
  SEARCH_CATEGORIES,
  POPULAR_SEARCHES
} from '../../data/searchIndex';

const categoryIconMap = {
  Academics: BookOpen,
  Departments: GraduationCap,
  'Clubs & Cells': Users,
  Facilities: Building2,
  'Student Services': Sparkles,
  'Notices & PDFs': Bell,
  Portals: Compass
};

function highlightMatch(text, query) {
  if (!query || !query.trim() || !text) return text;
  const tokens = query
    .trim()
    .split(/\s+/)
    .filter((t) => t.length >= 2)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (tokens.length === 0) return text;
  const regex = new RegExp(`(${tokens.join('|')})`, 'gi');
  const parts = String(text).split(regex);
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <mark
        key={idx}
        className="bg-[#CAD182]/55 text-[#0C1D3F] font-bold rounded px-0.5"
      >
        {part}
      </mark>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export default function SiteSearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const navigate = useNavigate();
  const { notices = [], studentNotices = [], prospectuses = [] } = useCms();

  // Merge static site pages with live CMS notices, student notices & prospectuses
  const allItems = useMemo(() => {
    const dynamicStudentNotices = studentNotices.map((n, idx) => ({
      id: `cms-student-notice-${n.id || idx}`,
      title: n.headline,
      category: 'Notices & PDFs',
      href: n.documentUrl || n.link || '/#student-notices',
      isExternal: Boolean(n.link && n.link.startsWith('http') && !n.documentUrl),
      isDownload: Boolean(n.documentUrl),
      description: n.supportingText || `Student Notice${n.date ? ` • ${n.date}` : ''}`,
      keywords: `student notice circular ${n.badgeText || ''} ${n.documentName || ''} ${n.date || ''}`
    }));

    const dynamicNotices = notices.map((n, idx) => ({
      id: `cms-notice-${n.id || idx}`,
      title: n.title,
      category: 'Notices & PDFs',
      href: n.link || '/',
      isExternal: Boolean(n.link && n.link.startsWith('http')),
      isDownload: Boolean(n.link && n.link.toLowerCase().endsWith('.pdf')),
      description: n.description || `Published notice${n.date ? ` • ${n.date}` : ''}`,
      keywords: `notice announcement news circular ${n.category || ''} ${n.date || ''}`
    }));

    const dynamicProspectuses = prospectuses.map((p, idx) => ({
      id: `cms-prospectus-${p.id || idx}`,
      title: `${p.title}${p.isLatest ? ' (Latest)' : ''}`,
      category: 'Notices & PDFs',
      href: p.file,
      isDownload: true,
      description: `Official college prospectus PDF${p.size ? ` (${p.size})` : ''} — courses, admission rules & fee details.`,
      keywords: `prospectus pdf download admission ${p.title}`
    }));

    return [...staticSearchItems, ...dynamicStudentNotices, ...dynamicProspectuses, ...dynamicNotices];
  }, [notices, studentNotices, prospectuses]);

  // Rank & filter search results
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const tokens = q.split(/\s+/).filter(Boolean);

    const scored = allItems
      .map((item) => {
        if (!q) {
          return { item, score: 1 };
        }
        const title = (item.title || '').toLowerCase();
        const desc = (item.description || '').toLowerCase();
        const kw = (item.keywords || '').toLowerCase();
        const cat = (item.category || '').toLowerCase();
        const combined = `${title} ${desc} ${kw} ${cat}`;

        // Every typed word must match somewhere
        const allTokensMatch = tokens.every((t) => combined.includes(t));
        if (!allTokensMatch) return null;

        let score = 0;
        if (title === q) score += 100;
        if (title.startsWith(q)) score += 60;
        if (title.includes(q)) score += 40;
        tokens.forEach((t) => {
          if (title.includes(t)) score += 20;
          if (kw.includes(t)) score += 12;
          if (desc.includes(t)) score += 6;
          if (cat.includes(t)) score += 5;
        });

        return { item, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.item);

    return scored;
  }, [allItems, query]);

  const filteredResults = useMemo(() => {
    if (activeCategory === 'All') return results;
    return results.filter((r) => r.category === activeCategory);
  }, [results, activeCategory]);

  // Category counts for current query
  const categoryCounts = useMemo(() => {
    const counts = { All: results.length };
    results.forEach((r) => {
      counts[r.category] = (counts[r.category] || 0) + 1;
    });
    return counts;
  }, [results]);

  // Reset & focus on open
  useEffect(() => {
    if (isOpen) {
      setSelectedIndex(0);
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 40);
      document.body.style.overflow = 'hidden';
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = '';
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, activeCategory]);

  const handleSelect = (item) => {
    if (!item) return;
    onClose();
    setQuery('');
    setActiveCategory('All');

    if (item.isDownload || item.isExternal || item.href.startsWith('http')) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
      return;
    }

    if (item.href === '/#contact' || item.href === '#contact') {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
        setTimeout(() => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }, 250);
      }
      return;
    }

    navigate(item.href);
  };

  // Keyboard navigation inside modal
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredResults.length > 0 ? (prev + 1) % filteredResults.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredResults.length > 0
            ? (prev - 1 + filteredResults.length) % filteredResults.length
            : 0
        );
      } else if (e.key === 'Enter' && filteredResults[selectedIndex]) {
        e.preventDefault();
        handleSelect(filteredResults[selectedIndex]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredResults, selectedIndex]);

  // Keep active row scrolled into view
  useEffect(() => {
    const activeEl = listRef.current?.querySelector(`[data-search-idx="${selectedIndex}"]`);
    if (activeEl) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);

  if (!isOpen) return null;

  const displayedResults = query.trim()
    ? filteredResults
    : filteredResults.slice(0, 12);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-[#0C1D3F]/70 backdrop-blur-sm px-3 sm:px-6 pt-14 sm:pt-20 pb-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search Government College Dera Bassi website"
    >
      <div
        className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[82vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Search Input Header */}
        <div className="bg-[#0C1D3F] px-4 sm:px-6 py-4 border-b-2 border-[#CAD182]">
          <div className="flex items-center gap-3 bg-white rounded-2xl px-4 py-2.5 shadow-inner">
            <Search size={20} className="text-[#5C6225] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses, departments, library, scholarships, committees, PDFs..."
              className="w-full bg-transparent text-sm sm:text-base text-[#0C1D3F] placeholder-slate-400 focus:outline-none font-medium"
              aria-label="Search website"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                className="p-1 rounded-full text-slate-400 hover:text-[#0C1D3F] hover:bg-slate-100 transition-colors"
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="hidden sm:inline-flex items-center px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors shrink-0"
            >
              ESC
            </button>
            <button
              type="button"
              onClick={onClose}
              className="sm:hidden p-1.5 rounded-xl bg-slate-100 text-[#0C1D3F]"
              aria-label="Close search"
            >
              <X size={18} />
            </button>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 mt-3 overflow-x-auto pb-0.5 scrollbar-none">
            {SEARCH_CATEGORIES.map((cat) => {
              const count = categoryCounts[cat] || 0;
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                    isSelected
                      ? 'bg-[#CAD182] text-[#0C1D3F] shadow-xs'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isSelected
                        ? 'bg-[#0C1D3F]/15 text-[#0C1D3F]'
                        : 'bg-white/10 text-slate-300'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Popular Searches (shown when query is empty) */}
        {!query.trim() && (
          <div className="px-4 sm:px-6 py-3 bg-[#FAF9F5] border-b border-slate-200/80">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#5C6225] mb-2">
              Popular Searches
            </div>
            <div className="flex flex-wrap gap-1.5">
              {POPULAR_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setQuery(term);
                    setActiveCategory('All');
                    inputRef.current?.focus();
                  }}
                  className="text-xs font-semibold text-[#0C1D3F] bg-white hover:bg-[#CAD182]/30 border border-slate-200 hover:border-[#b1ba61] px-3 py-1 rounded-full transition-colors cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results List */}
        <div
          ref={listRef}
          className="overflow-y-auto divide-y divide-slate-100 flex-1 bg-white"
        >
          {displayedResults.length > 0 ? (
            <>
              <div className="px-4 sm:px-6 py-2 bg-slate-50/80 text-[11px] font-bold text-slate-500 flex items-center justify-between">
                <span>
                  {query.trim()
                    ? `Showing ${filteredResults.length} result${filteredResults.length === 1 ? '' : 's'} for "${query.trim()}"`
                    : `Quick Directory (${filteredResults.length} indexed items)`}
                </span>
                <span className="hidden sm:inline text-slate-400">
                  ↑↓ to navigate • Enter to open
                </span>
              </div>

              {displayedResults.map((item, idx) => {
                const Icon = item.isDownload
                  ? FileText
                  : categoryIconMap[item.category] || Compass;
                const isHighlighted = idx === selectedIndex;

                return (
                  <button
                    key={item.id}
                    data-search-idx={idx}
                    type="button"
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => handleSelect(item)}
                    className={`w-full text-left px-4 sm:px-6 py-3.5 flex items-start gap-3.5 transition-colors cursor-pointer ${
                      isHighlighted ? 'bg-[#F7F8F0]' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isHighlighted
                          ? 'bg-[#0C1D3F] text-[#CAD182]'
                          : 'bg-[#FAF9F5] border border-slate-200 text-[#5C6225]'
                      }`}
                    >
                      <Icon size={17} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-[#0C1D3F] leading-snug">
                          {highlightMatch(item.title, query)}
                        </span>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          {item.category}
                        </span>
                        {item.isDownload && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <Download size={10} /> PDF
                          </span>
                        )}
                        {item.isExternal && !item.isDownload && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                            <ExternalLink size={10} /> Portal
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                        {highlightMatch(item.description, query)}
                      </p>
                    </div>

                    <div className="shrink-0 self-center text-slate-400">
                      {item.isExternal || item.isDownload ? (
                        <ExternalLink
                          size={15}
                          className={isHighlighted ? 'text-[#0C1D3F]' : ''}
                        />
                      ) : (
                        <ArrowRight
                          size={15}
                          className={
                            isHighlighted
                              ? 'text-[#0C1D3F] translate-x-0.5 transition-transform'
                              : ''
                          }
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </>
          ) : (
            <div className="py-14 px-6 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FAF9F5] border border-slate-200 text-slate-400 flex items-center justify-center mx-auto">
                <Search size={22} />
              </div>
              <p className="text-sm font-bold text-[#0C1D3F]">
                No matches found for &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Try searching for a course (B.Com, BCA, B.Sc., M.Com), department, facility (Library, Wi-Fi, Auditorium), club (NSS, NCC, SVEEP, IIC), or official document (Prospectus, Calendar, RTI).
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('All');
                  inputRef.current?.focus();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b1ba61] px-4 py-2 rounded-xl transition-colors cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 sm:px-6 py-2.5 bg-[#FAF9F5] border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
          <span className="font-semibold text-[#0C1D3F]">
            Government College, Dera Bassi • Quick Search
          </span>
          <div className="hidden sm:flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <CornerDownLeft size={12} /> Select
            </span>
            <span>Shortcut: Ctrl + K</span>
          </div>
        </div>
      </div>
    </div>
  );
}
