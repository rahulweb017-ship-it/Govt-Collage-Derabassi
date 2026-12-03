import React from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  Microscope,
  BookOpen,
  Lightbulb,
  FileSearch,
  Sparkles,
  CheckCircle2,
  Globe,
  ExternalLink,
  Building2,
  Phone,
  Mail,
  ArrowRight,
  GraduationCap,
  Users
} from 'lucide-react';

const rdPillars = [
  {
    number: '01',
    title: 'Cultivating Student & Faculty Research',
    description:
      'Creates curiosity, research orientation, and analytical inquiry among undergraduate and postgraduate students across Humanities, Sciences, Commerce, and IT.',
    icon: Microscope
  },
  {
    number: '02',
    title: 'NEP 2020 Minor & Capstone Projects',
    description:
      'Mentors students on credit-bearing Minor Projects, Field-Based Learning, Community Research, and 4th-year Honours research work mandated under NEP 2020.',
    icon: GraduationCap
  },
  {
    number: '03',
    title: 'Academic Seminars & Research Lectures',
    description:
      'Regularly organizes research methodology seminars, paper presentation forums, and expert academic lectures connecting learners with scholars.',
    icon: BookOpen
  },
  {
    number: '04',
    title: 'Digital Research & Publications Access',
    description:
      'Connects students and faculty to ONOS (One Nation One Subscription), Shodhganga, INFLIBNET N-LIST, and NDLI inside the Amrita Pritam Memorial Library.',
    icon: FileSearch
  }
];

const researchPortals = [
  { name: 'Shodhganga — Indian Electronic Theses & Dissertations', url: 'https://shodhganga.inflibnet.ac.in/' },
  { name: 'INFLIBNET Centre (N-LIST Academic Journals)', url: 'https://www.inflibnet.ac.in/' },
  { name: 'National Digital Library of India (NDLI)', url: 'https://ndl.iitkgp.ac.in/' },
  { name: 'SWAYAM — Research & Higher Education Courses', url: 'https://swayam.gov.in/' }
];

