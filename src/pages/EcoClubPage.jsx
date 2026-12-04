import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  ChevronLeft,
  Leaf,
  Sprout,
  Eye,
  Target,
  BookOpen,
  Sun,
  Droplets,
  Users,
  Award,
  Camera,
  Newspaper,
  Maximize2,
  X,
  Phone,
  Mail,
  Building2,
  ArrowRight,
  CheckCircle2,
  Recycle
} from 'lucide-react';

const visionBullets = [
  'Creating a culture where environmental stewardship is second nature.',
  'Transforming educational campuses into zero-waste, sustainable environments.',
  'Developing proactive leaders who advocate for ecological justice and sustainable policies in their broader communities.'
];

const missionItems = [
  {
    number: '01',
    title: 'Education and Awareness',
    description:
      'Spread knowledge about critical environmental issues such as climate change, biodiversity loss, deforestation, waste management, and energy conservation through seminars, rallies, and lectures.',
    icon: BookOpen
  },
  {
    number: '02',
    title: 'Action-Oriented Initiatives',
    description:
      'Organize practical, impact-driven projects, including tree plantation drives, rainwater harvesting setup, solar panels to harness energy, campus composting, and single-use plastic reduction campaigns.',
    icon: Sun
  },
  {
    number: '03',
    title: 'Resource Conservation',
    description:
      'Implement strict measures for energy and water conservation within the institution, promoting practices like switching off idle appliances and minimizing food waste.',
    icon: Droplets
  },
  {
    number: '04',
    title: 'Community Engagement',
    description:
      'Extend environmental responsibility beyond campus borders by partnering with local communities, municipal bodies, and environmental organizations for cleanup drives and conservation campaigns.',
    icon: Users
  }
];

const teamMembers = [
  { name: 'Smt. Bominder Kaur', role: 'Environment Committee / ECO Club' },
  { name: 'Smt. Shaveta Kharbanda', role: 'Environment Committee / ECO Club' },
  { name: 'Dr. Nirmal Singh', role: 'Environment Committee / ECO Club' }
];

const activityPictures = [
  {
    src: '/images/eco-club/eco-09.jpg',
    title: 'Planting for Tomorrow: Tree Plantation Drive',
    caption: 'Faculty members and ECO Club volunteers planting saplings on the college campus under Mission LiFE.',
    category: 'Campus Activities',
    isPress: false
  },
  {
    src: '/images/eco-club/eco-08.jpg',
    title: 'Gift a Green Life: Distribution of plants to our young environmentalists',
    caption: 'Sapling distribution ceremony motivating young environmentalists under the Environment Education Programme.',
    category: 'Campus Activities',
    isPress: false
  },
  {
    src: '/images/eco-club/eco-06.jpg',
    title: 'Earth Day Poster Presentation',
    caption: 'Joint Earth Day Poster Presentation organized by the ECO Club and Geography Department.',
    category: 'Campus Activities',
    isPress: false
  },
  {
    src: '/images/eco-club/eco-07.jpg',
    title: 'A documentary screening on Earth Day',
    caption: 'World Earth Day 2026 documentary screening and interactive session in the Commerce Block (22 April 2026).',
    category: 'Campus Activities',
    isPress: false
  },
  {
    src: '/images/eco-club/eco-10.jpg',
    title: 'Clean Skies, Clear Vision: Anti-Stubble Burning poster competition.',
    caption: 'Prize winners and participants of the Anti-Stubble Burning poster-making competition with faculty mentors.',
    category: 'Campus Activities',
    isPress: false
  },
  {
    src: '/images/eco-club/eco-01.jpg',
    title: 'Poster Making Competition — Save Water & Anti-Stubble Burning',
    caption: 'Punjabi Jagran coverage: "ਸਰਕਾਰੀ ਕਾਲਜ ’ਚ ਕਰਵਾਇਆ ਪੋਸਟਰ ਮੇਕਿੰਗ ਮੁਕਾਬਲਾ" (30 students participated along with campus plastic collection drive).',
    category: 'Press Coverage',
    isPress: true
  },
  {
    src: '/images/eco-club/eco-02.jpg',
    title: 'World Environment Day Celebration ("Ek Ped Maa Ke Naam 2.0")',
    caption: 'Punjabi Jagran coverage: "ਵਿਸ਼ਵ ਵਾਤਾਵਰਨ ਦਿਵਸ ਮਨਾਇਆ" — organic composting and sapling care drive by Environment Committee & NSS.',
    category: 'Press Coverage',
    isPress: true
  },
  {
    src: '/images/eco-club/eco-03.jpg',
    title: 'Tree Plantation under "Swachhta Hi Seva"',
    caption: 'Press coverage: "‘ਸਵੱਛਤਾ ਹੀ ਸੇਵਾ’ ਤਹਿਤ ਬੂਟੇ ਲਗਾਏ" — campus tree plantation and plastic-free awareness session.',
    category: 'Press Coverage',
    isPress: true
  },
  {
    src: '/images/eco-club/eco-04.jpg',
    title: 'Awareness Rally Against Plastic Pollution',
    caption: 'Press coverage: "ਪਲਾਸਟਿਕ ਪ੍ਰਦੂਸ਼ਣ ਵਿਰੁੱਧ ਜਾਗਰੂਕਤਾ ਰੈਲੀ" — campus cleanliness drive and plastic collection rally in collaboration with Municipal Council.',
    category: 'Press Coverage',
    isPress: true
  },
  {
    src: '/images/eco-club/eco-05.jpg',
    title: 'Anti-Stubble Burning Awareness Seminar (Des Pardes)',
    caption: 'Des Pardes (10 March) coverage: "ਸਰਕਾਰੀ ਕਾਲਜ ਡੇਰਾਬੱਸੀ ਵਿੱਚ ਪਰਾਲੀ ਨਾ ਸਾੜਨ ਬਾਰੇ ਜਾਗਰੂਕਤਾ ਸੈਮੀਨਾਰ ਕਰਵਾਇਆ" organized by the ECO Club.',
    category: 'Press Coverage',
    isPress: true
  }
];

