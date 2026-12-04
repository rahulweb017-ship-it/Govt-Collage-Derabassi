import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import YouthFestivalSection from '../components/sections/YouthFestivalSection';
import {
  Home,
  ChevronRight,
  ChevronLeft,
  Users,
  Sparkles,
  Award,
  HeartHandshake,
  Briefcase,
  Trophy,
  Theater,
  Megaphone,
  GraduationCap,
  Camera,
  Newspaper,
  Maximize2,
  X,
  Phone,
  Mail,
  Building2,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

const coreObjectives = [
  {
    number: '01',
    title: 'Foster Leadership and Teamwork',
    description:
      'Provide students with a structured environment to manage events, lead initiatives, and collaborate effectively with diverse peer groups.',
    icon: Users
  },
  {
    number: '02',
    title: 'Nurture Creativity and Talent',
    description:
      'Create a dynamic platform for students to discover, refine, and express their latent skills in arts, crafts, music, debate, and culture.',
    icon: Sparkles
  },
  {
    number: '03',
    title: 'Cultivate Civic and Social Responsibility',
    description:
      'Inculcate a strong sense of patriotism, national integration, and social awareness through community engagement, volunteering, and outreach programs.',
    icon: HeartHandshake
  },
  {
    number: '04',
    title: 'Enhance Life Skills and Employability',
    description:
      'Run workshops and training sessions focused on boosting self-confidence, improving communication, and developing professional problem-solving abilities.',
    icon: Briefcase
  },
  {
    number: '05',
    title: 'Provide Competitive Exposure',
    description:
      'Prepare and motivate students to represent the college at zonal, university, state, and national level youth festivals and talent competitions.',
    icon: Trophy
  }
];

const typicalActivities = [
  {
    number: '01',
    title: 'Cultural Events & Festivals',
    description: 'Hosting talent shows, open mics, drama acts, and art displays.',
    highlights: ['Talent Shows & Open Mics', 'Mime, Mimicry & Drama Acts', 'Folk Arts, Crafts & Heritage Displays'],
    icon: Theater
  },
  {
    number: '02',
    title: 'Social Awareness Campaigns',
    description: 'Driving community programs focused on health, environmental sustainability, and civic duties.',
    highlights: ['Health & Anti-Drug Drives', 'Environmental Sustainability', 'Civic Duties & Outreach'],
    icon: Megaphone
  },
  {
    number: '03',
    title: 'Skill Development Workshops',
    description: 'Organizing guest lectures.',
    highlights: ['Interactive Guest Lectures', 'Communication & Confidence Building', 'Career & Problem-Solving Sessions'],
    icon: GraduationCap
  }
];

const galleryItems = [
  {
    id: 'yc-1',
    type: 'stage',
    badge: '1st Prize • Mime',
    title: 'First Place Winning Mime Performance — Zonal Youth Festival',
    subtitle: 'Ropar–Fatehgarh Sahib Zone • Punjabi University, Patiala',
    description:
      'Government College Dera Bassi students clinching 1st Prize in Mime for the second consecutive year at Sri Guru Tegh Bahadur Khalsa College, Sri Anandpur Sahib.',
    src: '/images/images/WhatsApp%20Image%202026-11-03%20at%2011.30.58%20AM.jpeg'
  },
  {
    id: 'yc-2',
    type: 'stage',
    badge: 'Cultural Heritage',
    title: 'Traditional Punjabi Folk & Heritage Ensemble',
    subtitle: 'Cultural Representation • Government College Dera Bassi',
    description:
      'Youth Club cultural team dressed in vibrant traditional Punjabi Phulkari attire representing folk arts and heritage at the Zonal Youth & Folk Festival.',
    src: '/images/images/WhatsApp%20Image%202026-11-03%20at%2011.30.59%20AM.jpeg'
  },
  {
    id: 'yc-3',
    type: 'stage',
    badge: 'Trophy Ceremony',
    title: 'Championship Trophy Presentation on Stage',
    subtitle: 'Zonal Youth & Folk Festival • 16–19 October',
    description:
      'Winning students and faculty mentors receiving trophies on stage at the Punjabi University Patiala Ropar–Fatehgarh Sahib Zonal Youth & Folk Festival.',
    src: '/images/images/WhatsApp%20Image%202026-11-03%20at%2011.31.00%20AM.jpeg'
  },
  {
    id: 'yc-4',
    type: 'press',
    badge: 'Press Coverage',
    title: 'GCDB Students Win Multiple Awards at Zonal Youth Festival',
    subtitle: '83 Students • 44 Competitions • 65 Participating Colleges',
    description:
      'Regional press coverage highlighting 1st Prize in Mime and Paranda Making, 2nd in Mimicry, and 3rd in Bhand, Folk Instrument, Group Shabad, Literary Song, Crochet, Nala, Pakhi & Chhikku Making.',
    src: '/images/images/WhatsApp%20Image%202026-11-03%20at%2011.31.00%20AM%20(1).jpeg'
  },
  {
    id: 'yc-5',
    type: 'press',
    badge: 'Punjabi Press',
    title: 'Outstanding Performance by GCDB Students in Zonal Youth Festival',
    subtitle: 'Principal Smt. Vinita Rao Congratulates Winning Teams',
    description:
      'Punjabi press report featuring all medal-winning students across theatre, music, and traditional Punjabi folk craft competitions.',
    src: '/images/images/WhatsApp%20Image%202026-11-03%20at%2011.31.01%20AM.jpeg'
  },
  {
    id: 'yc-6',
    type: 'press',
    badge: 'Sky Hawk Times',
    title: 'Second Consecutive Year First Position in Mime',
    subtitle: 'Sky Hawk Times • SAS Nagar (Mohali)',
    description:
      'Headline coverage celebrating Government College Dera Bassi retaining its 1st Place crown in Mime along with 1st in Paranda Making and 2nd in Mimicry.',
    src: '/images/images/WhatsApp%20Image%202026-11-03%20at%2011.31.01%20AM%20(1).jpeg'
  },
  {
    id: 'yc-7',
    type: 'press',
    badge: 'Dainik Bhaskar',
    title: 'Mohali Bhaskar Feature: Mime Champions & Folk Arts Winners',
    subtitle: 'Dainik Bhaskar • Mohali Edition',
    description:
      'Detailed coverage of student talent in theatrical mime, mimicry, folk instruments, group shabad, and traditional Punjabi handicrafts.',
    src: '/images/images/WhatsApp%20Image%202026-11-03%20at%2011.31.01%20AM%20(2).jpeg'
  },
  {
    id: 'yc-8',
    type: 'press',
    badge: 'Punjab Kesari',
    title: 'Chandigarh Kesari: Winning Contingent with Principal Smt. Vinita Rao',
    subtitle: 'Punjab Kesari • Chandigarh Edition',
    description:
      'Felicitation of the prize-winning Youth Club & Cultural contingent with Principal Smt. Vinita Rao at Government College, Dera Bassi.',
    src: '/images/images/WhatsApp%20Image%202026-11-03%20at%2011.31.02%20AM.jpeg'
  },
  {
    id: 'yc-9',
    type: 'press',
    badge: 'Dainik Savera',
    title: 'Dainik Savera Times: GCDB Retains Top Spot in Mime',
    subtitle: 'Dainik Savera Times • Chandigarh Main',
    description:
      'Coverage recognizing the holistic development of students through participation in university-level youth and folk festivals.',
    src: '/images/images/WhatsApp%20Image%202026-11-03%20at%2011.31.03%20AM.jpeg'
  }
];

export default function YouthClubPage({ initialSection = null }) {
  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'stage' | 'press'
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const targetId =
      location.hash === '#youth-festival' || initialSection === 'youth-festival'
        ? 'youth-festival'
        : location.hash
          ? location.hash.replace('#', '')
          : null;

    if (targetId) {
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [location.hash, initialSection]);

  const filteredGallery = galleryItems.filter((item) =>
    activeFilter === 'all' ? true : item.type === activeFilter
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIdx === null) return;
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) => (prev > 0 ? prev - 1 : filteredGallery.length - 1));
      }
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev < filteredGallery.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIdx, filteredGallery.length]);

  const activeLightboxItem = lightboxIdx !== null ? filteredGallery[lightboxIdx] : null;

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-800 font-sans selection:bg-[#CAD182]/30 selection:text-[#0C1D3F]">
      {/* 1. HERO BANNER */}
      <section className="relative bg-[#0C1D3F] text-white pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden border-b-4 border-[#CAD182]">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/images/WhatsApp%20Image%202026-11-03%20at%2011.30.58%20AM.jpeg"
            alt="Government College Dera Bassi Youth Club Stage Performance"
            className="w-full h-full object-cover object-center scale-105 filter brightness-35 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C1D3F]/95 via-[#0C1D3F]/90 to-[#0C1D3F]/75 backdrop-blur-[1px]" />
          <div className="absolute inset-0 bg-phulkari-pattern opacity-10 pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 mb-6 sm:mb-8 font-medium">
            <Link to="/" className="flex items-center gap-1 hover:text-[#CAD182] transition-colors">
              <Home size={15} />
              <span>Home</span>
            </Link>
            <ChevronRight size={14} className="text-slate-400" />
            <span className="text-slate-300">Extra Curricular</span>
            <ChevronRight size={14} className="text-slate-400" />
            <span className="text-[#CAD182] font-semibold">Youth Club</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Text */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-1.5 bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider shadow-xs">
                  <Sparkles size={13} />
                  <span>Extra Curricular Wing</span>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md text-white px-3.5 py-1 rounded-full text-xs font-semibold border border-white/20">
                  <Award size={13} className="text-[#CAD182]" />
                  <span>Leadership, Culture &amp; Talent</span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-display">
                College Youth Club
              </h1>

              <p className="font-gurmukhi text-lg sm:text-2xl text-[#E5C07B] font-semibold">
                ਕਾਲਜ ਯੂਥ ਕਲੱਬ ਅਤੇ ਯੁਵਕ ਮੇਲਾ • ਸਰਕਾਰੀ ਕਾਲਜ, ਡੇਰਾ ਬੱਸੀ
              </p>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                The primary aim of a college youth club is to channelize student energy into constructive avenues, fostering holistic personal development while empowering young people to become self-reliant, responsible citizens. It serves as the college&apos;s cultural training ground—preparing and mentoring students to shine in Zonal, Inter-Zonal, and Punjab State Inter-Varsity Youth Festivals.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#youth-festival"
                  className="inline-flex items-center gap-2 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all"
                >
                  <Trophy size={16} />
                  <span>Youth Festival (2025–26)</span>
                </a>
                <a
                  href="#youth-club-gallery"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl border border-white/25 backdrop-blur-xs transition-all"
                >
                  <Camera size={15} />
                  <span>Photo &amp; Press Gallery</span>
                </a>
                <a
                  href="#core-objectives"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl border border-white/25 backdrop-blur-xs transition-all"
                >
                  <span>Core Objectives</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>

            {/* Right Featured Visual Collage */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-3">
                <div
                  onClick={() => {
                    setActiveFilter('all');
                    setLightboxIdx(0);
                  }}
                  className="col-span-2 aspect-[16/10] rounded-2xl overflow-hidden border-2 border-[#CAD182]/50 shadow-2xl relative group cursor-pointer"
                >
                  <img
                    src="/images/images/WhatsApp%20Image%202026-11-03%20at%2011.30.58%20AM.jpeg"
                    alt="GCDB 1st Prize Winning Mime Team"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-2.5 left-2.5 bg-[#0C1D3F]/90 backdrop-blur-xs text-[#CAD182] text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border border-[#CAD182]/40">
                    1st Prize • Mime (2nd Consecutive Year)
                  </div>
                </div>

                <div
                  onClick={() => {
                    setActiveFilter('all');
                    setLightboxIdx(1);
                  }}
                  className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/20 shadow-lg relative group cursor-pointer"
                >
                  <img
                    src="/images/images/WhatsApp%20Image%202026-11-03%20at%2011.30.59%20AM.jpeg"
                    alt="Traditional Punjabi Folk Ensemble"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div
                  onClick={() => {
                    setActiveFilter('all');
                    setLightboxIdx(2);
                  }}
                  className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/20 shadow-lg relative group cursor-pointer"
                >
                  <img
                    src="/images/images/WhatsApp%20Image%202026-11-03%20at%2011.31.00%20AM.jpeg"
                    alt="Trophy Presentation on Stage"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Achievement Stat Strip */}
          <div className="mt-10 pt-8 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: '83', label: 'GCDB Students Participated' },
              { value: '44', label: 'Competitive Events Entered' },
              { value: '1st', label: 'Mime & Paranda Making' },
              { value: '65', label: 'Zonal Colleges Competed' }
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white/5 backdrop-blur-xs border border-white/10 rounded-2xl p-4 text-center"
              >
                <div className="text-2xl sm:text-3xl font-black text-[#CAD182]">{stat.value}</div>
                <div className="text-xs text-slate-300 font-medium mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN CONTENT CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-16">
        {/* 2. PRIMARY AIM & PURPOSE */}
        <section className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F]">
                <Users size={14} />
                <span>Primary Aim &amp; Vision</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
                Empowering Youth Beyond the Classroom
              </h2>

              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                The primary aim of a college youth club is to channelize student energy into constructive avenues, fostering holistic personal development while empowering young people to become self-reliant, responsible citizens.
              </p>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                It serves as a vital bridge between formal academic education and the practical social, emotional, and leadership skills required in adult life. Through year-round talent discovery, auditions, and guided rehearsals, the College Youth Club trains and prepares students to represent Government College, Dera Bassi at Zonal, Inter-Zonal, and Punjab State Inter-Varsity Youth Festivals.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md relative">
                <img
                  src="/images/images/WhatsApp%20Image%202026-11-03%20at%2011.30.59%20AM.jpeg"
                  alt="Government College Dera Bassi Youth Club Cultural Team"
                  className="w-full h-64 sm:h-72 object-cover"
                />
                <div className="bg-[#0C1D3F] text-white px-4 py-3 text-xs font-semibold flex items-center justify-between">
                  <span>Cultural &amp; Heritage Representation</span>
                  <span className="text-[#CAD182] font-bold">GCDB Youth Club</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. CORE OBJECTIVES OF A COLLEGE YOUTH CLUB */}
        <section id="core-objectives" className="space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
              <Award size={14} />
              <span>5 Foundational Pillars</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
              Core Objectives of a College Youth Club
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Structured initiatives designed to build confident leaders, creative thinkers, and socially conscious graduates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreObjectives.map((obj) => {
              const Icon = obj.icon;
              return (
                <div
                  key={obj.number}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-[#0C1D3F] text-[#CAD182] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                        <Icon size={22} />
                      </div>
                      <span className="text-xs font-black text-[#5C6225] bg-[#F7F8F0] border border-[#D6DC9F] px-3 py-1 rounded-full">
                        Objective {obj.number}
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-[#0C1D3F] mb-2.5 leading-snug">
                      {obj.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {obj.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. TYPICAL ACTIVITIES RUN BY COLLEGE YOUTH CLUBS */}
        <section className="bg-[#0C1D3F] text-white rounded-3xl p-7 sm:p-12 shadow-xl relative overflow-hidden border border-slate-700/40">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#CAD182]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#CAD182] bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15 mb-3">
                <Sparkles size={14} />
                <span>Action &amp; Engagement</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
                Typical Activities Run by College Youth Clubs
              </h2>
              <p className="text-slate-300 text-sm sm:text-base mt-2">
                To achieve these goals, clubs routinely organize:
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {typicalActivities.map((act) => {
                const Icon = act.icon;
                return (
                  <div
                    key={act.number}
                    className="bg-white/5 hover:bg-white/10 backdrop-blur-xs rounded-2xl p-6 sm:p-7 border border-white/15 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-12 h-12 rounded-2xl bg-[#CAD182] text-[#0C1D3F] flex items-center justify-center shadow-md">
                          <Icon size={22} />
                        </div>
                        <span className="text-2xl font-black text-white/20">{act.number}</span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-black text-white mb-2.5">
                        {act.title}
                      </h3>

                      <p className="text-sm text-slate-200 leading-relaxed mb-5">
                        {act.description}
                      </p>
                    </div>

                    <div className="space-y-2 pt-4 border-t border-white/10">
                      {act.highlights.map((h, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                          <CheckCircle2 size={14} className="text-[#CAD182] shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. YOUTH FESTIVAL & CULTURAL ACTIVITIES (UNDER YOUTH CLUB — SESSION 2025-26) */}
        <YouthFestivalSection />

        {/* 6. YOUTH CLUB & YOUTH FESTIVAL PHOTO & PRESS GALLERY */}
        <section id="youth-club-gallery" className="scroll-mt-40 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
                <Camera size={14} />
                <span>Moments &amp; Media Recognition</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
                Youth Club Showcase &amp; Press Coverage
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl">
                Celebrating our students&apos; acclaimed performances and Zonal Youth &amp; Folk Festival victories across theatre, folk arts, and cultural competitions.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="inline-flex items-center gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200 shadow-2xs self-start">
              {[
                { id: 'all', label: `All Highlights (${galleryItems.length})` },
                { id: 'stage', label: 'Stage & Cultural (3)' },
                { id: 'press', label: 'Press Clippings (6)' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveFilter(tab.id);
                    setLightboxIdx(null);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeFilter === tab.id
                      ? 'bg-[#0C1D3F] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#0C1D3F]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Image Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => setLightboxIdx(idx)}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col"
              >
                <div className="aspect-[4/3] bg-slate-900 relative overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                      item.type === 'press' ? 'object-cover object-top' : 'object-cover object-center'
                    }`}
                  />
                  <div className="absolute top-3 left-3 bg-[#0C1D3F]/90 backdrop-blur-xs text-[#CAD182] text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#CAD182]/40 flex items-center gap-1">
                    {item.type === 'press' ? <Newspaper size={11} /> : <Camera size={11} />}
                    <span>{item.badge}</span>
                  </div>
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-[#0C1D3F] text-xs font-bold px-3.5 py-2 rounded-full flex items-center gap-1.5 shadow-lg">
                      <Maximize2 size={13} />
                      <span>View Full Image</span>
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <div className="text-[11px] font-bold text-[#5C6225] mb-1">
                      {item.subtitle}
                    </div>
                    <h3 className="text-base font-bold text-[#0C1D3F] leading-snug group-hover:text-[#5C6225] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. JOIN YOUTH CLUB & CONTACT */}
        <section className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] border border-[#D6DC9F] px-3 py-1 rounded-full mb-3">
                <Building2 size={13} />
                <span>Join Youth Club</span>
              </div>
              <h3 className="text-xl font-black text-[#0C1D3F]">
                Ready to Showcase Your Talent?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Open to all regular students of B.A., B.Com, B.Com (Hons), B.Sc., BCA, and M.Com at Government College, Dera Bassi.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                <Users size={16} className="text-[#5C6225] shrink-0" />
                <span><strong>Coordination:</strong> Youth Club &amp; Cultural Committee</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                <Phone size={16} className="text-[#5C6225] shrink-0" />
                <span><strong>College Office:</strong> 01762-295167</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                <Mail size={16} className="text-[#5C6225] shrink-0" />
                <span><strong>Email:</strong> gcderabassi@gmail.com</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-3 justify-center">
              <a
                href="#youth-festival"
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-[#0C1D3F] hover:bg-[#162B5B] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>Youth Festival Report (2025–26)</span>
                <ArrowRight size={14} className="text-[#CAD182]" />
              </a>
              <Link
                to="/extra-curricular/nss"
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b5bd65] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>Explore NSS Wing</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* LIGHTBOX MODAL */}
      {activeLightboxItem && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 select-none"
        >
          {/* Top Bar */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20 text-white">
            <span className="text-xs sm:text-sm font-bold bg-white/15 px-3.5 py-1.5 rounded-full backdrop-blur-md">
              {lightboxIdx + 1} / {filteredGallery.length} • {activeLightboxItem.badge}
            </span>
            <button
              onClick={() => setLightboxIdx(null)}
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center backdrop-blur-md cursor-pointer"
              aria-label="Close Preview"
            >
              <X size={20} />
            </button>
          </div>

          {/* Previous Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((prev) => (prev > 0 ? prev - 1 : filteredGallery.length - 1));
            }}
            className="absolute left-3 sm:left-6 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center backdrop-blur-md cursor-pointer"
            aria-label="Previous Image"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Image & Caption */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full flex flex-col items-center gap-4"
          >
            <img
              src={activeLightboxItem.src}
              alt={activeLightboxItem.title}
              className="max-w-full max-h-[72vh] object-contain rounded-2xl shadow-2xl bg-black/40"
            />
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-5 py-3.5 text-center max-w-2xl">
              <h4 className="text-sm sm:text-base font-bold text-white">
                {activeLightboxItem.title}
              </h4>
              <p className="text-xs text-slate-300 mt-1">{activeLightboxItem.description}</p>
            </div>
          </div>

          {/* Next Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((prev) => (prev < filteredGallery.length - 1 ? prev + 1 : 0));
            }}
            className="absolute right-3 sm:right-6 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center backdrop-blur-md cursor-pointer"
            aria-label="Next Image"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </div>
  );
}
