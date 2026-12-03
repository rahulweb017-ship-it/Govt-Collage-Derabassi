import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  BookOpen,
  Sparkles,
  Copy,
  Check,
  Printer,
  Columns,
  Rows,
  ArrowRight,
  Compass,
  Building2,
  UserCheck
} from 'lucide-react';

// Exact wording preserved verbatim from the official college shabad
const shabadVerses = [
  {
    number: '01',
    gurmukhi: 'ਦੇਹ ਸਿਵਾ ਬਰੁ ਮੋਹਿ ਇਹੈ ਸ਼ੁਭ ਕਰਮਨ ਤੇ ਕਬਹੂੰ ਨ ਟਰੋਂ ॥',
    english: 'Grant me this boon O God! May I never refrain from the righteous acts'
  },
  {
    number: '02',
    gurmukhi: 'ਨ ਡਰੋਂ ਅਰਿ ਸੋ ਜਬ ਜਾਇ ਲਰੋਂ ਨਿਸਚੈ ਕਰਿ ਅਪੁਨੀ ਜੀਤ ਕਰੋਂ ॥',
    english: "May I fight without fear all foes in life's battles with confident courage claiming the the victory"
  },
  {
    number: '03',
    gurmukhi: 'ਅਰੁ ਸਿਖ ਹੋਂ ਆਪਨੇ ਹੀ ਮਨ ਕੌ ਇਹ ਲਾਲਚ ਹਉ ਗੁਨ ਤਉ ਉਚਰੋਂ ॥',
    english: 'May the glory be grained in my mind and my highest ambition be singing thy praises'
  },
  {
    number: '04',
    gurmukhi: 'ਜਬ ਆਵ ਕੀ ਅਉਧ ਨਿਦਾਨ ਬਨੈ ਅਤਿ ਹੀ ਰਨ ਮੈ ਤਬ ਜੂਝ ਮਰੋਂ ॥',
    english: 'When this mortal life comes to end, May I die fighting with limitless courage'
  }
];

