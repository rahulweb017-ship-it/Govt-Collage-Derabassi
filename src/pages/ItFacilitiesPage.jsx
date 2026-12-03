import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  ChevronLeft,
  BookOpen,
  Laptop,
  Building2,
  Monitor,
  Wifi,
  ShieldCheck,
  Video,
  Zap,
  Tv,
  Camera,
  Maximize2,
  X,
  Award,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Users
} from 'lucide-react';

const itPillars = [
  {
    number: '01',
    title: 'Modern Computer Laboratories',
    description:
      'Dedicated air-conditioned Computer Science & Applications laboratories upgraded with ₹14.26 Lac (RUSA-1) and ₹23.02 Lac (PM-USHA) in new desktop computers, printers, and licensed academic software.',
    icon: Monitor
  },
  {
    number: '02',
    title: 'Smart Classrooms & Virtual Classroom',
    description:
      'Interactive smart boards, PeopleLink e-Podium digital lecterns, ceiling-mounted projectors, and audio-visual conferencing equipment installed under RUSA-1 (₹14.48 Lac) for interactive NEP 2020 teaching.',
    icon: Tv
  },
  {
    number: '03',
    title: 'E-Content & Lecture Recording Studio',
    description:
      'Dedicated Photography & Allied Recording Room developed under PM-USHA (₹4.95 Lac) enabling faculty to produce high-definition digital lectures, tutorials, and open educational content.',
    icon: Video
  },
  {
    number: '04',
    title: 'Fully Wi-Fi Enabled Campus',
    description:
      'Seamless, high-speed campus-wide Wi-Fi and structured broadband connectivity spanning the Administrative Block, all Academic Blocks, Commerce Block, Amrita Pritam Memorial Library & Study Hub, and departmental computer laboratories (PM-USHA ₹4 Lac).',
    icon: Wifi
  },
  {
    number: '05',
    title: '32 IP CCTV Campus Surveillance',
    description:
      'Comprehensive 24×7 security network featuring 32 high-definition IP CCTV cameras, NVR storage, PoE switches, and centralized monitoring covering corridors, Student Center, Canteen, and Sports Track.',
    icon: ShieldCheck
  },
  {
    number: '06',
    title: 'Online UPS & Clean Power Backup',
    description:
      'Dedicated Online UPS backup systems (₹4.50 Lac PM-USHA) paired with the campus 80 KVA Silent Generator and 25KW Rooftop Solar Plant to guarantee zero downtime during examinations and practicals.',
    icon: Zap
  }
];

const itCommittee = [
  { name: 'Smt. Simratjeet Kaur', role: 'Computer Website / E-Learning / E-Resource' },
  { name: 'Shri Ravinderjeet', role: 'Computer Website / E-Learning / E-Resource' },
  { name: 'Smt. Tarandeep Kaur', role: 'Computer Website / E-Learning / E-Resource' },
  { name: 'Dr. Nancy', role: 'Computer Website / E-Learning / E-Resource' }
];

const itGallery = [
  {
    src: '/images/rusa-pmusha/pmusha-image17.jpg',
    title: 'Newly Equipped Computer Laboratory',
    caption: 'Brand-new desktop systems and workstations procured under the PM-USHA Equipment Grant (₹23.02 Lac).'
  },
  {
    src: '/images/rusa-pmusha/rusa-image18.jpg',
    title: 'Smart Classroom & Virtual Classroom (PeopleLink e-Podium)',
    caption: 'Interactive smart board, PeopleLink digital e-Podium, and AV conferencing system installed under RUSA-1 (₹14.48 Lac).'
  },
  {
    src: '/images/rusa-pmusha/pmusha-image20.jpg',
    title: '32 IP CCTV Live Campus Monitoring Network',
    caption: 'Multi-camera IP surveillance covering Waiting Hall, Student Center, Sports Track, and College Canteen.'
  },
  {
    src: '/images/rusa-pmusha/pmusha-image23.jpg',
    title: 'Interactive Smart Display in Departmental Studio',
    caption: 'Large-format interactive flat panel deployed for visual presentations and creative instruction.'
  }
];

