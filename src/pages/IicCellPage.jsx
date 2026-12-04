import React from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  Lightbulb,
  Rocket,
  Briefcase,
  Users,
  Sparkles,
  CheckCircle2,
  Building2,
  Award,
  Phone,
  Mail,
  ArrowRight,
  Presentation,
  Factory,
  Target
} from 'lucide-react';

const iicObjectives = [
  {
    number: '01',
    title: 'Foster Innovation & Startup Culture',
    description:
      'Inspire students across Arts, Science, Commerce, IT, and Management to think creatively, identify real-world problems, and transform novel ideas into viable startups.',
    icon: Lightbulb
  },
  {
    number: '02',
    title: 'Workshops, Seminars & Expert Talks',
    description:
      'Organize regular innovation workshops, design-thinking bootcamps, intellectual property (IPR) sessions, and interactive lectures by entrepreneurs and industry leaders.',
    icon: Presentation
  },
  {
    number: '03',
    title: 'Business Plan & Ideation Competitions',
    description:
      'Conduct campus pitch competitions, business model challenges, and prototype showcases to hone entrepreneurial confidence and teamwork.',
    icon: Target
  },
  {
    number: '04',
    title: 'Industrial Exposure & Field Visits',
    description:
      'Leverage Dera Bassi’s strong industrial corridor to arrange educational industrial visits, internships, and collaborative industry–academia mentoring.',
    icon: Factory
  }
];

const iicCommitteeMembers = [
  { en: 'Dr. Prabhjot Kaur', pa: 'ਡਾ. ਪ੍ਰਭਜੋਤ ਕੌਰ', role: 'President' },
  { en: 'Smt. Kanu Garg', pa: 'ਸ੍ਰੀਮਤੀ ਕਨੂੰ ਗਰਗ', role: 'Vice President' },
  { en: 'Shri Anshul Bhatia', pa: 'ਸ੍ਰੀ ਅੰਸ਼ੁਲ ਭਾਟੀਆ', role: 'Convener' },
  { en: 'Smt. Bhawna', pa: 'ਸ੍ਰੀਮਤੀ ਭਾਵਨਾ' },
  { en: 'Dr. Sumita Katoch', pa: 'ਡਾ. ਸੁਮਿਤਾ ਕਟੋਚ' },
  { en: 'Dr. Nancy', pa: 'ਡਾ. ਨੈਨਸੀ' },
  { en: 'Dr. Harvinder Kaur', pa: 'ਡਾ. ਹਰਵਿੰਦਰ ਕੌਰ' },
  { en: 'Dr. Gurpreet Kaur', pa: 'ਡਾ. ਗੁਰਪ੍ਰੀਤ ਕੌਰ' },
  { en: 'Smt. Shweta Kharbanda', pa: 'ਸ੍ਰੀਮਤੀ ਸ਼ਵੇਤਾ ਖਰਬੰਦਾ' },
  { en: 'Shri Avtar Singh', pa: 'ਸ੍ਰੀ ਅਵਤਾਰ ਸਿੰਘ' },
  { en: 'Dr. Gurmeet Singh', pa: 'ਡਾ. ਗੁਰਮੀਤ ਸਿੰਘ' },
  { en: 'Smt. Tarandeep Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਤਰਨਦੀਪ ਕੌਰ' },
  { en: 'Smt. Jaitika', pa: 'ਸ੍ਰੀਮਤੀ ਜੈਤਿਕਾ' },
  { en: 'Dr. Amanjeet Kaur', pa: 'ਡਾ. ਅਮਨਜੀਤ ਕੌਰ' },
  { en: 'Smt. Amrinder Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਅਮਰਿੰਦਰ ਕੌਰ' },
  { en: 'Dr. Naveen', pa: 'ਡਾ. ਨਵੀਨ' }
];