export default function CollegeShabadPage() {
  const [viewMode, setViewMode] = useState('paired'); // 'paired' | 'columns'
  const [fontSize, setFontSize] = useState('normal'); // 'normal' | 'large'
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const fullText =
      'College Shabad — Government College, Dera Bassi\n\n' +
      shabadVerses.map((v) => `${v.gurmukhi}\n${v.english}`).join('\n\n');
    navigator.clipboard?.writeText(fullText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <div className="bg-[#FAF9F5] min-h-screen text-slate-800 font-sans selection:bg-[#CAD182]/30 selection:text-[#0C1D3F]">
      {/* 1. CEREMONIAL HERO SECTION */}
      <section className="relative bg-[#0C1D3F] text-white pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden border-b-4 border-[#CAD182]">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/slides/campus-main-buddha.jpg"
            alt="Government College Dera Bassi Campus"
            className="w-full h-full object-cover object-center scale-105 filter brightness-40 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C1D3F]/95 via-[#0C1D3F]/90 to-[#0C1D3F]/80 backdrop-blur-[1px]" />
          <div className="absolute inset-0 bg-phulkari-pattern opacity-10 pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 mb-6 sm:mb-8 font-medium">
            <Link to="/" className="flex items-center gap-1 hover:text-[#CAD182] transition-colors">
              <Home size={15} />
              <span>Home</span>
            </Link>
            <ChevronRight size={14} className="text-slate-400" />
            <Link to="/about/history" className="text-slate-300 hover:text-[#CAD182] transition-colors">
              About Us
            </Link>
            <ChevronRight size={14} className="text-slate-400" />
            <span className="text-[#CAD182] font-semibold">College Shabad</span>
          </nav>

          {/* Hero Title */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#CAD182]/30 text-[#CAD182] text-xs font-bold tracking-wider uppercase mb-4">
                <Sparkles size={13} className="text-[#D4AF37]" />
                <span>Institutional Anthem &amp; Sacred Invocation</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-display">
                College Shabad
              </h1>

              <p className="font-gurmukhi text-xl sm:text-2xl text-[#E5C07B] font-semibold mt-2">
                ਕਾਲਜ ਸ਼ਬਦ • ਸਰਕਾਰੀ ਕਾਲਜ, ਡੇਰਾ ਬੱਸੀ
              </p>

              <p className="mt-3 text-sm sm:text-base text-slate-200 font-light leading-relaxed max-w-2xl">
                The sacred institutional prayer guiding the moral compass, courage, and academic spirit of Government College, Dera Bassi since 1975.
              </p>
            </div>

            {/* Utility Controls */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0 print:hidden">
              <div className="inline-flex items-center bg-white/10 backdrop-blur-md p-1 rounded-xl border border-white/15">
                <button
                  type="button"
                  onClick={() => setViewMode('paired')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    viewMode === 'paired'
                      ? 'bg-[#CAD182] text-[#0C1D3F] shadow-sm'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  <Rows size={13} />
                  <span>Verse Cards</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('columns')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    viewMode === 'columns'
                      ? 'bg-[#CAD182] text-[#0C1D3F] shadow-sm'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  <Columns size={13} />
                  <span>Side by Side</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setFontSize((s) => (s === 'normal' ? 'large' : 'normal'))}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/15 transition-colors cursor-pointer"
                title="Toggle Reading Font Size"
              >
                <span>{fontSize === 'normal' ? 'A+ Larger Text' : 'A- Standard Text'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/15 transition-colors cursor-pointer"
              >
                {copied ? <Check size={14} className="text-[#CAD182]" /> : <Copy size={14} />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] text-xs font-bold shadow-sm transition-colors cursor-pointer"
              >
                <Printer size={14} />
                <span>Print</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN SHABAD PRESENTATION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Decorative Emblem & Opening Divider */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden relative">
          {/* Top Ceremonial Gold Accent Bar */}
          <div className="h-2 w-full bg-gradient-to-r from-[#0C1D3F] via-[#D4AF37] to-[#0C1D3F]" />

          {/* Manuscript Header */}
          <div className="px-6 sm:px-10 pt-10 pb-8 text-center border-b border-slate-100 bg-gradient-to-b from-[#FAF9F5] to-white">
            <div className="w-16 h-16 rounded-2xl bg-[#0C1D3F] border-2 border-[#D4AF37]/60 flex items-center justify-center mx-auto mb-4 shadow-md">
              <BookOpen size={28} className="text-[#CAD182]" />
            </div>

            <div className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-[#5C6225] mb-2">
              <span className="w-8 h-[2px] bg-[#D4AF37] rounded-full" />
              <span>Deh Shiva Bar Mohe Ehai</span>
              <span className="w-8 h-[2px] bg-[#D4AF37] rounded-full" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
              Sacred College Shabad &amp; English Translation
            </h2>
          </div>

          {/* VIEW MODE 1: PAIRED VERSE-BY-VERSE CARDS */}
          {viewMode === 'paired' ? (
            <div className="p-6 sm:p-10 space-y-5">
              {shabadVerses.map((verse) => (
                <div
                  key={verse.number}
                  className="group relative rounded-2xl bg-[#FAF9F5] hover:bg-white border border-slate-200/90 hover:border-[#CAD182] p-6 sm:p-8 transition-all duration-300 shadow-2xs hover:shadow-md"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-8">
                    {/* Verse Number Medallion */}
                    <div className="flex items-center gap-3 lg:flex-col lg:gap-1 shrink-0">
                      <div className="w-11 h-11 rounded-xl bg-[#0C1D3F] text-[#CAD182] font-black text-sm flex items-center justify-center shadow-sm border border-[#D4AF37]/40 group-hover:scale-105 transition-transform">
                        {verse.number}
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                        Verse
                      </span>
                    </div>

                    {/* Gurmukhi & English Paired Content */}
                    <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center">
                      {/* Gurmukhi Line */}
                      <div className="lg:col-span-6 lg:border-r lg:border-slate-200 lg:pr-8">
                        <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#5C6225] mb-1.5">
                          Gurmukhi (Original)
                        </div>
                        <p
                          className={`font-gurmukhi font-bold text-[#0C1D3F] leading-relaxed ${
                            fontSize === 'large'
                              ? 'text-xl sm:text-2xl lg:text-[26px]'
                              : 'text-lg sm:text-xl lg:text-[21px]'
                          }`}
                        >
                          {verse.gurmukhi}
                        </p>
                      </div>

                      {/* English Translation Line */}
                      <div className="lg:col-span-6">
                        <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-1.5">
                          English Translation
                        </div>
                        <p
                          className={`text-slate-700 font-medium leading-relaxed ${
                            fontSize === 'large'
                              ? 'text-base sm:text-lg lg:text-xl'
                              : 'text-sm sm:text-base lg:text-[17px]'
                          }`}
                        >
                          {verse.english}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* VIEW MODE 2: SIDE-BY-SIDE DUAL SCROLL LAYOUT */
            <div className="p-6 sm:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                {/* Left Column: Complete Gurmukhi Shabad */}
                <div className="rounded-2xl bg-gradient-to-br from-[#0C1D3F] via-[#132956] to-[#0C1D3F] text-white p-7 sm:p-9 border-2 border-[#D4AF37]/40 shadow-lg space-y-6">
                  <div className="flex items-center justify-between border-b border-white/15 pb-4">
                    <span className="text-xs font-black uppercase tracking-widest text-[#CAD182]">
                      Gurmukhi (Original Shabad)
                    </span>
                    <span className="font-gurmukhi text-sm text-[#E5C07B] font-bold">
                      ਕਾਲਜ ਸ਼ਬਦ
                    </span>
                  </div>

                  <div className="space-y-6">
                    {shabadVerses.map((verse) => (
                      <div key={verse.number} className="flex items-start gap-3.5">
                        <span className="w-7 h-7 rounded-lg bg-[#CAD182]/20 border border-[#CAD182]/40 text-[#CAD182] text-xs font-black flex items-center justify-center shrink-0 mt-1">
                          {verse.number}
                        </span>
                        <p
                          className={`font-gurmukhi font-semibold text-white leading-relaxed ${
                            fontSize === 'large'
                              ? 'text-xl sm:text-2xl'
                              : 'text-lg sm:text-[21px]'
                          }`}
                        >
                          {verse.gurmukhi}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column: Complete English Translation */}
                <div className="rounded-2xl bg-[#FAF9F5] p-7 sm:p-9 border-2 border-[#D6DC9F] shadow-sm space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                    <span className="text-xs font-black uppercase tracking-widest text-[#5C6225]">
                      English Translation
                    </span>
                    <span className="text-xs font-bold text-slate-400">4 Verses</span>
                  </div>

                  <div className="space-y-6">
                    {shabadVerses.map((verse) => (
                      <div key={verse.number} className="flex items-start gap-3.5">
                        <span className="w-7 h-7 rounded-lg bg-[#0C1D3F] text-[#CAD182] text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                          {verse.number}
                        </span>
                        <p
                          className={`text-slate-800 font-medium leading-relaxed ${
                            fontSize === 'large'
                              ? 'text-base sm:text-lg'
                              : 'text-sm sm:text-base'
                          }`}
                        >
                          {verse.english}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Ceremonial Footer Strip inside Card */}
          <div className="px-6 sm:px-10 py-5 bg-[#F7F8F0] border-t border-[#D6DC9F]/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
            <span className="font-semibold text-[#0C1D3F]">
              Government College, Dera Bassi — Affiliated to Punjabi University, Patiala
            </span>
            <span className="text-[#5C6225] font-bold">
              Established 1975 • NAAC Accredited Grade B++
            </span>
          </div>
        </div>

        {/* 3. EXPLORE OTHER ABOUT US PAGES */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 print:hidden">
          <Link
            to="/about/history"
            className="bg-white hover:bg-[#0C1D3F] group rounded-2xl p-6 border border-slate-200 shadow-2xs hover:shadow-lg transition-all duration-300 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#F7F8F0] group-hover:bg-white/10 text-[#5C6225] group-hover:text-[#CAD182] flex items-center justify-center transition-colors">
                <Building2 size={20} />
              </div>
              <div>
                <div className="text-sm font-black text-[#0C1D3F] group-hover:text-white transition-colors">
                  College History
                </div>
                <div className="text-xs text-slate-500 group-hover:text-slate-300">
                  Five decades of legacy
                </div>
              </div>
            </div>
            <ArrowRight size={16} className="text-slate-400 group-hover:text-[#CAD182] group-hover:translate-x-1 transition-all" />
          </Link>

          <Link
            to="/about/principal-message"
            className="bg-white hover:bg-[#0C1D3F] group rounded-2xl p-6 border border-slate-200 shadow-2xs hover:shadow-lg transition-all duration-300 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#F7F8F0] group-hover:bg-white/10 text-[#5C6225] group-hover:text-[#CAD182] flex items-center justify-center transition-colors">
                <UserCheck size={20} />
              </div>
              <div>
                <div className="text-sm font-black text-[#0C1D3F] group-hover:text-white transition-colors">
                  Principal&apos;s Message
                </div>
                <div className="text-xs text-slate-500 group-hover:text-slate-300">
                  Leadership &amp; vision
                </div>
              </div>
            </div>
            <ArrowRight size={16} className="text-slate-400 group-hover:text-[#CAD182] group-hover:translate-x-1 transition-all" />
          </Link>

          <Link
            to="/about/vision-mission"
            className="bg-white hover:bg-[#0C1D3F] group rounded-2xl p-6 border border-slate-200 shadow-2xs hover:shadow-lg transition-all duration-300 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#F7F8F0] group-hover:bg-white/10 text-[#5C6225] group-hover:text-[#CAD182] flex items-center justify-center transition-colors">
                <Compass size={20} />
              </div>
              <div>
                <div className="text-sm font-black text-[#0C1D3F] group-hover:text-white transition-colors">
                  Vision &amp; Mission
                </div>
                <div className="text-xs text-slate-500 group-hover:text-slate-300">
                  Institutional objectives
                </div>
              </div>
            </div>
            <ArrowRight size={16} className="text-slate-400 group-hover:text-[#CAD182] group-hover:translate-x-1 transition-all" />
          </Link>
        </div>
      </section>
    </div>
  );
}
