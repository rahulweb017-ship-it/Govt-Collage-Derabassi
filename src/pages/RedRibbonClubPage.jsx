import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  ChevronLeft,
  Heart,
  Droplets,
  ShieldCheck,
  Users,
  Sparkles,
  HeartHandshake,
  Eye,
  Target,
  Activity,
  Award,
  Camera,
  Maximize2,
  X,
  Phone,
  Mail,
  Building2,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

const visionPoints = [
  {
    number: '01',
    text: 'To instill values of service, compassion, and social responsibility in young people.',
    icon: HeartHandshake
  },
  {
    number: '02',
    text: 'To promote healthy lifestyles and safe behaviors among students.',
    icon: Activity
  },
  {
    number: '03',
    text: 'To ensure access to safe, adequate quantities of blood through regular voluntary blood donation.',
    icon: Droplets
  },
  {
    number: '04',
    text: 'To create an inclusive, supportive environment free from stigma and discrimination.',
    icon: ShieldCheck
  }
];

const missionPoints = [
  {
    number: '01',
    title: 'HIV/AIDS Prevention & Education',
    description:
      'Educate youth with accurate information on HIV/AIDS prevention, treatment, care, and support to reduce new infections.',
    icon: ShieldCheck
  },
  {
    number: '02',
    title: 'Reduce Stigma',
    description:
      'Support People Living with HIV/AIDS (PLWHA) and eliminate societal stigma and discrimination.',
    icon: HeartHandshake
  },
  {
    number: '03',
    title: 'Voluntary Blood Donation',
    description:
      'Motivate and mobilize young people to become regular voluntary, non-remunerated blood donors.',
    icon: Droplets
  },
  {
    number: '04',
    title: 'Peer Educator Capacity Building',
    description:
      'Train students as peer educators and change agents by developing their leadership, communication, negotiation, and teamwork skills.',
    icon: Users
  },
  {
    number: '05',
    title: 'Holistic Health Awareness',
    description:
      'Expand youth awareness into vital areas including mental health, substance abuse prevention, nutrition, and reproductive and sexual health.',
    icon: Sparkles
  }
];

const clubCommittee = [
  { name: 'Smt. Navjot Kaur', role: 'Red Ribbon & Red Cross Committee' },
  { name: 'Dr. Harvinder Kaur', role: 'Red Ribbon & Red Cross Committee' },
  { name: 'Miss Kiranpreet Kaur', role: 'Red Ribbon & Red Cross Committee' },
  { name: 'Dr. Nirmal Singh', role: 'Red Ribbon & Red Cross Committee' }
];

const galleryImages = [
  {
    src: '/images/red-ribbon/rrc-08.jpg',
    title: 'World AIDS Day Poster Exhibition',
    caption: 'Students showcasing awareness posters on HIV/AIDS prevention, compassion, and solidarity under the Red Ribbon Club banner.',
    category: 'Awareness & Skits',
    pos: 'object-center'
  },
  {
    src: '/images/red-ribbon/rrc-05.jpg',
    title: 'Nukkad Natak — "Know AIDS, No AIDS"',
    caption: 'Red Ribbon Club peer educators performing a thematic street play to spread awareness on health and prevention.',
    category: 'Awareness & Skits',
    pos: 'object-center'
  },
  {
    src: '/images/red-ribbon/rrc-04.jpg',
    title: 'Joint NSS & Red Ribbon Club Awareness Camp',
    caption: 'Students and faculty participating in a collaborative campus awareness programme in the seminar hall.',
    category: 'Awareness & Skits',
    pos: 'object-center'
  },
  {
    src: '/images/red-ribbon/rrc-01.jpg',
    title: 'Felicitation of RRC Achievers in Principal’s Office',
    caption: 'Principal Smt. Vinita Rao and faculty honouring students awarded certificates by the Directorate of Youth Services, Punjab.',
    category: 'Awards & Felicitation',
    pos: 'object-center'
  },
  {
    src: '/images/red-ribbon/rrc-02.jpg',
    title: 'Trophy & Certificate Winners at Administrative Block',
    caption: 'Red Ribbon Club volunteers proudly displaying their certificates and trophies with faculty mentors.',
    category: 'Awards & Felicitation',
    pos: 'object-[50%_35%]'
  },
  {
    src: '/images/red-ribbon/rrc-03.jpg',
    title: 'Inter-College Red Ribbon Club Recognition',
    caption: 'Team Government College, Dera Bassi honoured with certificates and prize cheque at the district-level competition.',
    category: 'Awards & Felicitation',
    pos: 'object-[50%_30%]'
  },
  {
    src: '/images/red-ribbon/rrc-06.jpg',
    title: 'District-Level Poster & Blood Donation Campaign',
    caption: 'Inter-college Red Ribbon Club participants presenting posters on "Be A Hero, Donate Blood, Donate Life".',
    category: 'Seminars & Competitions',
    pos: 'object-center'
  },
  {
    src: '/images/red-ribbon/rrc-07.jpg',
    title: 'Health & Drug Prevention Awareness Seminar',
    caption: 'Faculty members and students attending an interactive Red Ribbon Club awareness session.',
    category: 'Seminars & Competitions',
    pos: 'object-center'
  },
  {
    src: '/images/red-ribbon/rrc-09.jpg',
    title: 'Cash Prize Cheque Presentation',
    caption: 'Student achievers receiving award cheques from the Principal and Red Ribbon Club committee members.',
    category: 'Awards & Felicitation',
    pos: 'object-[50%_45%]'
  },
  {
    src: '/images/red-ribbon/rrc-10.jpg',
    title: 'RRC Volunteers with Certificates on Campus',
    caption: 'Award-winning student volunteers with faculty in front of the Government College, Dera Bassi Administrative Block.',
    category: 'Awards & Felicitation',
    pos: 'object-[50%_75%]'
  }
];

