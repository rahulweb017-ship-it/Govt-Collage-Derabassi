import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCms } from '../../context/CmsContext';
import { 
  Menu, 
  X, 
  ChevronDown, 
  ExternalLink,
  Download,
  FileText,
  ChevronRight,
  Search
} from 'lucide-react';
import SiteSearchModal from './SiteSearchModal';

// Quick Navigation items for top utility bar (All uppercase like bottom bar menu)
const quickNavLinks = [
  { label: 'RUSA / PM-USHA', href: '/rusa-pm-usha' },
  { label: 'IQAC / NAAC', href: '/about/naac-report' },
  { label: 'AISHE', href: '/aishe' },
  { label: 'NCC', href: '/ncc' },
  { label: 'SCHOLARSHIPS', href: '/scholarships' },
  { label: 'PLACEMENT', href: '/placement' },
  { label: 'RTI', href: '/rti' },
  { label: 'ADMIN', href: '/admin' }
];

const navItems = [
  { label: 'HOME', href: '/', hasChevron: false },
  
  // 1. ABOUT US (3 sub-items)
  { 
    label: 'ABOUT US', 
    href: '/about/history',
    hasChevron: true,
    children: [
      { label: 'College History', href: '/about/history' },
      { label: 'College Shabad', href: '/about/college-shabad' },
      { label: "Principal's Message", href: '/about/principal-message' },
      { label: 'Vision & Mission', href: '/about/vision-mission' }
    ]
  },

  // 2. ACADEMICS (6 sub-items)
  { 
    label: 'ACADEMICS', 
    href: '/academics/departments-faculty',
    hasChevron: true,
    children: [
      { label: 'Departments & Faculty', href: '/academics/departments-faculty' },
      { label: 'Courses Offered', href: '/academics/courses-offered' },
      { label: 'Academic Calendar', href: '/academics/calendar' },
      { 
        label: 'Latest Syllabus', 
        href: '#',
        hasSubmenu: true,
        subChildren: [
          { label: 'For Punjabi University Patiala Courses', href: 'https://punjabiuniversity.ac.in/indexSyllabi.aspx', isExternal: true },
          { label: 'For Jagat Guru Nanak Dev PSOU Patiala Courses', href: 'https://psou.ac.in/admission/admission_coursess/skill-building-stc', isExternal: true }
        ]
      },
      { label: 'NEP Guidelines', href: '/academics/nep-guidelines' },
      { label: 'College Committees', href: '/academics/college-committees' }

    ]
  },

  // 3. STUDENTS (New dropdown menu with 4 sub-items requested)
  { 
    label: 'STUDENTS', 
    href: '/students/admission-rules',
    hasChevron: true,
    children: [
      { label: 'Admission', href: 'https://admission.punjab.gov.in', isExternal: true },
      { label: 'Admission Rules', href: '/students/admission-rules' },
      { label: 'Scholarships & Financial Aid', href: '/scholarships' },
      { label: 'Alumni', href: '/students/alumni' },
      { label: 'Placement Cell', href: '/placement' },
      { label: 'Anti-Ragging Portal', href: 'https://www.antiragging.in', isExternal: true },
      { label: 'Anti-Ragging & Sexual Harassment Cell', href: '/students/anti-ragging' }
    ]
  },

  // 4. EXAMINATIONS (Official Punjabi University Examination Portals)
  { 
    label: 'EXAMINATIONS', 
    href: 'https://pupexamination.ac.in/',
    hasChevron: true,
    children: [
      { label: 'Date Sheets', href: 'https://ds19.pupexamination.ac.in/uploaddatesheet/view-datesheet.php', isExternal: true },
      { label: 'Results', href: 'https://results.pupexamination.ac.in/t8/results/results.php', isExternal: true },
      { label: 'Examination Form', href: 'https://pupexamination.ac.in/', isExternal: true },
      { label: 'Admit Card Download', href: 'https://pupexamination.ac.in/Login.aspx?Type=PRINTFORM', isExternal: true }
    ]
  },

  // 5. INFRASTRUCTURE (New dropdown menu with 3 sub-items requested)
  { 
    label: 'INFRASTRUCTURE', 
    href: '/infrastructure/physical',
    hasChevron: true,
    children: [
      { label: 'Library Infrastructure', href: '/infrastructure/library' },
      { label: 'IT Facilities', href: '/infrastructure/it-facilities' },
      { label: 'Physical Infrastructure', href: '/infrastructure/physical' }
    ]
  },

  // Preserved institutional sections
  { 
    label: 'EXTRA CURRICULAR', 
    href: '/extra-curricular/nss',
    hasChevron: true,
    children: [
      { label: 'NSS — National Service Scheme', href: '/extra-curricular/nss' },
      { label: 'SVEEP — Systematic Voters’ Education', href: '/extra-curricular/sveep' },
      { label: 'Youth Club', href: '/extra-curricular/youth-club' },
      { label: 'Legal Literacy Club', href: '/extra-curricular/legal-literacy-club' },
      { label: 'Red Ribbon Club', href: '/extra-curricular/red-ribbon-club' },
      { label: 'ECO Club', href: '/extra-curricular/eco-club' },
      { label: 'Yudh Nashian Virudh', href: '/extra-curricular/yudh-nashian-virudh' },
      { label: 'IIC Cell — Institutional Innovation Council', href: '/extra-curricular/iic-cell' },
      { label: 'R&D Cell — Research & Development', href: '/extra-curricular/rd-cell' }
    ]
  },
  { 
    label: 'GALLERY', 
    href: '/gallery', 
    hasChevron: true,
    children: [
      { label: 'Photo Gallery', href: '/gallery' },
      { label: 'News Gallery', href: '/gallery/news' }
    ]
  },
  { label: 'CONTACT US', href: '#contact', hasChevron: false },

  // PROSPECTUS (Always highlighted with white background, placed as last option after CONTACT US)
  { 
    label: 'PROSPECTUS', 
    href: '/prospectus',
    hasChevron: true,
    isWhiteHighlight: true,
    children: [
      { label: 'Prospectus 2026-27', href: '/images/prospectus/Prospectus-GCDB-2026-27.pdf', isDownload: true, size: '3.3 MB', isLatest: true },
      { label: 'Prospectus 2025-26', href: '/images/prospectus/Prospectus%202025-26.pdf', isDownload: true, size: '2.9 MB' },
      { label: 'Prospectus 2024-25', href: '/images/prospectus/Prospectus%202024-25.pdf', isDownload: true, size: '2.5 MB' },
      { label: 'Prospectus 2023-24', href: '/images/prospectus/Prospectus%202023-24.pdf', isDownload: true, size: '2.5 MB' },
      { label: 'Prospectus 2022-23', href: '/images/prospectus/PROSPECTUS%202022-23%20GCDeraBassi.pdf', isDownload: true, size: '4.4 MB' },
      { label: 'Prospectus 2021-22', href: '/images/prospectus/Prospectus%202021-22%20Govt%20College%20Dera%20Bassi.pdf', isDownload: true, size: '8.5 MB' },
      { label: 'Prospectus 2020-21', href: '/images/prospectus/Prospectus2020-21.pdf', isDownload: true, size: '57.1 MB' }
    ]
  }
];