const galleryTabs = ['All Pictures', 'Campus Activities', 'Press Coverage'];

export default function EcoClubPage() {
  const [selectedTab, setSelectedTab] = useState('All Pictures');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredPictures =
    selectedTab === 'All Pictures'
      ? activityPictures
      : activityPictures.filter((p) => p.category === selectedTab);

  useEffect(() => {
    const handleKey = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredPictures.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filteredPictures.length) % filteredPictures.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredPictures.length]);

  const activePhoto = lightboxIndex !== null ? filteredPictures[lightboxIndex] : null;

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-800 font-sans selection:bg-[#CAD182]/30 selection:text-[#0C1D3F]">
      {/* 1. HERO BANNER (SINGLE-COLOR SOLID WHITE HEADING) */}
      <section className="relative bg-[#0C1D3F] text-white pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden border-b-4 border-[#CAD182]">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/eco-club/eco-09.jpg"
            alt="ECO Club Tree Plantation Drive at Government College Dera Bassi"
            className="w-full h-full object-cover object-center scale-105 filter brightness-30 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C1D3F]/95 via-[#0C1D3F]/90 to-[#0C1D3F]/80 backdrop-blur-[1px]" />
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
            <span className="text-[#CAD182] font-semibold">ECO Club</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Hero Info */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                  <Leaf size={13} />
                  <span>Environment Committee • Mission LiFE</span>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md text-white px-3.5 py-1 rounded-full text-xs font-semibold border border-white/20">
                  <Recycle size={13} className="text-[#CAD182]" />
                  <span>Sustainable &amp; Zero-Waste Campus</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-display">
                ECO Club
              </h1>

              <p className="font-gurmukhi text-lg sm:text-2xl text-[#E5C07B] font-semibold">
                ਵਾਤਾਵਰਨ ਕਮੇਟੀ / ਈਕੋ ਕਲੱਬ • ਸਰਕਾਰੀ ਕਾਲਜ, ਡੇਰਾ ਬੱਸੀ
              </p>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                The Eco Club serves as a catalyst for environmental consciousness. It gathers students, professors to collaborate on initiatives aimed at reducing ecological footprints, conserving natural resources, and promoting sustainable living habits.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#vision-mission"
                  className="inline-flex items-center gap-2 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all"
                >
                  <Sprout size={16} />
                  <span>Vision &amp; Mission</span>
                </a>
                <a
                  href="#activity-pictures"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl border border-white/25 backdrop-blur-xs transition-all"
                >
                  <Camera size={15} />
                  <span>Activity Pictures (10)</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>

            {/* Right Featured Highlight Card */}
            <div className="lg:col-span-5">
              <div
                onClick={() => {
                  setSelectedTab('All Pictures');
                  setLightboxIndex(0);
                }}
                className="bg-white rounded-3xl p-3 border-2 border-[#CAD182]/60 shadow-2xl cursor-pointer group overflow-hidden"
              >
                <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 relative">
                  <img
                    src="/images/eco-club/eco-09.jpg"
                    alt="Planting for Tomorrow: Tree Plantation Drive"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#0C1D3F]/90 text-[#CAD182] text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full">
                    Mission LiFE • Tree Plantation
                  </div>
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-[#0C1D3F] text-xs font-bold px-3.5 py-2 rounded-full flex items-center gap-1.5 shadow-lg">
                      <Maximize2 size={14} /> Open Activity Gallery
                    </span>
                  </div>
                </div>
                <div className="px-3 pt-3 pb-1 flex items-center justify-between text-xs text-[#0C1D3F] font-bold gap-2">
                  <span>Planting for Tomorrow: Tree Plantation Drive</span>
                  <span className="text-[#5C6225] shrink-0">ECO Club</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-16">
        {/* 2. INTRODUCTION & TEAM MEMBERS */}
        <section className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F]">
                <Leaf size={14} />
                <span>Introduction</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
                Catalyst for Environmental Consciousness
              </h2>

              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                The Eco Club serves as a catalyst for environmental consciousness. It gathers students, professors to collaborate on initiatives aimed at reducing ecological footprints, conserving natural resources, and promoting sustainable living habits. Through practical activities—such as plastic collection drives, tree plantation campaigns, and awareness lectures—the club transforms passive environmental awareness into active civic responsibility.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {[
                  { label: 'Key Drives', value: 'Tree Plantation & Plastic Free' },
                  { label: 'Focus Areas', value: 'Water, Energy & Clean Air' },
                  { label: 'National Mission', value: 'Mission LiFE & Ek Ped Maa Ke Naam' }
                ].map((stat, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-[#FAF9F5] border border-slate-200/80"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {stat.label}
                    </div>
                    <div className="text-xs sm:text-sm font-black text-[#0C1D3F] mt-1">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. TEAM MEMBERS CARD (NO Prof. PREFIX) */}
            <div className="lg:col-span-5">
              <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-slate-200/90 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#5C6225]">
                      ECO Club Committee
                    </span>
                    <h3 className="text-base font-black text-[#0C1D3F]">
                      Team Members
                    </h3>
                  </div>
                  <Award size={20} className="text-[#5C6225]" />
                </div>

                <div className="space-y-2.5">
                  {teamMembers.map((member, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80"
                    >
                      <span className="w-7 h-7 rounded-full bg-[#0C1D3F] text-[#CAD182] text-xs font-black flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div>
                        <div className="text-sm font-bold text-[#0C1D3F]">{member.name}</div>
                        <div className="text-[11px] text-slate-500">{member.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. VISION SECTION */}
        <section id="vision-mission" className="space-y-8 scroll-mt-20">
          <div className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
                <Eye size={14} />
                <span>Long-Term Aspirational Impact</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
                Vision
              </h2>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-[#F7F8F0] border-l-4 border-[#0C1D3F]">
              <p className="text-base sm:text-xl font-black text-[#0C1D3F] leading-relaxed">
                “To foster an environmentally conscious generation empowered to build a sustainable, resilient, and eco-friendly future.”
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-sm sm:text-base font-semibold text-slate-600">
                The vision reflects the long-term aspirational impact of the club:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {visionBullets.map((point, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-[#FAF9F5] border border-slate-200/90 flex items-start gap-3.5"
                  >
                    <CheckCircle2 size={18} className="text-[#5C6225] shrink-0 mt-0.5" />
                    <p className="text-sm font-medium text-slate-700 leading-relaxed">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. MISSION SECTION */}
        <section className="bg-[#0C1D3F] text-white rounded-3xl p-7 sm:p-12 shadow-xl relative overflow-hidden border border-slate-700/40">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#CAD182]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-8">
            <div className="max-w-3xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1.5 rounded-full">
                <Target size={14} />
                <span>Actionable Pathways</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
                Mission
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                The mission outlines the specific pathways and actionable goals used to achieve the overarching vision:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {missionItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.number}
                    className="bg-white/5 backdrop-blur-xs rounded-2xl p-6 sm:p-7 border border-white/15 hover:border-[#CAD182]/60 transition-all duration-300 group"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[#CAD182] text-[#0C1D3F] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                        <Icon size={20} />
                      </div>
                      <span className="text-xs font-black text-[#CAD182] bg-white/10 border border-white/15 px-3 py-1 rounded-full">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-white mb-2 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-sm text-slate-200 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. ACTIVITY PICTURES & PRESS COVERAGE GALLERY (ALL 10 EXTRACTED IMAGES) */}
        <section id="activity-pictures" className="space-y-8 scroll-mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
                <Camera size={14} />
                <span>Green Campus Highlights &amp; Media</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
                Activity Pictures
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {galleryTabs.map((tab) => {
                const active = selectedTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setSelectedTab(tab);
                      setLightboxIndex(null);
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#0C1D3F] text-[#CAD182] shadow-sm'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-[#b1ba61]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPictures.map((photo, idx) => (
              <div
                key={photo.src}
                onClick={() => setLightboxIndex(idx)}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col"
              >
                <div
                  className={`${
                    photo.isPress ? 'aspect-[4/3] bg-slate-50 p-2' : 'aspect-[16/10] bg-slate-100'
                  } overflow-hidden relative`}
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className={`w-full h-full ${
                      photo.isPress
                        ? 'object-cover object-top rounded-lg'
                        : 'object-cover object-center'
                    } group-hover:scale-105 transition-transform duration-500`}
                  />
                  <div className="absolute top-3 left-3 bg-[#0C1D3F]/88 text-[#CAD182] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-xs flex items-center gap-1">
                    {photo.isPress ? <Newspaper size={11} /> : <Camera size={11} />}
                    <span>{photo.category}</span>
                  </div>
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-[#0C1D3F] text-xs font-bold px-3.5 py-2 rounded-full flex items-center gap-1.5 shadow-lg">
                      <Maximize2 size={13} /> {photo.isPress ? 'Read Press Clipping' : 'View Full Photo'}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                  <h3 className="text-base font-black text-[#0C1D3F] leading-snug">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {photo.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. CONTACT & RELATED WINGS */}
        <section className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] border border-[#D6DC9F] px-3 py-1 rounded-full mb-3">
                <Building2 size={13} />
                <span>Join the Green Movement</span>
              </div>
              <h3 className="text-xl font-black text-[#0C1D3F]">
                Government College, Dera Bassi
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Students passionate about sustainability, tree plantation, and zero-waste campus drives can join the ECO Club by contacting the Environment Committee.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                <Users size={16} className="text-[#5C6225] shrink-0 mt-0.5" />
                <span>
                  <strong>Team:</strong> Smt. Bominder Kaur, Smt. Shaveta Kharbanda &amp; Dr. Nirmal Singh
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                <Phone size={16} className="text-[#5C6225] shrink-0" />
                <span>
                  <strong>College Office:</strong> 01762-295167
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                <Mail size={16} className="text-[#5C6225] shrink-0" />
                <span>
                  <strong>Email:</strong> gcderabassi@gmail.com
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-3 justify-center">
              <Link
                to="/extra-curricular/nss"
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-[#0C1D3F] hover:bg-[#162B5B] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>Explore NSS Unit</span>
                <ArrowRight size={14} className="text-[#CAD182]" />
              </Link>
              <Link
                to="/extra-curricular/yudh-nashian-virudh"
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b5bd65] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>Yudh Nashian Virudh</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* LIGHTBOX MODAL */}
      {activePhoto && (
        <div
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-slate-950/92 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-hidden shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200">
              <div>
                <h4 className="text-sm sm:text-base font-black text-[#0C1D3F]">
                  {activePhoto.title}
                </h4>
                <p className="text-xs text-slate-500">
                  {activePhoto.category} • Item {lightboxIndex + 1} of {filteredPictures.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative bg-slate-950 flex items-center justify-center max-h-[70vh] overflow-auto">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />

              {filteredPictures.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredPictures.length) % filteredPictures.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#0C1D3F] shadow-lg cursor-pointer"
                    aria-label="Previous"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredPictures.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#0C1D3F] shadow-lg cursor-pointer"
                    aria-label="Next"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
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