export default function ItFacilitiesPage() {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (lightboxIdx === null) return;
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((p) => (p + 1) % itGallery.length);
      if (e.key === 'ArrowLeft') setLightboxIdx((p) => (p - 1 + itGallery.length) % itGallery.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  const activePhoto = lightboxIdx !== null ? itGallery[lightboxIdx] : null;

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-800 font-sans selection:bg-[#CAD182]/30 selection:text-[#0C1D3F]">
      {/* 1. HERO BANNER (SINGLE-COLOR SOLID WHITE HEADING) */}
      <section className="relative bg-[#0C1D3F] text-white pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden border-b-4 border-[#CAD182]">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/rusa-pmusha/rusa-image18.jpg"
            alt="Smart Classroom and IT Facilities — Government College Dera Bassi"
            className="w-full h-full object-cover object-center scale-105 filter brightness-30 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C1D3F]/95 via-[#0C1D3F]/90 to-[#0C1D3F]/80 backdrop-blur-[1px]" />
          <div className="absolute inset-0 bg-phulkari-pattern opacity-10 pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 mb-6 font-medium">
            <Link to="/" className="flex items-center gap-1 hover:text-[#CAD182] transition-colors">
              <Home size={15} />
              <span>Home</span>
            </Link>
            <ChevronRight size={14} className="text-slate-400" />
            <span className="text-slate-300">Infrastructure</span>
            <ChevronRight size={14} className="text-slate-400" />
            <span className="text-[#CAD182] font-semibold">IT Facilities</span>
          </nav>

          {/* Infrastructure Sub-Navigation Pills */}
          <div className="flex flex-wrap gap-2 mb-7">
            <Link
              to="/infrastructure/library"
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl text-xs font-bold border border-white/20 transition-colors"
            >
              <BookOpen size={14} />
              <span>Library Infrastructure</span>
            </Link>
            <Link
              to="/infrastructure/it-facilities"
              className="inline-flex items-center gap-1.5 bg-[#CAD182] text-[#0C1D3F] px-4 py-2 rounded-xl text-xs font-black shadow-sm"
            >
              <Laptop size={14} />
              <span>IT Facilities</span>
            </Link>
            <Link
              to="/infrastructure/physical"
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl text-xs font-bold border border-white/20 transition-colors"
            >
              <Building2 size={14} />
              <span>Physical Infrastructure</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 bg-white/10 text-[#CAD182] px-3.5 py-1 rounded-full text-xs font-bold border border-white/20">
                <Sparkles size={13} />
                <span>Digital Campus • RUSA-1 &amp; PM-USHA Upgraded</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-display">
                IT Facilities
              </h1>

              <p className="font-gurmukhi text-lg sm:text-2xl text-[#E5C07B] font-semibold">
                ਆਈ.ਟੀ. ਸਹੂਲਤਾਂ, ਕੰਪਿਊਟਰ ਲੈਬ ਅਤੇ ਸਮਾਰਟ ਕਲਾਸਰੂਮ • ਸਰਕਾਰੀ ਕਾਲਜ, ਡੇਰਾ ਬੱਸੀ
              </p>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                Empowering students with modern ICT infrastructure — from newly upgraded computer laboratories and smart virtual classrooms to campus-wide Wi-Fi, e-content recording studios, Online UPS power protection, and 32 IP CCTV security cameras.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[
                  { value: '100% Wi-Fi', label: 'Fully Wi-Fi Enabled Campus' },
                  { value: '₹37+ Lac', label: 'IT & Computer Upgrades' },
                  { value: '32 IP', label: 'CCTV Campus Cameras' },
                  { value: 'Smart Labs', label: 'e-Podium & Online UPS' }
                ].map((stat, idx) => (
                  <div key={idx} className="p-3 rounded-2xl bg-white/10 border border-white/15">
                    <div className="text-base sm:text-lg font-black text-[#CAD182]">{stat.value}</div>
                    <div className="text-[11px] text-slate-200 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                onClick={() => setLightboxIdx(0)}
                className="bg-white rounded-3xl p-3 border-2 border-[#CAD182]/60 shadow-2xl cursor-pointer group overflow-hidden"
              >
                <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 relative">
                  <img
                    src="/images/rusa-pmusha/pmusha-image17.jpg"
                    alt="Computer Laboratory Government College Dera Bassi"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#0C1D3F]/90 text-[#CAD182] text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full">
                    PM-USHA Computer Lab
                  </div>
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-[#0C1D3F] text-xs font-bold px-3.5 py-2 rounded-full flex items-center gap-1.5 shadow-lg">
                      <Maximize2 size={14} /> Open IT Gallery
                    </span>
                  </div>
                </div>
                <div className="px-3 pt-3 pb-1 flex items-center justify-between text-xs text-[#0C1D3F] font-bold">
                  <span>Modern Computer Labs &amp; Smart Classrooms</span>
                  <span className="text-[#5C6225]">ICT Wing</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-16">
        {/* 1B. FULLY WI-FI ENABLED CAMPUS SPOTLIGHT */}
        <section className="bg-[#0C1D3F] text-white rounded-3xl p-7 sm:p-10 shadow-xl border-2 border-[#CAD182]/40 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#CAD182]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                <Wifi size={14} />
                <span>Campus-Wide High-Speed Connectivity</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Fully Wi-Fi Enabled Campus
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                Government College, Dera Bassi operates as a <strong>Fully Wi-Fi Enabled Campus</strong>, providing students and faculty with high-speed wireless internet access for online research, ONOS / NDLI / SWAYAM e-learning, NEP 2020 digital projects, and university examination &amp; scholarship portals.
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {[
                'Administrative Block',
                'All Academic & Commerce Blocks',
                'Library & AC Study Hub',
                'Computer & Science Labs',
                'Smart & Virtual Classrooms',
                'Student Common Zones'
              ].map((zone, idx) => (
                <div
                  key={idx}
                  className="bg-white/10 border border-white/15 rounded-xl px-3.5 py-2.5 flex items-center gap-2 text-xs font-bold text-white"
                >
                  <CheckCircle2 size={14} className="text-[#CAD182] shrink-0" />
                  <span>{zone}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. SIX CORE IT PILLARS */}
        <section className="space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
              <Laptop size={14} />
              <span>Campus ICT Ecosystem</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
              Digital &amp; Computing Facilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {itPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.number}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-lg transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-[#0C1D3F] text-[#CAD182] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                        <Icon size={22} />
                      </div>
                      <span className="text-xs font-black text-[#5C6225] bg-[#F7F8F0] border border-[#D6DC9F] px-3 py-1 rounded-full">
                        {pillar.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-[#0C1D3F] mb-2 leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. IT INFRASTRUCTURE PHOTO GALLERY */}
        <section className="space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
              <Camera size={14} />
              <span>Campus ICT Showcase</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
              Labs, Smart Classrooms &amp; Surveillance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {itGallery.map((photo, idx) => (
              <div
                key={photo.src}
                onClick={() => setLightboxIdx(idx)}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-xl transition-all cursor-pointer group flex flex-col"
              >
                <div className="aspect-[16/9] overflow-hidden bg-slate-100 relative">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-[#0C1D3F] text-xs font-bold px-3.5 py-2 rounded-full flex items-center gap-1.5 shadow-lg">
                      <Maximize2 size={13} /> View Full Photo
                    </span>
                  </div>
                </div>
                <div className="p-5 space-y-1.5">
                  <h3 className="text-base font-black text-[#0C1D3F] leading-snug">{photo.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{photo.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. IT INVESTMENT SUMMARY & COMMITTEE */}
        <section className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F]">
                <CheckCircle2 size={14} />
                <span>Continuous Digital Modernization</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
                Supporting NEP 2020 &amp; Digital Governance
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Our IT backbone supports online admissions through the Punjab Higher Education Portal, Punjabi University examination portals, AISHE (`C-22140`) reporting, GeM/PFMS financial transparency, and hands-on programming, accounting, and multimedia training across all 20 departments.
              </p>
              <div className="pt-2">
                <Link
                  to="/rusa-pm-usha"
                  className="inline-flex items-center gap-2 bg-[#0C1D3F] hover:bg-[#162B5B] text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl transition-colors"
                >
                  <span>View Full RUSA / PM-USHA Equipment Expenditure</span>
                  <ArrowRight size={15} className="text-[#CAD182]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-slate-200/90 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#5C6225]">
                      Session 2026–27 • Committee #17
                    </span>
                    <h3 className="text-base font-black text-[#0C1D3F]">
                      Computer Website &amp; E-Learning Committee
                    </h3>
                  </div>
                  <Users size={20} className="text-[#5C6225]" />
                </div>

                <div className="space-y-2.5">
                  {itCommittee.map((m, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200/80"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#0C1D3F] text-[#CAD182] text-xs font-black flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div>
                        <div className="text-sm font-bold text-[#0C1D3F]">{m.name}</div>
                        <div className="text-[11px] text-slate-500">{m.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NEXT INFRASTRUCTURE LINK */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-slate-200">
          <Link
            to="/infrastructure/library"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0C1D3F] hover:text-[#5C6225] transition-colors"
          >
            <span>← Library Infrastructure</span>
          </Link>
          <Link
            to="/infrastructure/physical"
            className="inline-flex items-center gap-2 bg-[#0C1D3F] hover:bg-[#162B5B] text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl transition-colors"
          >
            <span>Next: Physical Infrastructure</span>
            <ArrowRight size={15} className="text-[#CAD182]" />
          </Link>
        </div>
      </div>

      {/* LIGHTBOX MODAL */}
      {activePhoto && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-slate-950/92 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-hidden shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200">
              <div>
                <h4 className="text-sm sm:text-base font-black text-[#0C1D3F]">{activePhoto.title}</h4>
                <p className="text-xs text-slate-500">
                  Photo {lightboxIdx + 1} of {itGallery.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <div className="relative bg-slate-950 flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx - 1 + itGallery.length) % itGallery.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#0C1D3F] shadow-lg cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % itGallery.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#0C1D3F] shadow-lg cursor-pointer"
              >
                <ChevronRight size={20} />
              </button>
            </div>
            <div className="px-5 py-3.5 bg-[#FAF9F5] text-xs sm:text-sm text-slate-700 border-t border-slate-200">
              {activePhoto.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
