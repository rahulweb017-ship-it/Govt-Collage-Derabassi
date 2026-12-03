import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  ShieldAlert,
  ShieldCheck,
  ExternalLink,
  Phone,
  MessageCircle,
  Users,
  BookOpen,
  HeartHandshake,
  Award,
  CheckCircle2,
  Building2,
  Mail,
  ArrowRight,
  Lock,
  Megaphone,
  Sparkles,
  Globe
} from 'lucide-react';

const campaignPillars = [
  {
    number: '01',
    title: 'Awareness & Prevention Education',
    description:
      'Structured awareness sessions, educational videos, seminars, poster exhibitions, and anti-drug rallies aligned with the Government of Punjab Nasha Mukt Punjab initiative.',
    icon: BookOpen
  },
  {
    number: '02',
    title: 'Student Buddy Program',
    description:
      'Peer-support Buddy Groups mentored by faculty Senior Buddies to foster positive friendships, resist negative peer pressure, and promote healthy, disciplined student lifestyles.',
    icon: Users
  },
  {
    number: '03',
    title: 'Confidential Reporting (Safe Punjab)',
    description:
      'Spreading awareness about Punjab Government’s 24×7 Safe Punjab WhatsApp Helpline (97791-00200), enabling citizens and students to report drug activity with complete anonymity.',
    icon: Lock
  },
  {
    number: '04',
    title: 'Counselling & Rehabilitation Linkage',
    description:
      'Compassionate, stigma-free early intervention, student counselling, and support pathways connected to Government OOAT and de-addiction healthcare facilities.',
    icon: HeartHandshake
  }
];

const campusActivities = [
  'Bilingual Anti-Drug Awareness Seminars & Expert Talks',
  'Student Buddy Group Orientation & Mentorship Meetings',
  'Campus-Wide Nasha Mukt Punjab Pledge Ceremonies',
  'Poster-Making, Slogan Writing & Declamation Contests',
  'Nukkad Natak (Street Plays) & Community Awareness Rallies',
  'Joint Drives with NSS Unit, Red Ribbon Club & District Administration'
];

const yudhCommittee = [
  { name: 'Smt. Reetika', role: 'Yudh Nashian Virudh Committee' },
  { name: 'Smt. Bhawna', role: 'Yudh Nashian Virudh Committee' },
  { name: 'Dr. Nirmal Singh', role: 'Yudh Nashian Virudh Committee' }
];

