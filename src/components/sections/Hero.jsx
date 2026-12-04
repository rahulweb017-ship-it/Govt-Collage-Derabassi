import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Megaphone
} from 'lucide-react';
import { announcements as fallbackAnnouncements } from '../../data/content';
import { useCms } from '../../context/CmsContext';

const CtaButton = ({ href, className, children }) => {
  if (!href) return null;
  if (href.startsWith('http')) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {children}
      </a>
    );
  }
  if (href.startsWith('#')) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={className}>
      {children}
    </Link>
  );
};

const Hero = () => {
  const { slides: cmsSlides, notices: cmsNotices } = useCms();
  const slides = cmsSlides && cmsSlides.length > 0 ? cmsSlides : [];

  const tickerItems = React.useMemo(() => {
    const active = (cmsNotices || []).filter((n) => n.showInTicker !== false);
    return active.length > 0 ? active : fallbackAnnouncements;
  }, [cmsNotices]);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (currentSlide >= slides.length && slides.length > 0) {
      setCurrentSlide(0);
    }
  }, [slides.length, currentSlide]);

  // Auto-advance timer (6.5 seconds per slide)
  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);

    if (!isPausedByUser && slides.length > 1) {
      timerRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 6500);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentSlide, isPausedByUser, slides.length]);

  const handlePrev = () => {
    if (slides.length === 0) return;
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    if (slides.length === 0) return;
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div id="home" className="relative w-full overflow-hidden select-none">
      {/* 1. LIVE ANNOUNCEMENT MARQUEE STRIP AT TOP OF PAGE */}
      <div className="relative z-30 bg-[#0C1D3F] border-b-2 border-[#CAD182] shadow-md py-2 sm:py-2.5 overflow-hidden">
        <div className="section-container flex items-center gap-4">
          {/* Ticker Badge */}
          <div className="shrink-0 flex items-center gap-2 bg-[#CAD182] text-[#0C1D3F] text-xs font-black px-3 py-1 rounded-md uppercase tracking-wider shadow-sm">
            <Megaphone size={14} className="animate-bounce" />
            <span>Latest News</span>
          </div>

          {/* Scrolling Ticker Text */}
          <div className="flex-1 overflow-hidden whitespace-nowrap relative">
            <div className="inline-block animate-marquee hover:pause cursor-pointer text-xs sm:text-sm text-ivory-100 font-medium">
              {tickerItems.map((item, i) => {
                const targetUrl = item.attachmentUrl || item.link || '#news';
                return (
                  <a
                    key={item.id || i}
                    href={targetUrl}
                    target={targetUrl.startsWith('http') || targetUrl.endsWith('.pdf') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="inline-flex items-center mr-8"
                  >
                    <span className="text-[#CAD182] font-bold mr-1.5">●</span>
                    <span className="hover:text-[#CAD182] transition-colors">{item.title}</span>
                    {item.isNew && (
                      <span className="ml-2 bg-red-600 text-white text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">
                        New
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick All Notices Link */}
          <a
            href="#news"
            className="hidden md:inline-flex shrink-0 text-xs font-semibold text-[#CAD182] hover:text-white transition-colors uppercase tracking-wider"
          >
            All News →
          </a>
        </div>
      </div>

      {/* 2. MAIN PURE VISUAL SLIDER CONTAINER */}
      <div className="relative w-full aspect-[1.55/1] sm:aspect-[2.15/1] md:aspect-[2.35/1] lg:aspect-[2.5/1] min-h-[270px] sm:min-h-[340px] md:min-h-[400px] max-h-[820px] overflow-hidden bg-slate-900">
        {slides.map((slide, index) => {
          const isActive = index === currentSlide;
          const isCustom = slide.type === 'custom';
          const theme =
            slide.theme ||
            (slide.id === 'celebrating-bright-futures' ? 'light-olive' : 'navy-gold');

          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'auto'}
                decoding="async"
                className="w-full h-full object-cover object-center transform-gpu"
              />

              {/* THEME 1: NAVY & GOLD (CONVOCATION STYLE) */}
              {isCustom && theme === 'navy-gold' && (
                <div className="absolute inset-0 z-20 flex items-center pb-8 sm:pb-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#001433]/90 via-[#001433]/70 sm:via-transparent to-transparent pointer-events-none sm:hidden" />

                  <div className="relative z-10 w-full pl-12 sm:pl-16 md:pl-16 lg:pl-20 pr-12 sm:pr-6">
                    <div className="max-w-full sm:max-w-[56%] md:max-w-[48%] lg:max-w-[44%] xl:max-w-[36%] space-y-2 sm:space-y-3 md:space-y-3.5 lg:space-y-4">
                      {slide.eyebrow && (
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <span className="w-5 sm:w-10 h-[2.5px] sm:h-[3px] bg-[#D4AF37] rounded-full shrink-0" />
                          <span className="text-[9px] sm:text-[10px] md:text-xs lg:text-[12.5px] font-black uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#E5C07B] truncate">
                            {slide.eyebrow}
                          </span>
                        </div>
                      )}

                      <div className="space-y-1 sm:space-y-1.5 md:space-y-2 tracking-[-0.02em] leading-[1.16]">
                        {slide.headingLine1 && (
                          <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[52px] font-black text-white">
                            {slide.headingLine1}
                          </div>
                        )}
                        {slide.headingLine2 && (
                          <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[52px] font-black text-[#D4AF37]">
                            {slide.headingLine2}
                          </div>
                        )}
                      </div>

                      {slide.description && (
                        <p className="text-[11px] sm:text-xs md:text-sm lg:text-[15px] text-slate-100 font-medium leading-[1.4] line-clamp-2 sm:line-clamp-none">
                          {slide.description}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-0.5 sm:pt-1.5">
                        {slide.primaryBtnText && (
                          <CtaButton
                            href={slide.primaryBtnLink || '#academics'}
                            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-lg sm:rounded-xl text-[10px] sm:text-xs md:text-sm font-bold text-[#0C1D3F] bg-[#D4AF37] hover:bg-[#E5C07B] shadow-md hover:shadow-lg transition-all duration-200 active:scale-95"
                          >
                            <span>{slide.primaryBtnText}</span>
                            <span className="font-sans font-bold text-[10px] sm:text-xs">→</span>
                          </CtaButton>
                        )}
                        {slide.secondaryBtnText && (
                          <CtaButton
                            href={slide.secondaryBtnLink || '/about/history'}
                            className="inline-flex items-center justify-center px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-lg sm:rounded-xl text-[10px] sm:text-xs md:text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/40 backdrop-blur-xs shadow-sm transition-all duration-200 active:scale-95"
                          >
                            <span>{slide.secondaryBtnText}</span>
                          </CtaButton>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* THEME 2: LIGHT & OLIVE (CELEBRATING BRIGHT FUTURES STYLE) */}
              {isCustom && theme === 'light-olive' && (
                <div className="absolute inset-0 z-20 flex items-center pb-8 sm:pb-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#FAF9F5]/92 via-[#FAF9F5]/75 to-transparent pointer-events-none sm:hidden" />

                  <div className="relative z-10 w-full pl-12 sm:pl-16 md:pl-16 lg:pl-20 pr-12 sm:pr-6">
                    <div className="max-w-full sm:max-w-[54%] md:max-w-[46%] lg:max-w-[40%] space-y-2 sm:space-y-3 md:space-y-3.5 lg:space-y-4">
                      {slide.eyebrow && (
                        <div className="flex items-center gap-1.5 sm:gap-2.5">
                          <span className="w-5 sm:w-10 h-[2.5px] sm:h-[3px] bg-[#62751D] rounded-full shrink-0" />
                          <span className="text-[9px] sm:text-[10px] md:text-xs lg:text-[13px] font-black uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#0A1C3E] truncate">
                            {slide.eyebrow}
                          </span>
                          <span className="hidden sm:inline-block w-8 h-[2px] bg-[#758280] rounded-full shrink-0" />
                        </div>
                      )}

                      <div className="space-y-1 sm:space-y-1.5 md:space-y-2 tracking-[-0.02em] leading-[1.16]">
                        {slide.headingLine1 && (
                          <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-black text-[#0A1C3E]">
                            {slide.headingLine1}
                          </div>
                        )}
                        {slide.headingLine2 && (
                          <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-black text-[#62751D]">
                            {slide.headingLine2}
                          </div>
                        )}
                      </div>

                      {slide.description && (
                        <p className="text-[11px] sm:text-xs md:text-sm lg:text-[16px] text-[#0B1E43] font-medium leading-[1.4] max-w-sm sm:max-w-md line-clamp-2 sm:line-clamp-none">
                          {slide.description}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-2 sm:gap-3.5 pt-0.5 sm:pt-1.5">
                        {slide.primaryBtnText && (
                          <CtaButton
                            href={slide.primaryBtnLink || '#campus-life'}
                            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-lg sm:rounded-xl text-[10px] sm:text-xs md:text-sm font-bold text-white bg-[#62751D] hover:bg-[#506015] shadow-md hover:shadow-lg transition-all duration-200 active:scale-95"
                          >
                            <span>{slide.primaryBtnText}</span>
                            <span className="font-sans font-bold text-[10px] sm:text-sm">→</span>
                          </CtaButton>
                        )}
                        {slide.secondaryBtnText && (
                          <CtaButton
                            href={slide.secondaryBtnLink || '/about/history'}
                            className="inline-flex items-center justify-center px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-lg sm:rounded-xl text-[10px] sm:text-xs md:text-sm font-bold text-[#0A1C3E] bg-white border-2 border-[#0A1C3E] hover:bg-slate-50 shadow-sm hover:shadow-md transition-all duration-200 active:scale-95"
                          >
                            <span>{slide.secondaryBtnText}</span>
                          </CtaButton>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* THEME 3: DARK OVERLAY (UNIVERSAL PHOTO OVERLAY) */}
              {isCustom && theme === 'dark-overlay' && (
                <div className="absolute inset-0 z-20 flex items-center pb-8 sm:pb-6 bg-gradient-to-r from-[#0C1D3F]/90 via-[#0C1D3F]/65 to-transparent">
                  <div className="relative z-10 w-full pl-12 sm:pl-16 md:pl-16 lg:pl-20 pr-12 sm:pr-6">
                    <div className="max-w-full sm:max-w-[54%] md:max-w-[46%] lg:max-w-[40%] space-y-2 sm:space-y-3 md:space-y-3.5 lg:space-y-4">
                      {slide.eyebrow && (
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <span className="w-5 sm:w-10 h-[2.5px] sm:h-[3px] bg-[#CAD182] rounded-full shrink-0" />
                          <span className="text-[9px] sm:text-[10px] md:text-xs lg:text-[13px] font-black uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#CAD182] truncate">
                            {slide.eyebrow}
                          </span>
                        </div>
                      )}

                      <div className="space-y-1 sm:space-y-1.5 md:space-y-2 tracking-[-0.02em] leading-[1.16]">
                        {slide.headingLine1 && (
                          <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[54px] font-black text-white">
                            {slide.headingLine1}
                          </div>
                        )}
                        {slide.headingLine2 && (
                          <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[54px] font-black text-[#CAD182]">
                            {slide.headingLine2}
                          </div>
                        )}
                      </div>

                      {slide.description && (
                        <p className="text-[11px] sm:text-xs md:text-sm lg:text-[15px] text-slate-100 font-medium leading-[1.4] line-clamp-2 sm:line-clamp-none">
                          {slide.description}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-0.5 sm:pt-1.5">
                        {slide.primaryBtnText && (
                          <CtaButton
                            href={slide.primaryBtnLink || '#academics'}
                            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-lg sm:rounded-xl text-[10px] sm:text-xs md:text-sm font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b5bd65] shadow-md transition-all"
                          >
                            <span>{slide.primaryBtnText}</span>
                            <span>→</span>
                          </CtaButton>
                        )}
                        {slide.secondaryBtnText && (
                          <CtaButton
                            href={slide.secondaryBtnLink || '/about/history'}
                            className="inline-flex items-center justify-center px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-lg sm:rounded-xl text-[10px] sm:text-xs md:text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/40 backdrop-blur-xs transition-all"
                          >
                            <span>{slide.secondaryBtnText}</span>
                          </CtaButton>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* Previous Navigation Arrow (Left Side) */}
        <button
          onClick={handlePrev}
          aria-label="Previous Slide"
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-30 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white/90 hover:bg-white text-[#0A1C3E] shadow-md border border-slate-200/80 flex items-center justify-center transition-all duration-200 active:scale-95 hover:scale-105 cursor-pointer"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Next Navigation Arrow (Right Side) */}
        <button
          onClick={handleNext}
          aria-label="Next Slide"
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white/90 hover:bg-white text-[#0A1C3E] shadow-md border border-slate-200/80 flex items-center justify-center transition-all duration-200 active:scale-95 hover:scale-105 cursor-pointer"
        >
          <ChevronRight size={20} />
        </button>

        {/* Bottom Control Bar: Slide Indicator Dots + Play/Pause Button */}
        <div className="absolute bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 bg-[#0C1D3F]/75 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 shadow-lg">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentSlide
                  ? 'w-7 bg-[#CAD182]'
                  : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}

          <div className="w-[1px] h-3.5 bg-white/20 mx-1" />

          <button
            onClick={() => setIsPausedByUser((p) => !p)}
            aria-label={isPausedByUser ? 'Play Slideshow' : 'Pause Slideshow'}
            className="text-white/80 hover:text-[#CAD182] transition-colors p-0.5 cursor-pointer"
          >
            {isPausedByUser ? <Play size={13} /> : <Pause size={13} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
