import React, { useState, useEffect, useRef } from 'react';
import {
  Trophy,
  Award,
  Sparkles,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  X,
  User,
  Hash
} from 'lucide-react';

const toppersData = [
  {
    id: 'topper-1',
    nameEn: 'Ragini Shah',
    namePa: 'ਰਾਗਿਨੀ ਸ਼ਾਹ',
    fatherEn: 'Shri Gurcharan Singh',
    fatherPa: 'ਗੁਰਚਰਨ ਸਿੰਘ',
    courseEn: 'BCA',
    coursePa: 'ਬੀ.ਸੀ.ਏ.',
    rollNo: '52605',
    session: '2024–25',
    image: '/images/toppers/ragini-shah-bca.jpg?v=3'
  },
  {
    id: 'topper-2',
    nameEn: 'Komaljot Kaur',
    namePa: 'ਕੋਮਲਜੋਤ ਕੌਰ',
    fatherEn: 'Shri Baljinder Singh',
    fatherPa: 'ਬਲਜਿੰਦਰ ਸਿੰਘ',
    courseEn: 'B.Com (Hons)',
    coursePa: 'ਬੀ.ਕਾਮ (ਆਨਰਜ਼)',
    rollNo: '115724',
    session: '2024–25',
    image: '/images/toppers/komaljot-kaur-bcom-hons.jpg?v=3'
  },
  {
    id: 'topper-3',
    nameEn: 'Harshpreet Kaur',
    namePa: 'ਹਰਸ਼ਪ੍ਰੀਤ ਕੌਰ',
    fatherEn: 'Shri Narinder Singh',
    fatherPa: 'ਨਰਿੰਦਰ ਸਿੰਘ',
    courseEn: 'B.Com (Hons)',
    coursePa: 'ਬੀ.ਕਾਮ (ਆਨਰਜ਼)',
    rollNo: '115731',
    session: '2024–25',
    image: '/images/toppers/harshpreet-kaur-bcom-hons.jpg?v=3'
  },
  {
    id: 'topper-4',
    nameEn: 'Shweta Mishra',
    namePa: 'ਸ਼ਵੇਤਾ ਮਿਸ਼ਰਾ',
    fatherEn: 'Shri Vijay Mishra',
    fatherPa: 'ਵਿਜੇ ਮਿਸ਼ਰਾ',
    courseEn: 'B.Com',
    coursePa: 'ਬੀ.ਕਾਮ',
    rollNo: '102604',
    session: '2024–25',
    image: '/images/toppers/shweta-mishra-bcom.jpg?v=3'
  },
  {
    id: 'topper-5',
    nameEn: 'Kajal',
    namePa: 'ਕਾਜਲ',
    fatherEn: 'Shri Kamal Kumar',
    fatherPa: 'ਕਮਲ ਕੁਮਾਰ',
    courseEn: 'B.Com',
    coursePa: 'ਬੀ.ਕਾਮ',
    rollNo: '102631',
    session: '2024–25',
    image: '/images/toppers/kajal-bcom.jpg?v=3'
  },
  {
    id: 'topper-6',
    nameEn: 'Gulshad',
    namePa: 'ਗੁਲਸ਼ਾਦ',
    fatherEn: 'Shri Jameeldeen',
    fatherPa: 'ਜਮੀਲਦੀਨ',
    courseEn: 'B.A.',
    coursePa: 'ਬੀ.ਏ.',
    rollNo: '546519',
    session: '2024–25',
    image: '/images/toppers/gulshad-ba.jpg?v=3'
  },
  {
    id: 'topper-7',
    nameEn: 'Muskan',
    namePa: 'ਮੁਸਕਾਨ',
    fatherEn: 'Shri Balram',
    fatherPa: 'ਬਲਰਾਮ',
    courseEn: 'B.Sc.',
    coursePa: 'ਬੀ.ਐਸ.ਸੀ.',
    rollNo: '105973',
    session: '2024–25',
    image: '/images/toppers/muskan-bsc.jpg?v=3'
  },
  {
    id: 'topper-8',
    nameEn: 'Jasdeep Kaur',
    namePa: 'ਜਸਦੀਪ ਕੌਰ',
    fatherEn: 'Shri Singara Singh',
    fatherPa: 'ਸਿੰਗਾਰਾ ਸਿੰਘ',
    courseEn: 'B.Sc.',
    coursePa: 'ਬੀ.ਐਸ.ਸੀ.',
    rollNo: '105976',
    session: '2024–25',
    image: '/images/toppers/jasdeep-kaur-bsc.jpg?v=3'
  }
];

const courseTabs = ['All Streams', 'BCA', 'B.Com (Hons)', 'B.Com', 'B.A.', 'B.Sc.'];