export default function RdCellPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-800 font-sans selection:bg-[#CAD182]/30 selection:text-[#0C1D3F]">
      {/* 1. HERO BANNER */}
      <section className="relative bg-[#0C1D3F] text-white pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden border-b-4 border-[#CAD182]">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#CAD182]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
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
            <span className="text-[#CAD182] font-semibold">R&amp;D Cell</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                  <Microscope size={14} />
                  <span>Academic Inquiry &amp; Research Wing</span>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/10 text-white px-3.5 py-1 rounded-full text-xs font-semibold border border-white/20">
                  <Sparkles size={13} className="text-[#CAD182]" />
                  <span>Prospectus 2026–27 • NEP 2020 Research Focus</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-display">
                Research &amp; Development Cell (R&amp;D)
              </h1>

              <p className="font-gurmukhi text-lg sm:text-2xl text-[#E5C07B] font-semibold">
                ਰਿਸਰਚ ਅਤੇ ਡਿਵੈਲਪਮੈਂਟ ਸੈੱਲ • ਸਰਕਾਰੀ ਕਾਲਜ, ਡੇਰਾ ਬੱਸੀ
              </p>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                Promoting a vibrant culture of academic research, critical analysis, project-based learning, and scholarly seminars for students and faculty at Government College, Dera Bassi.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#research-repositories"
                  className="inline-flex items-center gap-2 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all"
                >
                  <Globe size={16} />
                  <span>National Research Portals</span>
                </a>
                <Link
                  to="/extra-curricular/iic-cell"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl border border-white/25 backdrop-blur-xs transition-all"
                >
                  <span>Explore IIC Cell</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 space-y-4 shadow-2xl">
                <div className="flex items-center gap-3 border-b border-white/15 pb-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#CAD182] text-[#0C1D3F] flex items-center justify-center shrink-0">
                    <FileSearch size={22} />
                  </div>
                  <div>
                    <div className="text-[11px] font-black uppercase tracking-wider text-[#CAD182]">
                      Scholarly Culture
                    </div>
                    <div className="text-base font-black text-white">Research &amp; Inquiry</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { val: 'ONOS', lbl: 'National E-Journals' },
                    { val: '20 Depts', lbl: 'Interdisciplinary Scope' },
                    { val: 'NEP 2020', lbl: 'Projects & Field Work' },
                    { val: '19,000+', lbl: 'Library Books & Refs' }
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
              About the Research &amp; Development Cell
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-[#D6DC9F]/80 space-y-3">
              <div className="font-gurmukhi text-lg font-bold text-[#0C1D3F]">
                ਰਿਸਰਚ ਅਤੇ ਡਿਵੈਲਪਮੈਂਟ ਸੈੱਲ
              </div>
              <p className="font-gurmukhi text-[15px] text-slate-800 leading-[1.9]">
                ਰਿਸਰਚ ਅਤੇ ਡਿਵੈਲਪਮੈਂਟ ਸੈੱਲ ਵਿਦਿਆਰਥੀਆਂ ਵਿੱਚ ਖੋਜ ਪ੍ਰਤੀ ਰੁਚੀ ਅਤੇ ਜਾਗਰੂਕਤਾ ਪੈਦਾ ਕਰਨ ਲਈ ਕੰਮ ਕਰਦਾ ਹੈ। ਇਹ ਸੈੱਲ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਨਵੇਂ ਵਿਚਾਰਾਂ, ਖੋਜ ਪ੍ਰੋਜੈਕਟਾਂ ਅਤੇ ਅਕਾਦਮਿਕ ਗਤੀਵਿਧੀਆਂ ਨਾਲ ਜੋੜਦਾ ਹੈ। ਖੋਜ-ਅਧਾਰਿਤ ਸਿੱਖਿਆ ਰਾਹੀਂ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਵਿਸ਼ਲੇਸ਼ਣਾਤਮਕ ਅਤੇ ਰਚਨਾਤਮਕ ਯੋਗਤਾ ਵਿੱਚ ਵਾਧਾ ਹੁੰਦਾ ਹੈ। ਸੈੱਲ ਵੱਲੋਂ ਸਮੇਂ-ਸਮੇਂ ’ਤੇ ਸੈਮੀਨਾਰ, ਲੈਕਚਰਜ਼ ਦਾ ਆਯੋਜਨ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-3">
              <div className="text-lg font-black text-[#0C1D3F]">
                Advancing Analytical Thinking &amp; Project-Based Learning
              </div>
              <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                The Research &amp; Development (R&amp;D) Cell works to spark research interest and scholarly awareness among students. It connects learners with fresh ideas, structured research projects, and enriching academic activities. Through research-oriented education, students sharpen their analytical and creative capabilities, supported by periodic seminars, methodology workshops, and expert lectures organized by the cell.
              </p>
            </div>
          </div>
        </section>

        {/* 3. FOUR CORE RESEARCH PILLARS */}
        <section className="space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
              <Microscope size={14} />
              <span>Research Ecosystem</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
              Key Focus Areas of the R&amp;D Cell
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rdPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.number}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-lg transition-all flex items-start gap-5 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#0C1D3F] text-[#CAD182] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    <Icon size={22} />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-black uppercase tracking-wider text-[#5C6225]">
                      Focus {pillar.number}
                    </span>
                    <h3 className="text-lg font-black text-[#0C1D3F]">{pillar.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. NATIONAL RESEARCH REPOSITORIES */}
        <section id="research-repositories" className="scroll-mt-40 bg-[#0C1D3F] text-white rounded-3xl p-7 sm:p-11 shadow-xl space-y-6">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1.5 rounded-full">
              <Globe size={13} />
              <span>Open Research Resources</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              National Digital Research Repositories
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Students and faculty conducting research projects can access peer-reviewed journals, Indian Ph.D. theses, and academic references through our library and fully Wi-Fi enabled campus.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {researchPortals.map((portal) => (
              <a
                key={portal.url}
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/15 hover:border-[#CAD182]/70 transition-all group"
              >
                <span className="text-sm font-bold text-white group-hover:text-[#CAD182] transition-colors">
                  {portal.name}
                </span>
                <ExternalLink size={15} className="text-[#CAD182] shrink-0 ml-2" />
              </a>
            ))}
          </div>
        </section>

        {/* 5. CONTACT & RELATED CELLS */}
        <section className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] border border-[#D6DC9F] px-3 py-1 rounded-full mb-2">
                <Building2 size={13} />
                <span>Research Desk</span>
              </div>
              <h3 className="text-xl font-black text-[#0C1D3F]">Collaborate with R&amp;D Cell</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                Reach out to departmental faculty mentors or the IQAC / Research Desk for project mentorship and seminar participation.
              </p>
            </div>
            <div className="space-y-2.5 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center gap-2.5">
                <Users size={15} className="text-[#5C6225]" />
                <span><strong>Coordination:</strong> R&amp;D Cell &amp; IQAC Wing</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={15} className="text-[#5C6225]" />
                <span><strong>College Office:</strong> 01762-295167</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={15} className="text-[#5C6225]" />
                <span><strong>Email:</strong> gcderabassi@gmail.com</span>
              </div>
            </div>
            <div className="flex flex-col gap-2.5">
              <Link
                to="/extra-curricular/iic-cell"
                className="inline-flex items-center justify-center gap-2 bg-[#0C1D3F] hover:bg-[#162B5B] text-white text-xs font-bold px-5 py-3 rounded-xl transition-colors"
              >
                <span>Explore IIC Cell</span>
                <ArrowRight size={14} className="text-[#CAD182]" />
              </Link>
              <Link
                to="/infrastructure/library"
                className="inline-flex items-center justify-center gap-2 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] text-xs font-black px-5 py-3 rounded-xl transition-colors"
              >
                <span>Amrita Pritam Memorial Library</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