const galleryCategories = [
  'All Photos',
  'Awareness & Skits',
  'Awards & Felicitation',
  'Seminars & Competitions'
];

export default function RedRibbonClubPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Photos');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredImages =
    selectedCategory === 'All Photos'
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  useEffect(() => {
    const handleKey = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredImages.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredImages.length]);

  const activeLightboxImage = lightboxIndex !== null ? filteredImages[lightboxIndex] : null;

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-800 font-sans selection:bg-[#CAD182]/30 selection:text-[#0C1D3F]">
      {/* 1. HERO BANNER (SINGLE-COLOR SOLID WHITE HEADING) */}
      <section className="relative bg-[#0C1D3F] text-white pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden border-b-4 border-[#CAD182]">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/red-ribbon/rrc-08.jpg"
            alt="Red Ribbon Club Government College Dera Bassi"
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
            <span className="text-[#CAD182] font-semibold">Red Ribbon Club (RRC)</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Hero Info */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 bg-[#BE123C] text-white px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider shadow-sm">
                  <Heart size={13} className="fill-current" />
                  <span>NACO • Government of India Initiative</span>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md text-white px-3.5 py-1 rounded-full text-xs font-semibold border border-white/20">
                  <Droplets size={13} className="text-[#CAD182]" />
                  <span>Know AIDS, No AIDS</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-display">
                Red Ribbon Club (RRC)
              </h1>

              <p className="font-gurmukhi text-lg sm:text-2xl text-[#E5C07B] font-semibold">
                ਰੈੱਡ ਰਿਬਨ ਕਲੱਬ • ਸਰਕਾਰੀ ਕਾਲਜ, ਡੇਰਾ ਬੱਸੀ
              </p>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                The Red Ribbon Club (RRC) is a voluntary youth-led program initiated by the Government of India under the National AIDS Control Organisation (NACO) in educational institutions. It uses the red ribbon as an international symbol for HIV/AIDS awareness, solidarity, and drug prevention.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#vision-mission"
                  className="inline-flex items-center gap-2 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all"
                >
                  <Target size={16} />
                  <span>Vision &amp; Mission</span>
                </a>
                <a
                  href="#rrc-gallery"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl border border-white/25 backdrop-blur-xs transition-all"
                >
                  <Camera size={15} />
                  <span>Activity Gallery (10 Photos)</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>

            {/* Right Featured Highlight Card */}
            <div className="lg:col-span-5">
              <div
                onClick={() => {
                  setSelectedCategory('All Photos');
                  setLightboxIndex(0);
                }}
                className="bg-white rounded-3xl p-3 border-2 border-[#CAD182]/60 shadow-2xl cursor-pointer group overflow-hidden"
              >
                <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 relative">
                  <img
                    src="/images/red-ribbon/rrc-08.jpg"
                    alt="Red Ribbon Club World AIDS Day Awareness Posters"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#BE123C]/95 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow">
                    World AIDS Day &amp; Awareness
                  </div>
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-[#0C1D3F] text-xs font-bold px-3.5 py-2 rounded-full flex items-center gap-1.5 shadow-lg">
                      <Maximize2 size={14} /> Open Photo Gallery
                    </span>
                  </div>
                </div>
                <div className="px-3 pt-3 pb-1 flex items-center justify-between text-xs text-[#0C1D3F] font-bold gap-2">
                  <span>HIV/AIDS Awareness, Solidarity &amp; Drug Prevention</span>
                  <span className="text-[#BE123C] shrink-0">RRC Wing</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-16">
        {/* 2. OVERVIEW + OFFICIAL COMMITTEE */}
        <section className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#9F1239] bg-[#FFF1F2] px-3.5 py-1.5 rounded-full border border-[#FECDD3]">
                <Heart size={14} className="fill-current" />
                <span>About Red Ribbon Club (RRC)</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
                Youth-Led Awareness, Compassion &amp; Voluntary Blood Donation
              </h2>

              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                The Red Ribbon Club (RRC) is a voluntary youth-led program initiated by the Government of India under the National AIDS Control Organisation (NACO) in educational institutions. It uses the red ribbon as an international symbol for HIV/AIDS awareness, solidarity, and drug prevention.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {[
                  { label: 'Parent Initiative', value: 'NACO, Govt. of India' },
                  { label: 'Core Focus', value: 'HIV/AIDS & Drug Prevention' },
                  { label: 'Student Action', value: 'Peer Education & Blood Donation' }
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

            {/* Official Red Ribbon & Red Cross Committee Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-slate-200/90 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#5C6225]">
                      Session 2026–27
                    </span>
                    <h3 className="text-base font-black text-[#0C1D3F]">
                      Red Ribbon &amp; Red Cross Committee
                    </h3>
                  </div>
                  <Award size={20} className="text-[#BE123C]" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                  {clubCommittee.map((m, idx) => (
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

        {/* 3. VISION SECTION */}
        <section id="vision-mission" className="space-y-8 scroll-mt-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
              <Eye size={14} />
              <span>Guiding Vision</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
              Vision
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visionPoints.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-lg transition-all duration-300 flex items-start gap-5 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#0C1D3F] text-[#CAD182] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    <Icon size={22} />
                  </div>
                  <div className="space-y-1.5">
                    <span className="inline-block text-[11px] font-black uppercase tracking-wider text-[#9F1239] bg-[#FFF1F2] border border-[#FECDD3] px-2.5 py-0.5 rounded-full">
                      Vision {item.number}
                    </span>
                    <p className="text-sm sm:text-base font-semibold text-slate-700 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. MISSION SECTION */}
        <section className="bg-[#0C1D3F] text-white rounded-3xl p-7 sm:p-12 shadow-xl relative overflow-hidden border border-slate-700/40">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#BE123C]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#CAD182]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1.5 rounded-full mb-3">
                <Target size={14} />
                <span>5 Core Pillars</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
                Mission
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {missionPoints.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.number}
                    className="bg-white/5 backdrop-blur-xs rounded-2xl p-6 border border-white/15 hover:border-[#CAD182]/60 transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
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
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. ACTIVITY & ACHIEVEMENT PHOTO GALLERY (ALL 10 UPLOADED PHOTOS) */}
        <section id="rrc-gallery" className="space-y-8 scroll-mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
                <Camera size={14} />
                <span>Campus &amp; District Activities</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
                Red Ribbon Club Gallery
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {galleryCategories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setLightboxIndex(null);
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#0C1D3F] text-[#CAD182] shadow-sm'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-[#b1ba61]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((photo, idx) => (
              <div
                key={photo.src}
                onClick={() => setLightboxIndex(idx)}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className={`w-full h-full object-cover ${photo.pos} group-hover:scale-105 transition-transform duration-500`}
                  />
                  <div className="absolute top-3 left-3 bg-[#0C1D3F]/85 text-[#CAD182] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-xs">
                    {photo.category}
                  </div>
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-[#0C1D3F] text-xs font-bold px-3.5 py-2 rounded-full flex items-center gap-1.5 shadow-lg">
                      <Maximize2 size={13} /> View Full Photo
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

        {/* 6. CONTACT & RELATED EXTRA-CURRICULAR WINGS */}
        <section className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] border border-[#D6DC9F] px-3 py-1 rounded-full mb-3">
                <Building2 size={13} />
                <span>Join the Red Ribbon Club</span>
              </div>
              <h3 className="text-xl font-black text-[#0C1D3F]">
                Government College, Dera Bassi
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Students interested in becoming peer educators, voluntary blood donors, or awareness volunteers can contact the Red Ribbon &amp; Red Cross Committee.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                <CheckCircle2 size={16} className="text-[#BE123C] shrink-0 mt-0.5" />
                <span>
                  <strong>Committee:</strong> Smt. Navjot Kaur, Dr. Harvinder Kaur, Miss Kiranpreet Kaur &amp; Dr. Nirmal Singh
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
                to="/extra-curricular/legal-literacy-club"
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b5bd65] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>Explore Legal Literacy Club</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* LIGHTBOX MODAL */}
      {activeLightboxImage && (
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
                  {activeLightboxImage.title}
                </h4>
                <p className="text-xs text-slate-500">
                  {activeLightboxImage.category} • Photo {lightboxIndex + 1} of {filteredImages.length}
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

            <div className="relative bg-slate-950 flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={activeLightboxImage.src}
                alt={activeLightboxImage.title}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />

              {filteredImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredImages.length) % filteredImages.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#0C1D3F] shadow-lg cursor-pointer"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredImages.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#0C1D3F] shadow-lg cursor-pointer"
                    aria-label="Next photo"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3.5 bg-[#FAF9F5] text-xs sm:text-sm text-slate-700 border-t border-slate-200">
              {activeLightboxImage.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