const Navbar = () => {
  const { prospectuses } = useCms();
  const dynamicNavItems = React.useMemo(() => {
    if (!prospectuses || prospectuses.length === 0) return navItems;
    return navItems.map((item) =>
      item.label === 'PROSPECTUS'
        ? {
            ...item,
            children: prospectuses.map((p) => ({
              label: p.title,
              href: p.file,
              isDownload: true,
              size: p.size,
              isLatest: p.isLatest
            }))
          }
        : item
    );
  }, [prospectuses]);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (
        e.key === '/' &&
        !isSearchOpen &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        !document.activeElement?.isContentEditable
      ) {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isSearchOpen]);
  const [mobileExpanded, setMobileExpanded] = useState({});
  const headerRef = useRef(null);
  const [headerHeight, setHeaderHeight] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateHeight = () => {
      if (headerRef.current) {
        setHeaderHeight(headerRef.current.offsetHeight);
      }
    };
    updateHeight();
    window.addEventListener('resize', updateHeight);

    let observer = null;
    if (typeof ResizeObserver !== 'undefined' && headerRef.current) {
      observer = new ResizeObserver(() => {
        updateHeight();
      });
      observer.observe(headerRef.current);
    }

    return () => {
      window.removeEventListener('resize', updateHeight);
      if (observer) observer.disconnect();
    };
  }, []);

  const toggleMobileSubmenu = (label) => {
    setMobileExpanded(prev => ({
      ...prev,
      [label]: !prev[label]
    }));
  };

  // Determine which tab is active
  const getActiveTab = () => {
    const p = location.pathname;
    if (p.startsWith('/about')) return 'ABOUT US';
    if (p.startsWith('/academics')) return 'ACADEMICS';
    if (p.startsWith('/students')) return 'STUDENTS';
    if (p.startsWith('/prospectus')) return 'PROSPECTUS';
    if (p.startsWith('/examinations')) return 'EXAMINATIONS';
    if (p.startsWith('/infrastructure')) return 'INFRASTRUCTURE';
    if (p.startsWith('/extra-curricular') || location.hash === '#campus-life') return 'EXTRA CURRICULAR';
    if (location.hash === '#contact') return 'CONTACT US';
    return 'HOME';
  };

  const currentActiveTab = getActiveTab();

  return (
    <>
      {/* FIXED / STICKY HEADER (Entire Header remains pinned to top on scroll) */}
      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 bg-white font-sans shadow-md select-none transition-all duration-300">
        
        {/* 1. TOP WHITE HEADER SECTION (100% Full Width) */}
        <div className={`w-full px-3 sm:px-4 md:px-5 lg:px-3 xl:px-6 2xl:px-8 transition-all duration-300 ${
          isScrolled ? 'py-1 sm:py-1.5' : 'py-1.5 sm:py-2 2xl:py-2.5'
        }`}>
          <div className="flex items-center justify-between gap-1.5 sm:gap-2 md:gap-3 lg:gap-4">
            
            {/* Left: College Crest Logo (Scaled smoothly across screen widths) & 3-Line Multilingual Title */}
            <div className="flex items-center min-w-0 lg:shrink-0">
              <Link to="/" className="flex items-center space-x-2 sm:space-x-2.5 lg:space-x-2 xl:space-x-3 2xl:space-x-3.5 group shrink-0 py-0.5">
                <img 
                  src="/images/old_site/logo.png" 
                  alt="Government College Dera Bassi Crest" 
                  className={`object-contain shrink-0 transition-all duration-300 filter drop-shadow-xs ${
                    isScrolled 
                      ? 'w-10 h-10 sm:w-11 sm:h-11 lg:w-10 lg:h-10 xl:w-12 xl:h-12 2xl:w-16 2xl:h-16' 
                      : 'w-11 h-11 sm:w-12 sm:h-12 lg:w-11 lg:h-11 xl:w-14 xl:h-14 2xl:w-[72px] 2xl:h-[72px]'
                  }`}
                />
                <div className="flex flex-col justify-center min-w-0">
                  {/* Gurmukhi College Name */}
                  <span className="font-gurmukhi text-[#b1ba61] font-bold text-[10px] sm:text-[11px] lg:text-[11px] xl:text-[13px] 2xl:text-[15px] leading-tight tracking-wide truncate">
                    ਸਰਕਾਰੀ ਕਾਲਜ ਡੇਰਾ ਬੱਸੀ
                  </span>
                  {/* English College Name */}
                  <span className="font-sans font-black text-[#0C1D3F] text-[10.5px] sm:text-xs md:text-[13px] lg:text-[12px] xl:text-[15px] 2xl:text-[18.5px] tracking-tight leading-tight uppercase truncate mt-0.5">
                    GOVERNMENT COLLEGE DERA BASSI
                  </span>
                  {/* Affiliation Subtext */}
                  <span className="text-[7.5px] sm:text-[9px] md:text-[9.5px] lg:text-[8.5px] xl:text-[10px] 2xl:text-xs text-slate-600 font-semibold leading-normal tracking-normal truncate mt-0.5">
                    Affiliated to Punjabi University, Patiala · AISHE: C-22140
                  </span>
                </div>
              </Link>
            </div>

            {/* Right: Clean Horizontal Quick-Navigation Menu + Search Button (Desktop) */}
            <div className="hidden lg:flex items-center justify-end gap-1.5 xl:gap-2.5 shrink-0">
              <nav aria-label="Quick Navigation" className="flex items-center space-x-0 xl:space-x-0.5 2xl:space-x-1.5">
                {quickNavLinks.map((item, idx) => (
                  <React.Fragment key={item.label}>
                    <Link
                      to={item.href}
                      className="text-[#0C1D3F] hover:text-[#b1ba61] font-bold lg:text-[9.5px] xl:text-[11.5px] 2xl:text-[13.5px] uppercase lg:tracking-tight xl:tracking-wide px-1 xl:px-1.5 2xl:px-2 py-1 rounded transition-colors duration-150 hover:bg-slate-100/70 whitespace-nowrap"
                    >
                      {item.label}
                    </Link>
                    {idx < quickNavLinks.length - 1 && (
                      <span className="text-slate-300 font-light select-none text-[10px] xl:text-sm 2xl:text-base">|</span>
                    )}
                  </React.Fragment>
                ))}
              </nav>

              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="inline-flex items-center gap-1.5 bg-[#0C1D3F] hover:bg-[#162B5B] text-white px-2.5 xl:px-3.5 py-1.5 rounded-full text-[10.5px] xl:text-xs font-bold shadow-xs transition-all cursor-pointer border border-[#0C1D3F] shrink-0"
                aria-label="Search Website (Ctrl+K)"
                title="Search Website (Ctrl+K)"
              >
                <Search size={13} className="text-[#CAD182] shrink-0" />
                <span className="hidden xl:inline">Search</span>
                <kbd className="hidden 2xl:inline-block text-[9.5px] font-semibold text-[#CAD182] bg-white/10 px-1.5 py-0.5 rounded">
                  Ctrl K
                </kbd>
              </button>
            </div>

            {/* Mobile Controls (Search + Hamburger Toggle) */}
            <div className="lg:hidden flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsSearchOpen(true);
                }}
                className="inline-flex items-center gap-1 bg-[#0C1D3F] text-white px-2.5 py-1.5 rounded-full text-[11px] font-bold shadow-xs active:scale-95 transition-transform"
                aria-label="Search Website"
              >
                <Search size={14} className="text-[#CAD182]" />
                <span className="hidden sm:inline">Search</span>
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-[#b1ba61] hover:text-[#3D4117] p-1.5 focus:outline-none"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile & Tablet Responsive Quick-Navigation Bar */}
        <div className="lg:hidden w-full bg-[#FAF9F5] border-t border-b border-slate-200/90 px-2 sm:px-4 py-2 overflow-x-auto scrollbar-none">
          <nav aria-label="Quick Navigation" className="flex items-center justify-start sm:justify-center min-w-max mx-auto space-x-1 sm:space-x-2 text-[11px] sm:text-xs md:text-[13px] font-bold uppercase tracking-wider">
            {quickNavLinks.map((item, idx) => (
              <React.Fragment key={item.label}>
                <Link
                  to={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-[#0C1D3F] hover:text-[#b1ba61] px-2 py-0.5 transition-colors whitespace-nowrap"
                >
                  {item.label}
                </Link>
                {idx < quickNavLinks.length - 1 && (
                  <span className="text-slate-300 font-light select-none">|</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        </div>

        {/* 2. FULL-WIDTH CRIMSON RED MENU BAR WITH ALL 5 DROPDOWNS */}
        <div className="w-full bg-[#CAD182] text-[#0C1D3F] shadow-sm border-t border-[#B5BD67]">
          <div className="w-full px-2 sm:px-4 lg:px-3 xl:px-6 2xl:px-10">
            
            {/* Desktop Navigation Links Row */}
            <nav className="hidden lg:flex items-center justify-between whitespace-nowrap overflow-visible">
              <div className="flex items-center w-full justify-between">
                {dynamicNavItems.map((item) => {
                  const isActive = currentActiveTab === item.label;

                  return (
                    <div 
                      key={item.label} 
                      className="relative group"
                      onMouseEnter={() => setActiveDropdown(item.label)}
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      {item.href.startsWith('/') ? (
                        <Link
                          to={item.href}
                          className={`text-[9.5px] lg:text-[10px] xl:text-[11px] 2xl:text-[12.5px] font-black uppercase tracking-wider flex items-center gap-0.5 xl:gap-1 py-2 lg:py-2.5 px-1 lg:px-1.5 xl:px-2.5 2xl:px-3 transition-colors ${
                            item.isWhiteHighlight
                              ? 'bg-white text-[#b1ba61] font-black hover:bg-slate-50 shadow-sm border-b-2 border-[#b1ba61]'
                              : isActive 
                                ? 'bg-[#0C1D3F] text-[#CAD182] font-black shadow-inner' 
                                : 'text-[#0C1D3F] hover:bg-[#B5BD67]'
                          }`}
                        >
                          <span>{item.label}</span>
                          {item.hasChevron && (
                            <ChevronDown 
                              size={11} 
                              className={`${item.isWhiteHighlight ? 'text-[#b1ba61]' : 'opacity-90'} group-hover:opacity-100 transition-transform duration-200 group-hover:rotate-180 ml-0.5 shrink-0`} 
                            />
                          )}
                        </Link>
                      ) : (
                        <a
                          href={item.href}
                          className={`text-[9.5px] lg:text-[10px] xl:text-[11px] 2xl:text-[12.5px] font-black uppercase tracking-wider flex items-center gap-0.5 xl:gap-1 py-2 lg:py-2.5 px-1 lg:px-1.5 xl:px-2.5 2xl:px-3 transition-colors ${
                            item.isWhiteHighlight
                              ? 'bg-white text-[#b1ba61] font-black hover:bg-slate-50 shadow-sm border-b-2 border-[#b1ba61]'
                              : isActive 
                                ? 'bg-[#0C1D3F] text-[#CAD182] font-black shadow-inner' 
                                : 'text-[#0C1D3F] hover:bg-[#B5BD67]'
                          }`}
                        >
                          <span>{item.label}</span>
                          {item.hasChevron && (
                            <ChevronDown 
                              size={11} 
                              className={`${item.isWhiteHighlight ? 'text-[#b1ba61]' : 'opacity-90'} group-hover:opacity-100 transition-transform duration-200 group-hover:rotate-180 ml-0.5 shrink-0`} 
                            />
                          )}
                        </a>
                      )}

                      {/* Dropdown Menu (Style matched to site with clean hover effects) */}
                      {item.children && (
                        <div className={`absolute top-full ${item.label === 'PROSPECTUS' ? 'right-0' : 'left-0'} ${item.isWhiteHighlight ? 'min-w-[340px]' : 'min-w-[280px]'} bg-white text-slate-800 rounded-b-lg shadow-2xl border border-slate-100 py-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-1 group-hover:translate-y-0 z-50`}>
                          {item.children.map((child, idx) => (
                            child.subChildren ? (
                              <div key={idx} className="relative group/sub border-b border-slate-50 last:border-0">
                                {child.href && child.href.startsWith('/') ? (
                                  <Link
                                    to={child.href}
                                    className="px-4 py-2.5 text-xs text-slate-700 hover:bg-[#F7F8F0] hover:text-[#b1ba61] font-semibold transition-colors flex items-center justify-between cursor-pointer select-none"
                                  >
                                    <span>{child.label}</span>
                                    <ChevronRight size={13} className="text-slate-400 group-hover/sub:text-[#b1ba61] group-hover/sub:translate-x-0.5 transition-all shrink-0 ml-2" />
                                  </Link>
                                ) : (
                                  <div
                                    className="px-4 py-2.5 text-xs text-slate-700 hover:bg-[#F7F8F0] hover:text-[#b1ba61] font-semibold transition-colors flex items-center justify-between cursor-pointer select-none"
                                  >
                                    <span>{child.label}</span>
                                    <ChevronRight size={13} className="text-slate-400 group-hover/sub:text-[#b1ba61] group-hover/sub:translate-x-0.5 transition-all shrink-0 ml-2" />
                                  </div>
                                )}

                                {/* Flyout Submenu */}
                                <div className="absolute left-full top-0 min-w-[270px] bg-white text-slate-800 rounded-lg shadow-2xl border border-slate-100 py-1.5 opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-200 transform -translate-x-1 group-hover/sub:translate-x-0 z-50">
                                  {child.subChildren.map((subItem, sIdx) => (
                                    subItem.isExternal || subItem.href.startsWith('http') ? (
                                      <a
                                        key={sIdx}
                                        href={subItem.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="block px-4 py-2.5 text-xs text-slate-700 hover:bg-[#F7F8F0] hover:text-[#b1ba61] font-semibold transition-colors border-b border-slate-50 last:border-0 flex items-center justify-between"
                                      >
                                        <span className="leading-snug">{subItem.label}</span>
                                        <ExternalLink size={12} className="text-slate-400 shrink-0 ml-2" />
                                      </a>
                                    ) : (
                                      <Link
                                        key={sIdx}
                                        to={subItem.href}
                                        className="block px-4 py-2.5 text-xs text-slate-700 hover:bg-[#F7F8F0] hover:text-[#b1ba61] font-semibold transition-colors border-b border-slate-50 last:border-0 flex items-center justify-between"
                                      >
                                        <span className="leading-snug">{subItem.label}</span>
                                        <ChevronRight size={12} className="text-slate-400 shrink-0 ml-2" />
                                      </Link>
                                    )
                                  ))}
                                </div>
                              </div>
                            ) : child.isDownload ? (
                              <a
                                key={idx}
                                href={child.href}
                                download
                                target="_blank"
                                rel="noreferrer"
                                className="block px-4 py-2.5 text-xs text-slate-700 hover:bg-[#F7F8F0] hover:text-[#b1ba61] font-semibold transition-colors border-b border-slate-100 last:border-0 flex items-center justify-between group/dl"
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <FileText size={13} className="text-[#b1ba61] shrink-0" />
                                  <span className="truncate">{child.label}</span>
                                </div>
                                <span className="text-[11px] font-bold text-[#4D7C0F] group-hover/dl:text-[#365314] flex items-center gap-1 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200 shrink-0 ml-2">
                                  <Download size={11} />
                                  <span>Download</span>
                                </span>
                              </a>
                            ) : child.isExternal || child.href.startsWith('http') ? (
                              <a
                                key={idx}
                                href={child.href}
                                target="_blank"
                                rel="noreferrer"
                                className="block px-4 py-2.5 text-xs text-slate-700 hover:bg-[#F7F8F0] hover:text-[#b1ba61] font-semibold transition-colors border-b border-slate-50 last:border-0 flex items-center justify-between"
                              >
                                <span>{child.label}</span>
                                <ExternalLink size={12} className="text-slate-400 shrink-0 ml-2" />
                              </a>
                            ) : child.href.startsWith('#') ? (
                              <a
                                key={idx}
                                href={child.href}
                                className="block px-4 py-2.5 text-xs text-slate-700 hover:bg-[#F7F8F0] hover:text-[#b1ba61] font-semibold transition-colors border-b border-slate-50 last:border-0"
                              >
                                {child.label}
                              </a>
                            ) : (
                              <Link
                                key={idx}
                                to={child.href}
                                className="px-4 py-2.5 text-xs text-slate-700 hover:bg-[#F7F8F0] hover:text-[#b1ba61] font-semibold transition-colors border-b border-slate-50 last:border-0 flex items-center justify-between group/link"
                              >
                                <span>{child.label}</span>
                                {child.isComingSoon && (
                                  <span className="text-[9.5px] font-black text-amber-800 bg-amber-100/90 border border-amber-300/80 px-2 py-0.5 rounded-full uppercase tracking-wider ml-2 shrink-0 shadow-2xs">
                                    Coming Soon
                                  </span>
                                )}
                              </Link>
                            )
                          ))}

                          {item.label === 'PROSPECTUS' && (
                            <Link
                              to="/prospectus"
                              className="block px-4 py-2 text-center text-[11px] font-bold text-[#b1ba61] bg-slate-50 hover:bg-[#F7F8F0] transition-colors border-t border-slate-100"
                            >
                              View All Prospectus Archive →
                            </Link>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </nav>

            {/* Mobile Menu Strip */}
            <div className="lg:hidden flex items-center justify-between py-2 text-xs font-bold uppercase tracking-wider">
              <span className="text-[#0C1D3F] flex items-center gap-1.5">
                <Menu size={15} />
                <span>Menu & Dropdowns</span>
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-[#0C1D3F] hover:text-black font-bold text-[11px] underline underline-offset-2"
              >
                {isMobileMenuOpen ? 'Hide Menu ▲' : 'All Links & Portals ▼'}
              </button>
            </div>

          </div>
        </div>

        {/* 3. MOBILE MENU SLIDE-DOWN ACCORDION DRAWER */}
        <div className={`lg:hidden bg-white border-b border-slate-200 shadow-2xl transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-[85vh] overflow-y-auto opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="px-4 py-4 space-y-3">
            
            {/* Quick Navigation Links on Mobile Drawer */}
            <div className="pb-3 border-b border-slate-200">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-2">
                Quick Navigation:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {quickNavLinks.map((item) => (
                  <Link
                    key={item.label}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-xs sm:text-[13px] font-bold uppercase tracking-wider px-2.5 py-1 bg-slate-50 hover:bg-[#b1ba61]/10 text-[#0C1D3F] hover:text-[#b1ba61] rounded border border-slate-200 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Nav Items Accordion List on Mobile */}
            <div className="space-y-1">
              {dynamicNavItems.map((item) => (
                <div key={item.label} className="border-b border-slate-100 last:border-0">
                  <div className="flex items-center justify-between py-2">
                    {item.href.startsWith('/') ? (
                      <Link
                        to={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`text-xs sm:text-sm font-bold ${
                          item.isWhiteHighlight
                            ? 'text-[#b1ba61] bg-[#F7F8F0] px-2.5 py-1 rounded border border-[#D6DC9F]'
                            : currentActiveTab === item.label ? 'text-[#b1ba61]' : 'text-slate-800 hover:text-[#b1ba61]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`text-xs sm:text-sm font-bold ${
                          item.isWhiteHighlight
                            ? 'text-[#b1ba61] bg-[#F7F8F0] px-2.5 py-1 rounded border border-[#D6DC9F]'
                            : currentActiveTab === item.label ? 'text-[#b1ba61]' : 'text-slate-800 hover:text-[#b1ba61]'
                        }`}
                      >
                        {item.label}
                      </a>
                    )}

                    {item.children && (
                      <button
                        onClick={() => toggleMobileSubmenu(item.label)}
                        className="p-1.5 text-slate-500 hover:text-[#b1ba61]"
                        aria-label={`Expand ${item.label} submenu`}
                      >
                        <ChevronDown 
                          size={16} 
                          className={`transition-transform duration-200 ${
                            mobileExpanded[item.label] ? 'rotate-180 text-[#b1ba61]' : ''
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {/* Accordion Submenu */}
                  {item.children && mobileExpanded[item.label] && (
                    <div className="pl-3 pb-2 space-y-1 bg-slate-50 rounded p-2 mb-2 animate-fadeIn">
                      {item.children.map((sub, sIdx) => (
                        sub.subChildren ? (
                          <div key={sIdx} className="border-b border-slate-200/60 pb-2 mb-1.5 last:border-0">
                            <div className="flex items-center justify-between py-1.5 text-xs font-bold text-slate-800">
                              <span className="flex items-center gap-1.5">
                                • {sub.label}
                              </span>
                              <span className="text-[10px] text-[#b1ba61] font-bold bg-[#F7F8F0] px-2 py-0.5 rounded border border-[#b1ba61]/20">
                                2 Options
                              </span>
                            </div>
                            <div className="pl-3.5 mt-1 space-y-1.5 border-l-2 border-[#b1ba61]/40">
                              {sub.subChildren.map((subItem, siIdx) => (
                                subItem.isExternal || subItem.href.startsWith('http') ? (
                                  <a
                                    key={siIdx}
                                    href={subItem.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="block py-1 text-[11px] text-slate-600 hover:text-[#b1ba61] font-medium flex items-center justify-between leading-snug"
                                  >
                                    <span>↳ {subItem.label}</span>
                                    <ExternalLink size={10} className="text-slate-400 shrink-0 ml-1.5" />
                                  </a>
                                ) : (
                                  <Link
                                    key={siIdx}
                                    to={subItem.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="block py-1 text-[11px] text-slate-600 hover:text-[#b1ba61] font-medium flex items-center justify-between leading-snug"
                                  >
                                    <span>↳ {subItem.label}</span>
                                    <ChevronRight size={10} className="text-slate-400 shrink-0 ml-1.5" />
                                  </Link>
                                )
                              ))}
                            </div>
                          </div>
                        ) : sub.isDownload ? (
                          <a
                            key={sIdx}
                            href={sub.href}
                            download
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block py-2 text-xs text-slate-700 hover:text-[#b1ba61] flex items-center justify-between border-b border-slate-200/60 last:border-0"
                          >
                            <span className="font-semibold flex items-center gap-1.5 min-w-0">
                              <FileText size={12} className="text-[#b1ba61] shrink-0" />
                              <span className="truncate">{sub.label}</span>
                            </span>
                            <span className="text-[10px] font-bold text-[#4D7C0F] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1 shrink-0 ml-2">
                              <Download size={10} />
                              <span>Download</span>
                            </span>
                          </a>
                        ) : sub.isExternal || sub.href.startsWith('http') ? (
                          <a
                            key={sIdx}
                            href={sub.href}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block py-1.5 text-xs text-slate-600 hover:text-[#b1ba61] flex items-center justify-between"
                          >
                            <span>• {sub.label}</span>
                            <ExternalLink size={10} className="text-slate-400" />
                          </a>
                        ) : sub.href.startsWith('#') ? (
                          <a
                            key={sIdx}
                            href={sub.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block py-1.5 text-xs text-slate-600 hover:text-[#b1ba61]"
                          >
                            • {sub.label}
                          </a>
                        ) : (
                          <Link
                            key={sIdx}
                            to={sub.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="py-1.5 text-xs text-slate-600 hover:text-[#b1ba61] flex items-center justify-between"
                          >
                            <span>• {sub.label}</span>
                            {sub.isComingSoon && (
                              <span className="text-[9px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-200 uppercase tracking-wider ml-2">
                                Coming Soon
                              </span>
                            )}
                          </Link>
                        )
                      ))}

                      {item.label === 'PROSPECTUS' && (
                        <Link
                          to="/prospectus"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block py-2 text-center text-xs font-bold text-[#b1ba61] bg-[#F7F8F0] rounded hover:underline mt-1"
                        >
                          View All Prospectus Archive →
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>
        </div>

      </header>

      {/* TOP SPACER TO PREVENT HEADER OVERLAP ON CONTENT BELOW */}
      <div 
        style={{ height: headerHeight ? `${headerHeight}px` : undefined }} 
        className={!headerHeight ? 'h-[120px] sm:h-[140px] lg:h-[160px] xl:h-[165px]' : ''} 
        aria-hidden="true" 
      />

      {/* GLOBAL SITE SEARCH MODAL */}
      <SiteSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

export default Navbar;