export default function IicCellPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-800 font-sans selection:bg-[#CAD182]/30 selection:text-[#0C1D3F]">
      {/* 1. HERO BANNER */}
      <section className="relative bg-[#0C1D3F] text-white pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden border-b-4 border-[#CAD182]">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#CAD182]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-phulkari-pattern opacity-10 pointer-events-none" />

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
            <span className="text-[#CAD182] font-semibold">IIC Cell</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                  <Lightbulb size={14} />
                  <span>Innovation &amp; Entrepreneurship Wing</span>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/10 text-white px-3.5 py-1 rounded-full text-xs font-semibold border border-white/20">
                  <Sparkles size={13} className="text-[#CAD182]" />
                  <span>Prospectus 2026–27 • Committee #41</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-display">
                Institutional Innovation Council (IIC)
              </h1>

              <p className="font-gurmukhi text-lg sm:text-2xl text-[#E5C07B] font-semibold">
                ਇੰਸਟੀਚਿਊਸ਼ਨਲ ਇਨੋਵੇਸ਼ਨ ਕੌਂਸਲ (ਆਈ.ਆਈ.ਸੀ.) • ਸਰਕਾਰੀ ਕਾਲਜ, ਡੇਰਾ ਬੱਸੀ
              </p>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                Dedicated to fostering creativity, entrepreneurial thinking, startup readiness, and industry collaboration among students through workshops, expert lectures, business plan competitions, and industrial visits.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#iic-committee"
                  className="inline-flex items-center gap-2 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all"
                >
                  <Users size={16} />
                  <span>IIC Council Members (16)</span>
                </a>
                <Link
                  to="/extra-curricular/rd-cell"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl border border-white/25 backdrop-blur-xs transition-all"
                >
                  <span>Explore R&amp;D Cell</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 space-y-4 shadow-2xl">
                <div className="flex items-center gap-3 border-b border-white/15 pb-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#CAD182] text-[#0C1D3F] flex items-center justify-center shrink-0">
                    <Rocket size={22} />
                  </div>
                  <div>
                    <div className="text-[11px] font-black uppercase tracking-wider text-[#CAD182]">
                      Startup &amp; Ideation Hub
                    </div>
                    <div className="text-base font-black text-white">Student Innovation Ecosystem</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { val: '16', lbl: 'Faculty IIC Members' },
                    { val: 'NEP 2020', lbl: 'Experiential Focus' },
                    { val: 'B-Plans', lbl: 'Startup Pitch Contests' },
                    { val: 'Industry', lbl: 'Dera Bassi Visits' }
                  ].map((s, idx) => (
                    <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-3 text-center">
                      <div className="text-lg font-black text-[#CAD182]">{s.val}</div>
                      <div className="text-[11px] text-slate-200 mt-0.5">{s.lbl}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-16">
        {/* 2. OFFICIAL PROSPECTUS MANDATE (BILINGUAL) */}
        <section className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
              <Sparkles size={14} />
              <span>Official Mandate • Prospectus 2026–27 (Page 21)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
              About the Institutional Innovation Council (IIC)
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-[#D6DC9F]/80 space-y-3">
              <div className="font-gurmukhi text-lg font-bold text-[#0C1D3F]">
                ਇੰਸਟੀਚਿਊਸ਼ਨਲ ਇਨੋਵੇਸ਼ਨ ਕੌਂਸਲ (ਆਈ.ਆਈ.ਸੀ.)
              </div>
              <p className="font-gurmukhi text-[15px] text-slate-800 leading-[1.9]">
                ਆਈ.ਆਈ.ਸੀ. ਵਿਦਿਆਰਥੀਆਂ ਵਿੱਚ ਨਵੀਨਤਾ, ਉੱਦਮਤਾ ਅਤੇ ਸਟਾਰਟਅੱਪ ਨੂੰ ਉਤਸ਼ਾਹਿਤ ਕਰਨ ਵਾਸਤੇ ਅਹਿਮ ਭੂਮਿਕਾ ਨਿਭਾਉਂਦੀ ਹੈ। ਇਸ ਮੰਚ ਰਾਹੀਂ ਵਰਕਸ਼ਾਪਾਂ, ਸੈਮੀਨਾਰਾਂ, ਮਾਹਿਰ ਲੈਕਚਰਾਂ, ਬਿਜ਼ਨਸ ਯੋਜਨਾ ਮੁਕਾਬਲਿਆਂ ਅਤੇ ਉਦਯੋਗਿਕ ਦੌਰਿਆਂ ਦਾ ਆਯੋਜਨ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਰਚਨਾਤਮਕ ਸੋਚ, ਟੀਮ ਵਰਕ ਵਰਗੇ ਹੁਨਰ ਵਿਕਸਿਤ ਕਰਨ ਲਈ ਪ੍ਰੇਰਿਤ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-3">
              <div className="text-lg font-black text-[#0C1D3F]">
                Nurturing Creative Thinking, Teamwork &amp; Enterprise
              </div>
              <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                The Institutional Innovation Council (IIC) plays a vital role in encouraging innovation, entrepreneurship, and startup culture among students at Government College, Dera Bassi. Through this platform, the college regularly organizes workshops, seminars, expert guest lectures, business plan competitions, and industrial visits—motivating learners to build creative thinking, leadership, and teamwork skills for modern careers.
              </p>
            </div>
          </div>
        </section>

        {/* 3. CORE FOCUS AREAS */}
        <section className="space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
              <Rocket size={14} />
              <span>Key Activities &amp; Programmes</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
              What IIC Organizes for Students
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {iicObjectives.map((obj) => {
              const Icon = obj.icon;
              return (
                <div
                  key={obj.number}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-lg transition-all flex items-start gap-5 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#0C1D3F] text-[#CAD182] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    <Icon size={22} />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-black uppercase tracking-wider text-[#5C6225]">
                      Pillar {obj.number}
                    </span>
                    <h3 className="text-lg font-black text-[#0C1D3F]">{obj.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{obj.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. OFFICIAL IIC COMMITTEE MEMBERS (SESSION 2026–27) */}
        <section id="iic-committee" className="scroll-mt-40 bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1 rounded-full border border-[#D6DC9F] mb-2">
                <Award size={13} />
                <span>Session 2026–27 • College Committee #41</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
                Institutional Innovation Council (IIC) Committee
              </h2>
            </div>
            <Link
              to="/academics/college-committees"
              className="text-xs font-bold text-[#5C6225] hover:text-[#0C1D3F] underline"
            >
              View All 50 College Committees →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {iicCommitteeMembers.map((member, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-3 p-3.5 rounded-2xl border transition-colors ${
                  member.role
                    ? 'bg-[#F7F8F0] border-[#b1ba61] shadow-2xs'
                    : 'bg-[#FAF9F5] border-slate-200/80 hover:border-[#b1ba61]'
                }`}
              >
                <span className="w-7 h-7 rounded-full bg-[#0C1D3F] text-[#CAD182] text-xs font-black flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-black text-[#0C1D3F] leading-snug">
                    {member.en}
                    {member.role && (
                      <span className="ml-1.5 inline-block text-[10px] font-black uppercase tracking-wider bg-[#0C1D3F] text-[#CAD182] px-2 py-0.5 rounded-md align-middle">
                        {member.role}
                      </span>
                    )}
                  </div>
                  <div className="font-gurmukhi text-xs text-slate-500 truncate mt-0.5">{member.pa}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. CONTACT & NEXT LINKS */}
        <section className="bg-[#0C1D3F] text-white rounded-3xl p-7 sm:p-10 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#CAD182] bg-white/10 px-3 py-1 rounded-full mb-2">
                <Building2 size={13} />
                <span>Pitch Your Idea</span>
              </div>
              <h3 className="text-xl font-black text-white">Join IIC Innovation Activities</h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                Open to students across all UG and PG streams interested in innovation, startups, and entrepreneurship.
              </p>
            </div>
            <div className="space-y-2.5 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center gap-2.5">
                <Phone size={15} className="text-[#CAD182]" />
                <span><strong>College Office:</strong> 01762-295167</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={15} className="text-[#CAD182]" />
                <span><strong>Email:</strong> gcderabassi@gmail.com</span>
              </div>
            </div>
            <div className="flex flex-col gap-2.5">
              <Link
                to="/extra-curricular/rd-cell"
                className="inline-flex items-center justify-center gap-2 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] text-xs font-black px-5 py-3 rounded-xl transition-colors"
              >
                <span>Explore R&amp;D Cell</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                to="/placement"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-5 py-3 rounded-xl border border-white/20 transition-colors"
              >
                <span>Career Guidance &amp; Placement Cell</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