const AcademicToppers = () => {
  const [activeCourse, setActiveCourse] = useState('All Streams');
  const [spotlightIdx, setSpotlightIdx] = useState(null);
  const [visibleCount, setVisibleCount] = useState(4);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef(null);

  const filteredToppers = toppersData.filter((t) =>
    activeCourse === 'All Streams' ? true : t.courseEn === activeCourse
  );

  // Responsive visible cards per row (1 mobile, 2 sm, 3 md, 4 lg)
  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth < 640) setVisibleCount(1);
      else if (window.innerWidth < 768) setVisibleCount(2);
      else if (window.innerWidth < 1024) setVisibleCount(3);
      else setVisibleCount(4);
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const maxIndex = Math.max(0, filteredToppers.length - visibleCount);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(0);
    }
  }, [maxIndex, currentIndex]);

  // Smooth Auto-Slide Timer (every 3.5 seconds)
  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);

    if (!isPaused && !isHovered && spotlightIdx === null && maxIndex > 0) {
      timerRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
      }, 3500);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, isHovered, spotlightIdx, maxIndex]);

  const handlePrev = () => {
    if (maxIndex === 0) return;
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    if (maxIndex === 0) return;
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (spotlightIdx === null) return;
      if (e.key === 'Escape') setSpotlightIdx(null);
      if (e.key === 'ArrowLeft') {
        setSpotlightIdx((prev) => (prev > 0 ? prev - 1 : filteredToppers.length - 1));
      }
      if (e.key === 'ArrowRight') {
        setSpotlightIdx((prev) => (prev < filteredToppers.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [spotlightIdx, filteredToppers.length]);

  const activeTopper = spotlightIdx !== null ? filteredToppers[spotlightIdx] : null;

  return (
    <section
      id="academic-toppers"
      className="relative py-20 sm:py-24 bg-[#0C1D3F] text-white overflow-hidden border-y-4 border-[#CAD182] select-none"
    >
      {/* Decorative Ambient Spotlights & Pattern */}
      <div className="absolute -top-32 left-1/4 w-[28rem] h-[28rem] bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 right-1/4 w-[28rem] h-[28rem] bg-[#CAD182]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-phulkari-pattern opacity-10 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. CEREMONIAL SECTION HEADER (SINGLE-COLOR WHITE HEADING) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-white/15">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#CAD182]/15 border border-[#CAD182]/40 text-[#CAD182] text-xs font-black uppercase tracking-widest mb-3">
              <Trophy size={14} className="text-[#D4AF37]" />
              <span>Hall of Academic Excellence • Session 2024–25</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white font-display leading-tight">
              Academic Toppers
            </h2>

            <p className="font-gurmukhi text-lg sm:text-xl text-[#E5C07B] font-semibold mt-1.5">
              ਅਕਾਦਮਿਕ ਟੌਪਰ (2024–25) • ਸਰਕਾਰੀ ਕਾਲਜ, ਡੇਰਾ ਬੱਸੀ
            </p>
          </div>

          {/* Stream Filter Pills + Slide Arrows */}
          <div className="flex flex-wrap items-center gap-2">
            {courseTabs.map((tab) => {
              const isSelected = activeCourse === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setActiveCourse(tab);
                    setCurrentIndex(0);
                    setSpotlightIdx(null);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#CAD182] text-[#0C1D3F] shadow-md'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20 border border-white/15'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. ONE-LINE HORIZONTAL SLIDESHOW TRACK */}
        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Left Arrow */}
          {maxIndex > 0 && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Topper"
              className="absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] shadow-xl flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          {/* Overflow Viewport */}
          <div className="overflow-hidden py-2 px-1">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{
                transform: `translate3d(-${(currentIndex * 100) / visibleCount}%, 0, 0)`
              }}
            >
              {filteredToppers.map((topper, idx) => (
                <div
                  key={topper.id}
                  style={{ width: `${100 / visibleCount}%` }}
                  className="shrink-0 px-2.5 sm:px-3"
                >
                  <div
                    onClick={() => setSpotlightIdx(idx)}
                    className="group relative h-full rounded-3xl bg-gradient-to-b from-white/[0.11] to-white/[0.04] hover:from-white/[0.17] hover:to-white/[0.08] border border-white/15 hover:border-[#D4AF37]/80 p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 shadow-xl cursor-pointer flex flex-col items-center text-center overflow-hidden"
                  >
                    {/* Top Gold Accent */}
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-70 group-hover:opacity-100" />

                    {/* Course Badge & Medal */}
                    <div className="w-full flex items-center justify-between mb-4">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#CAD182] text-[#0C1D3F] text-[10px] font-black uppercase tracking-wider shadow-xs">
                        <GraduationCap size={12} />
                        <span>{topper.courseEn}</span>
                      </span>
                      <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#E5C07B] flex items-center justify-center">
                        <Award size={15} />
                      </div>
                    </div>

                    {/* Circular Dual-Ring Portrait */}
                    <div className="relative mb-5">
                      <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full p-1.5 bg-gradient-to-tr from-[#D4AF37] via-[#CAD182] to-white/60 shadow-lg group-hover:scale-105 transition-transform duration-500">
                        <div className="w-full h-full rounded-full overflow-hidden bg-slate-900 border-2 border-[#0C1D3F]">
                          <img
                            src={topper.image}
                            alt={`${topper.nameEn} — ${topper.courseEn} Academic Topper`}
                            loading="lazy"
                            className="w-full h-full object-cover object-center"
                          />
                        </div>
                      </div>

                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#0C1D3F] border border-[#D4AF37] text-[#E5C07B] text-[9.5px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full whitespace-nowrap shadow-md flex items-center gap-1">
                        <Sparkles size={10} />
                        <span>Merit Topper</span>
                      </div>
                    </div>

                    {/* Names */}
                    <h3 className="text-lg font-black text-white tracking-tight mt-1">
                      {topper.nameEn}
                    </h3>
                    <p className="font-gurmukhi text-sm font-bold text-[#CAD182] mt-0.5">
                      {topper.namePa}
                    </p>

                    {/* Father & Roll Number */}
                    <div className="w-full mt-4 pt-3.5 border-t border-white/10 space-y-1.5 text-xs">
                      <div className="flex items-center justify-center gap-1.5 text-slate-300">
                        <User size={12} className="text-[#CAD182] shrink-0" />
                        <span className="truncate">
                          D/o <strong className="text-white">{topper.fatherEn}</strong>
                        </span>
                      </div>
                      <div className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-lg text-[11px] font-bold text-[#E5C07B] border border-white/10">
                        <Hash size={11} />
                        <span>Roll No: {topper.rollNo}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Arrow */}
          {maxIndex > 0 && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Topper"
              className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] shadow-xl flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronRight size={22} />
            </button>
          )}
        </div>

        {/* 3. SLIDESHOW CONTROLS + CONGRATULATORY FOOTER */}
        <div className="mt-7 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Trophy size={15} className="text-[#D4AF37] shrink-0" />
            <span>
              Congratulations to all Academic Toppers (2024–25) from <strong>Principal Smt. Vinita Rao</strong> &amp; Faculty.
            </span>
          </div>

          {maxIndex > 0 && (
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 shrink-0">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Slide position ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentIndex
                      ? 'w-7 bg-[#CAD182]'
                      : 'w-2 bg-white/35 hover:bg-white/70'
                  }`}
                />
              ))}

              <div className="w-[1px] h-3.5 bg-white/20 mx-1" />

              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'Resume Slideshow' : 'Pause Slideshow'}
                className="text-white/80 hover:text-[#CAD182] transition-colors p-0.5 cursor-pointer"
              >
                {isPaused ? <Play size={13} /> : <Pause size={13} />}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 4. CELEBRATORY HONOUR SPOTLIGHT MODAL */}
      {activeTopper && (
        <div
          onClick={() => setSpotlightIdx(null)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSpotlightIdx((prev) => (prev > 0 ? prev - 1 : filteredToppers.length - 1));
            }}
            className="absolute left-3 sm:left-6 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center backdrop-blur-md cursor-pointer"
            aria-label="Previous Topper"
          >
            <ChevronLeft size={24} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border-2 border-[#D4AF37] text-slate-800"
          >
            <div className="bg-[#0C1D3F] px-6 py-4 flex items-center justify-between border-b-2 border-[#CAD182]">
              <div className="flex items-center gap-2 text-[#CAD182] text-xs font-black uppercase tracking-wider">
                <Trophy size={15} className="text-[#D4AF37]" />
                <span>Academic Topper • Session {activeTopper.session}</span>
              </div>
              <button
                onClick={() => setSpotlightIdx(null)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
              <div className="w-40 h-44 rounded-2xl overflow-hidden border-2 border-[#D4AF37] shadow-lg shrink-0 bg-slate-900">
                <img
                  src={activeTopper.image}
                  alt={activeTopper.nameEn}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="space-y-2.5 text-center sm:text-left flex-1">
                <span className="inline-block px-3 py-1 rounded-full bg-[#F7F8F0] border border-[#D6DC9F] text-[#5C6225] text-xs font-black uppercase tracking-wider">
                  {activeTopper.courseEn} • {activeTopper.coursePa}
                </span>

                <h3 className="text-2xl font-black text-[#0C1D3F]">{activeTopper.nameEn}</h3>
                <p className="font-gurmukhi text-lg font-bold text-[#5C6225]">
                  {activeTopper.namePa}
                </p>

                <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs sm:text-sm text-slate-700">
                  <div>
                    <strong className="text-[#0C1D3F]">Father&apos;s Name:</strong> {activeTopper.fatherEn}{' '}
                    <span className="font-gurmukhi text-slate-500">({activeTopper.fatherPa})</span>
                  </div>
                  <div>
                    <strong className="text-[#0C1D3F]">University Exam Roll No.:</strong>{' '}
                    <span className="font-mono font-bold text-[#0C1D3F] bg-[#F7F8F0] px-2 py-0.5 rounded">
                      {activeTopper.rollNo}
                    </span>
                  </div>
                  <div>
                    <strong className="text-[#0C1D3F]">College:</strong> Government College, Dera Bassi
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setSpotlightIdx((prev) => (prev < filteredToppers.length - 1 ? prev + 1 : 0));
            }}
            className="absolute right-3 sm:right-6 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center backdrop-blur-md cursor-pointer"
            aria-label="Next Topper"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </section>
  );
};

export default AcademicToppers;
