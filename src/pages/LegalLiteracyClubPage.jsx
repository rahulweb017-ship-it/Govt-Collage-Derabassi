import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  Scale,
  BookOpen,
  ShieldCheck,
  Users,
  HeartHandshake,
  Laptop,
  Calendar,
  MapPin,
  Newspaper,
  Maximize2,
  X,
  Phone,
  Mail,
  Building2,
  ArrowRight,
  CheckCircle2,
  Gavel,
  Sparkles
} from 'lucide-react';

const aimsAndObjectives = [
  {
    number: '01',
    title: 'Basic Laws & Citizens’ Rights',
    description: "To create awareness about basic laws and citizens' legal rights.",
    icon: Scale
  },
  {
    number: '02',
    title: 'Free Legal Aid & Access to Justice',
    description: 'To create awareness about free legal aid and access to justice.',
    icon: HeartHandshake
  },
  {
    number: '03',
    title: 'Constitutional Values & Duties',
    description: 'To familiarise students with constitutional values, fundamental rights and fundamental duties.',
    icon: BookOpen
  },
  {
    number: '04',
    title: 'Women’s Rights & Child Protection',
    description: "To promote awareness about women's rights, child protection and gender equality.",
    icon: ShieldCheck
  },
  {
    number: '05',
    title: 'Cybercrime, Consumer & Social Justice',
    description: 'To educate students about cybercrime, consumer rights and social justice.',
    icon: Laptop
  }
];

const clubCommittee = [
  { name: 'Shri Anshul Bhatia', role: 'Legal Literacy Committee / Legal Case' },
  { name: 'Shri Sunil Kumar', role: 'Legal Literacy Committee / Legal Case' }
];