export default function YudhNashianVirudhPage() {
  const [pledgeLang, setPledgeLang] = useState('en');
  const [pledgeTaken, setPledgeTaken] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-800 font-sans selection:bg-[#CAD182]/30 selection:text-[#0C1D3F]">
      {/* 1. HERO BANNER (SINGLE-COLOR SOLID WHITE HEADING) */}
      <section className="relative bg-[#0C1D3F] text-white pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden border-b-4 border-[#CAD182]">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/slides/campus-main-buddha.jpg"
            alt="Government College Dera Bassi — Yudh Nashian Virudh"
            className="w-full h-full object-cover object-center scale-105 filter brightness-30 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C1D3F]/95 via-[#0C1D3F]/92 to-[#0C1D3F]/82 backdrop-blur-[1px]" />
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
            <span className="text-[#CAD182] font-semibold">Yudh Nashian Virudh</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                  <ShieldAlert size={13} />
                  <span>Government of Punjab Initiative</span>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md text-white px-3.5 py-1 rounded-full text-xs font-semibold border border-white/20">
                  <Megaphone size={13} className="text-[#CAD182]" />
                  <span>Nasha Mukt Punjab • Lok Lehar</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-display">
                Yudh Nashian Virudh
              </h1>

              <p className="font-gurmukhi text-lg sm:text-2xl text-[#E5C07B] font-semibold">
                ਯੁੱਧ ਨਸ਼ਿਆਂ ਵਿਰੁੱਧ • ਨਸ਼ਾ ਮੁਕਤ ਪੰਜਾਬ, ਸਿਹਤਮੰਦ ਸਮਾਜ
              </p>

              <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#CAD182]">
                Government College, Dera Bassi, District SAS Nagar, Punjab
              </p>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                An official anti-drug awareness and student empowerment campaign at Government College, Dera Bassi in alignment with the Government of Punjab’s statewide mission <strong className="text-white">“Yudh Nashian Virudh”</strong> (War Against Drugs) — uniting educators, students, and the community to build a drug-free campus and a healthier Punjab.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://www.nashamuktpunjab.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all"
                >
                  <Globe size={16} />
                  <span>Visit Official Nasha Mukt Punjab Portal</span>
                  <ExternalLink size={14} />
                </a>
                <a
                  href="#safe-punjab-helpline"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl border border-white/25 backdrop-blur-xs transition-all"
                >
                  <Phone size={15} />
                  <span>Safe Punjab Helpline</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>

            {/* Right Official Portal & Helpline Highlight Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-[#CAD182]/70 shadow-2xl text-[#0C1D3F] space-y-5">
                <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4">
                  <div>
                    <span className="inline-block text-[10px] font-black uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] border border-[#D6DC9F] px-2.5 py-0.5 rounded-full mb-1.5">
                      Official Campaign Portal
                    </span>
                    <h2 className="text-xl font-black text-[#0C1D3F]">
                      Nasha Mukt Punjab
                    </h2>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-[#0C1D3F] text-[#CAD182] flex items-center justify-center shrink-0">
                    <ShieldCheck size={22} />
                  </div>
                </div>

                <div className="space-y-3 text-xs sm:text-sm text-slate-600">
                  <p className="leading-relaxed">
                    Access official anti-drug curriculum resources, bilingual training material (Punjabi &amp; English), awareness videos, and institutional reporting tools on the State portal.
                  </p>
                  <a
                    href="https://www.nashamuktpunjab.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF9F5] border border-slate-200 hover:border-[#0C1D3F] transition-colors group"
                  >
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Official Website
                      </div>
                      <div className="text-sm font-black text-[#0C1D3F] group-hover:underline">
                        www.nashamuktpunjab.com
                      </div>
                    </div>
                    <ExternalLink size={17} className="text-[#0C1D3F] shrink-0" />
                  </a>
                </div>

                <div className="p-4 rounded-2xl bg-[#0C1D3F] text-white space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#CAD182]">
                      24×7 Safe Punjab WhatsApp Helpline
                    </span>
                    <span className="text-[10px] font-bold bg-white/15 px-2 py-0.5 rounded-full">
                      100% Anonymous
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <a
                      href="tel:9779100200"
                      className="text-2xl font-black tracking-wide text-white hover:text-[#CAD182] transition-colors"
                    >
                      97791-00200
                    </a>
                    <a
                      href="https://wa.me/919779100200"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] text-xs font-black px-3.5 py-2 rounded-xl transition-colors"
                    >
                      <MessageCircle size={14} />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-16">
        {/* 2. ABOUT THE CAMPAIGN & COLLEGE COMMITTEES */}
        <section className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F]">
                <ShieldCheck size={14} />
                <span>About the Mission</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
                Building a Drug-Free Campus &amp; Empowered Youth
              </h2>

              <div className="space-y-3 text-slate-700 text-sm sm:text-base leading-relaxed">
                <p>
                  <strong>Yudh Nashian Virudh</strong> (ਯੁੱਧ ਨਸ਼ਿਆਂ ਵਿਰੁੱਧ) is the Government of Punjab’s flagship statewide campaign dedicated to eradicating substance abuse through coordinated prevention, student education, public participation (<em>Lok Lehar</em>), and compassionate rehabilitation.
                </p>
                <p>
                  At <strong>Government College, Dera Bassi</strong>, the dedicated <strong>Yudh Nashian Virudh Committee</strong> works alongside the <strong>Buddy Group</strong>, <strong>NSS Unit</strong>, and <strong>Red Ribbon Club</strong> to sensitise students against the dangers of narcotics and intoxicants, build resilient peer-support groups, and connect campuses with official state awareness portals including{' '}
                  <a
                    href="https://www.nashamuktpunjab.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#0C1D3F] underline decoration-[#CAD182] decoration-2 underline-offset-4 hover:text-[#5C6225]"
                  >
                    nashamuktpunjab.com
                  </a>
                  .
                </p>
              </div>

              <div className="pt-2">
                <h3 className="text-sm font-black uppercase tracking-wider text-[#0C1D3F] mb-3">
                  Key Campus Initiatives
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {campusActivities.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FAF9F5] border border-slate-200/80 text-xs sm:text-sm text-slate-700 font-medium"
                    >
                      <CheckCircle2 size={15} className="text-[#5C6225] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Official College Committees (Session 2026–27) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-slate-200/90 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#5C6225]">
                      Session 2026–27 • Committee #43
                    </span>
                    <h3 className="text-base font-black text-[#0C1D3F]">
                      Yudh Nashian Virudh Committee
                    </h3>
                  </div>
                  <Award size={20} className="text-[#5C6225]" />
                </div>

                <div className="space-y-2.5">
                  {yudhCommittee.map((m, idx) => (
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

        {/* 3. FOUR CORE PILLARS */}
        <section className="space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
              <Sparkles size={14} />
              <span>Action Framework</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
              Core Pillars of the Campaign
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {campaignPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.number}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-[#0C1D3F] text-[#CAD182] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                        <Icon size={22} />
                      </div>
                      <span className="text-xs font-black text-[#5C6225] bg-[#F7F8F0] border border-[#D6DC9F] px-3 py-1 rounded-full">
                        Pillar {pillar.number}
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-[#0C1D3F] mb-2 leading-snug">
                      {pillar.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. OFFICIAL PORTAL & HELPLINES SECTION */}
        <section
          id="safe-punjab-helpline"
          className="bg-[#0C1D3F] text-white rounded-3xl p-7 sm:p-12 shadow-xl relative overflow-hidden border border-slate-700/40 scroll-mt-20"
        >
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#CAD182]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1.5 rounded-full mb-3">
                  <Phone size={13} />
                  <span>Official Support &amp; Digital Portal</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
                  Helplines &amp; Nasha Mukt Punjab Portal
                </h2>
              </div>

              <a
                href="https://www.nashamuktpunjab.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all self-start md:self-auto"
              >
                <span>Open nashamuktpunjab.com</span>
                <ExternalLink size={15} />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Safe Punjab WhatsApp */}
              <div className="bg-white/5 border border-white/15 rounded-2xl p-6 space-y-3">
                <span className="inline-block text-[10px] font-black uppercase tracking-wider text-[#CAD182] bg-white/10 px-2.5 py-1 rounded-full">
                  Punjab Police • 24×7 Confidential
                </span>
                <h3 className="text-lg font-black text-white">
                  Safe Punjab Helpline
                </h3>
                <div className="text-2xl sm:text-3xl font-black text-[#CAD182] tracking-wide">
                  97791-00200
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  WhatsApp chatbot and reporting line to share tips on drug peddlers or seek support with complete secrecy and anonymity.
                </p>
              </div>

              {/* National MANAS Helpline */}
              <div className="bg-white/5 border border-white/15 rounded-2xl p-6 space-y-3">
                <span className="inline-block text-[10px] font-black uppercase tracking-wider text-[#CAD182] bg-white/10 px-2.5 py-1 rounded-full">
                  National Narcotics Helpline
                </span>
                <h3 className="text-lg font-black text-white">
                  MANAS Toll-Free Helpline
                </h3>
                <div className="text-2xl sm:text-3xl font-black text-[#CAD182] tracking-wide">
                  1933
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  24×7 national helpline by the Narcotics Control Bureau (NCB) for drug-related complaints, guidance, and rehabilitation support.
                </p>
              </div>

              {/* National De-Addiction Helpline */}
              <div className="bg-white/5 border border-white/15 rounded-2xl p-6 space-y-3">
                <span className="inline-block text-[10px] font-black uppercase tracking-wider text-[#CAD182] bg-white/10 px-2.5 py-1 rounded-full">
                  Ministry of Social Justice
                </span>
                <h3 className="text-lg font-black text-white">
                  De-Addiction Support Line
                </h3>
                <div className="text-2xl sm:text-3xl font-black text-[#CAD182] tracking-wide">
                  14446
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Free, confidential counselling and primary support for individuals and families seeking help to overcome substance dependence.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. INTERACTIVE BILINGUAL STUDENT PLEDGE */}
        <section className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm">
          <div className="max-w-4xl mx-auto text-center space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F]">
              <ShieldCheck size={14} />
              <span>Student Oath • Nasha Mukt Campus</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
              Say Yes to Life, No to Drugs
            </h2>

            {/* Language Switcher */}
            <div className="inline-flex rounded-xl bg-[#FAF9F5] p-1 border border-slate-200">
              <button
                type="button"
                onClick={() => setPledgeLang('en')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  pledgeLang === 'en'
                    ? 'bg-[#0C1D3F] text-[#CAD182]'
                    : 'text-slate-600 hover:text-[#0C1D3F]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setPledgeLang('pa')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold font-gurmukhi transition-all cursor-pointer ${
                  pledgeLang === 'pa'
                    ? 'bg-[#0C1D3F] text-[#CAD182]'
                    : 'text-slate-600 hover:text-[#0C1D3F]'
                }`}
              >
                ਪੰਜਾਬੀ
              </button>
            </div>

            <div className="bg-[#FAF9F5] rounded-2xl p-6 sm:p-8 border border-slate-200 text-left sm:text-center">
              {pledgeLang === 'en' ? (
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic">
                  “I solemnly pledge that I will stay away from all forms of drugs and intoxicating substances. I will actively support the Government of Punjab’s Yudh Nashian Virudh campaign, promote a healthy and positive environment on campus, stand by my peers through constructive friendship, and contribute my best towards building a drug-free, prosperous Punjab.”
                </p>
              ) : (
                <p className="font-gurmukhi text-slate-800 text-base sm:text-lg leading-loose">
                  “ਮੈਂ ਦ੍ਰਿੜ੍ਹ ਸੰਕਲਪ ਕਰਦਾ/ਕਰਦੀ ਹਾਂ ਕਿ ਮੈਂ ਹਰ ਤਰ੍ਹਾਂ ਦੇ ਨਸ਼ਿਆਂ ਅਤੇ ਨਸ਼ੀਲੇ ਪਦਾਰਥਾਂ ਤੋਂ ਦੂਰ ਰਹਾਂਗਾ/ਰਹਾਂਗੀ। ਮੈਂ ਪੰਜਾਬ ਸਰਕਾਰ ਦੀ ‘ਯੁੱਧ ਨਸ਼ਿਆਂ ਵਿਰੁੱਧ’ ਮੁਹਿੰਮ ਵਿੱਚ ਸਰਗਰਮ ਸਹਿਯੋਗ ਦਿਆਂਗਾ/ਦਿਆਂਗੀ, ਕਾਲਜ ਕੈਂਪਸ ਵਿੱਚ ਸਿਹਤਮੰਦ ਅਤੇ ਸਕਾਰਾਤਮਕ ਮਾਹੌਲ ਬਣਾਉਣ ਵਿੱਚ ਯੋਗਦਾਨ ਪਾਵਾਂਗਾ/ਪਾਵਾਂਗੀ ਅਤੇ ਨਸ਼ਾ ਮੁਕਤ, ਖੁਸ਼ਹਾਲ ਪੰਜਾਬ ਦੀ ਸਿਰਜਣਾ ਲਈ ਹਮੇਸ਼ਾ ਵਚਨਬੱਧ ਰਹਾਂਗਾ/ਰਹਾਂਗੀ।”
                </p>
              )}
            </div>

            <div className="pt-1">
              {pledgeTaken ? (
                <div className="inline-flex items-center gap-2 bg-[#F7F8F0] text-[#0C1D3F] border-2 border-[#CAD182] px-6 py-3 rounded-xl text-sm font-black shadow-xs">
                  <CheckCircle2 size={18} className="text-[#5C6225]" />
                  <span>Pledge Taken — Proud Supporter of Nasha Mukt Punjab</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setPledgeTaken(true)}
                  className="inline-flex items-center gap-2 bg-[#0C1D3F] hover:bg-[#162B5B] text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow-md transition-all cursor-pointer"
                >
                  <ShieldCheck size={17} className="text-[#CAD182]" />
                  <span>I Take the Drug-Free Campus Pledge</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* 6. CONTACT & RELATED LINKS */}
        <section className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] border border-[#D6DC9F] px-3 py-1 rounded-full mb-3">
                <Building2 size={13} />
                <span>Institutional Nodal Wing</span>
              </div>
              <h3 className="text-xl font-black text-[#0C1D3F]">
                Government College, Dera Bassi
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Students seeking guidance, peer support, or wishing to volunteer for anti-drug awareness drives may contact the Yudh Nashian Virudh Committee.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                <Users size={16} className="text-[#5C6225] shrink-0 mt-0.5" />
                <span>
                  <strong>Committee:</strong> Smt. Reetika, Smt. Bhawna &amp; Dr. Nirmal Singh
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
                to="/extra-curricular/red-ribbon-club"
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-[#0C1D3F] hover:bg-[#162B5B] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>Explore Red Ribbon Club</span>
                <ArrowRight size={14} className="text-[#CAD182]" />
              </Link>
              <Link
                to="/extra-curricular/nss"
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b5bd65] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>Explore NSS Unit</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