export default function LegalLiteracyClubPage() {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-800 font-sans selection:bg-[#CAD182]/30 selection:text-[#0C1D3F]">
      {/* 1. HERO BANNER (SINGLE-COLOR SOLID WHITE HEADING) */}
      <section className="relative bg-[#0C1D3F] text-white pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden border-b-4 border-[#CAD182]">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/slides/campus-main-buddha.jpg"
            alt="Government College Dera Bassi Campus"
            className="w-full h-full object-cover object-center scale-105 filter brightness-35 contrast-125"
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
            <span className="text-[#CAD182] font-semibold">Legal Literacy Club</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Hero Info */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                  <Scale size={13} />
                  <span>Extra Curricular Wing</span>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md text-white px-3.5 py-1 rounded-full text-xs font-semibold border border-white/20">
                  <Gavel size={13} className="text-[#CAD182]" />
                  <span>In Collaboration with DLSA, SAS Nagar</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-display">
                Legal Literacy Club
              </h1>

              <p className="font-gurmukhi text-lg sm:text-2xl text-[#E5C07B] font-semibold">
                ਕਾਨੂੰਨੀ ਸਾਖਰਤਾ ਕਲੱਬ • ਸਰਕਾਰੀ ਕਾਲਜ, ਡੇਰਾ ਬੱਸੀ
              </p>

              <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#CAD182]">
                Government College, Dera Bassi, District SAS Nagar, Punjab
              </p>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                The Legal Literacy Club aims to promote awareness about legal rights, duties and responsibilities among students. It familiarises students with the Indian Constitution, fundamental rights, legal provisions and the judicial system.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#activity-conducted"
                  className="inline-flex items-center gap-2 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all"
                >
                  <Newspaper size={16} />
                  <span>Activity Conducted (31 Oct 2026)</span>
                </a>
                <a
                  href="#aims-objectives"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl border border-white/25 backdrop-blur-xs transition-all"
                >
                  <span>Aims &amp; Objectives</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>

            {/* Right Featured Press Highlight Card */}
            <div className="lg:col-span-5">
              <div
                onClick={() => setLightboxOpen(true)}
                className="bg-white rounded-3xl p-3 border-2 border-[#CAD182]/60 shadow-2xl cursor-pointer group overflow-hidden"
              >
                <div className="aspect-[4/3.6] rounded-2xl overflow-hidden bg-slate-100 relative">
                  <img
                    src="/images/legal-literacy/legal-awareness-talk-31-oct-2026.jpg"
                    alt="Legal Awareness Talk — Punjabi Jagran Press Coverage"
                    className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#0C1D3F]/90 text-[#CAD182] text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full">
                    Punjabi Jagran Coverage
                  </div>
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-[#0C1D3F] text-xs font-bold px-3.5 py-2 rounded-full flex items-center gap-1.5 shadow-lg">
                      <Maximize2 size={14} /> Read Full Press Clipping
                    </span>
                  </div>
                </div>
                <div className="px-3 pt-3 pb-1 flex items-center justify-between text-xs text-[#0C1D3F] font-bold">
                  <span className="font-gurmukhi text-sm">ਕਾਲਜ ’ਚ ਕਾਨੂੰਨੀ ਜਾਗਰੂਕਤਾ ਪ੍ਰੋਗਰਾਮ</span>
                  <span className="text-[#5C6225] shrink-0">31 Oct 2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-16">
        {/* 2. INTRODUCTION SECTION */}
        <section className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F]">
                <BookOpen size={14} />
                <span>Introduction</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
                Constitutional Values &amp; Access to Justice
              </h2>

              <div className="space-y-3 text-slate-700 text-sm sm:text-base leading-relaxed">
                <p>
                  The Legal Literacy Club aims to promote awareness about legal rights, duties and responsibilities among students. It familiarises students with the Indian Constitution, fundamental rights, legal provisions and the judicial system.
                </p>
                <p>
                  The Club seeks to develop constitutional values, respect for the rule of law and responsible citizenship. It also promotes awareness about access to justice in collaboration with the District Legal Services Authority (DLSA).
                </p>
              </div>
            </div>

            {/* Official Legal Literacy Committee Card */}
            <div className="lg:col-span-4">
              <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-slate-200/90 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#5C6225]">
                      Session 2026–27
                    </span>
                    <h3 className="text-base font-black text-[#0C1D3F]">
                      Club Committee
                    </h3>
                  </div>
                  <Scale size={20} className="text-[#5C6225]" />
                </div>

                <div className="space-y-2.5">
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

        {/* 3. AIMS AND OBJECTIVES */}
        <section id="aims-objectives" className="space-y-8 scroll-mt-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
              <Sparkles size={14} />
              <span>5 Core Objectives</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
              Aims and Objectives
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aimsAndObjectives.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-[#0C1D3F] text-[#CAD182] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                        <Icon size={22} />
                      </div>
                      <span className="text-xs font-black text-[#5C6225] bg-[#F7F8F0] border border-[#D6DC9F] px-3 py-1 rounded-full">
                        Objective {item.number}
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-[#0C1D3F] mb-2 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. ACTIVITY CONDUCTED (LEGAL AWARENESS TALK – 31 OCTOBER 2026) */}
        <section
          id="activity-conducted"
          className="bg-[#0C1D3F] text-white rounded-3xl p-7 sm:p-12 shadow-xl relative overflow-hidden border border-slate-700/40 scroll-mt-20"
        >
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#CAD182]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Report Details */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1.5 rounded-full">
                <Calendar size={13} />
                <span>Activity Conducted • 31 October 2026</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
                Legal Awareness Talk – 31 October 2026
              </h2>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                The Legal Literacy Club organised a Legal Awareness Talk in collaboration with the District Legal Services Authority (DLSA), SAS Nagar. Advocate Ms. Zeba Praveen, resource person from DLSA, addressed students on free legal aid, eligibility criteria and the procedure for obtaining legal assistance. She also highlighted the key provisions of the POCSO Act and the importance of child protection.
              </p>

              {/* Key Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Collaborating Body: DLSA, SAS Nagar',
                  'Resource Person: Advocate Ms. Zeba Praveen',
                  'Topic: Free Legal Aid & Eligibility Criteria',
                  'Special Focus: POCSO Act & Child Protection'
                ].map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/5 border border-white/15 text-xs text-slate-200 font-semibold"
                  >
                    <CheckCircle2 size={15} className="text-[#CAD182] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="inline-flex items-center gap-2 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all cursor-pointer"
                >
                  <Maximize2 size={15} />
                  <span>View Press Clipping Full Screen</span>
                </button>
              </div>
            </div>

            {/* Right Press Clipping Preview */}
            <div className="lg:col-span-5">
              <div
                onClick={() => setLightboxOpen(true)}
                className="bg-white rounded-2xl p-3 shadow-2xl border-2 border-[#CAD182]/60 cursor-pointer group"
              >
                <img
                  src="/images/legal-literacy/legal-awareness-talk-31-oct-2026.jpg"
                  alt="Legal Awareness Talk — 31 October 2026 Press Report"
                  className="w-full rounded-xl object-contain group-hover:scale-[1.01] transition-transform duration-300"
                />
                <div className="pt-3 px-2 flex items-center justify-between text-xs text-slate-600 font-semibold">
                  <span>Source: Punjabi Jagran</span>
                  <span className="text-[#0C1D3F] font-bold flex items-center gap-1">
                    <Maximize2 size={12} /> Click to Zoom
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. CONTACT & RELATED EXTRA-CURRICULAR WINGS */}
        <section className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] border border-[#D6DC9F] px-3 py-1 rounded-full mb-3">
                <Building2 size={13} />
                <span>Connect with Legal Literacy Club</span>
              </div>
              <h3 className="text-xl font-black text-[#0C1D3F]">
                Government College, Dera Bassi
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                District SAS Nagar, Punjab. Contact the Legal Literacy Committee for upcoming DLSA workshops and student awareness sessions.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                <Users size={16} className="text-[#5C6225] shrink-0" />
                <span><strong>Committee:</strong> Shri Anshul Bhatia &amp; Shri Sunil Kumar</span>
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
              <Link
                to="/extra-curricular/youth-club"
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-[#0C1D3F] hover:bg-[#162B5B] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>Explore Youth Club</span>
                <ArrowRight size={14} className="text-[#CAD182]" />
              </Link>
              <Link
                to="/extra-curricular/sveep"
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b5bd65] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>Explore SVEEP Wing</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* LIGHTBOX MODAL FOR PRESS CLIPPING */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto p-4 sm:p-6 shadow-2xl relative"
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
              <div>
                <h4 className="text-sm sm:text-base font-black text-[#0C1D3F]">
                  Legal Awareness Talk – 31 October 2026 (Punjabi Jagran)
                </h4>
                <p className="text-xs text-slate-500">
                  Legal Literacy Club in collaboration with DLSA, SAS Nagar
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <img
              src="/images/legal-literacy/legal-awareness-talk-31-oct-2026.jpg"
              alt="Legal Awareness Talk Press Clipping"
              className="w-full rounded-xl border border-slate-200"
            />
          </div>
        </div>
      )}
    </div>
  );
}
