import React from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  User,
  Mail,
  Phone,
  Sparkles,
  Award,
  BookOpen,
  Calendar,
  GraduationCap,
  ShieldCheck,
  Heart,
  Quote,
  Building2,
  Clock,
  ArrowRight,
  ExternalLink,
  MapPin,
  CheckCircle2
} from 'lucide-react';
import { principal } from '../data/content';

const PrincipalMessagePage = () => {
  return (
    <div className="min-h-screen bg-slate-50 pt-8 sm:pt-12 pb-24 font-sans text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">

        {/* BREADCRUMB */}
        <div className="flex items-center space-x-2 text-xs text-slate-500 -mb-6">
          <Link to="/" className="hover:text-[#b1ba61] flex items-center gap-1 font-medium">
            <Home size={13} />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="text-slate-600 font-medium">About Us</span>
          <span>/</span>
          <span className="text-[#b1ba61] font-bold">Principal's Message</span>
        </div>

        {/* HERO BANNER */}
        <section className="bg-gradient-to-br from-[#0C1D3F] via-[#152E55] to-[#3D4117] text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden border border-slate-700/40">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#b1ba61]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#CAD182]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-8">
              {/* Badges strip */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="inline-flex items-center gap-2 bg-[#F7F8F0] text-[#b1ba61] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider shadow-sm border border-[#D6DC9F]">
                  <Sparkles size={14} className="text-[#b1ba61]" />
                  <span>Leadership Desk · Government College, Dera Bassi</span>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur text-white px-3.5 py-1.5 rounded-full text-xs font-semibold border border-white/20">
                  <Calendar size={13} className="text-[#CAD182]" />
                  <span>Est. 1975 · 50 Saal Bemisaal</span>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-200 px-3.5 py-1.5 rounded-full text-xs font-bold border border-emerald-400/30">
                  <Award size={13} className="text-emerald-300" />
                  <span>NAAC Grade B++</span>
                </div>
              </div>

              {/* Title & Punjabi Script */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight font-sans text-white leading-tight">
                Principal's Message
              </h1>
              <p className="font-gurmukhi text-lg sm:text-2xl text-amber-200/90 font-medium mt-2">
                ਪ੍ਰਿੰਸੀਪਲ ਸਾਹਿਬਾ ਦਾ ਸੰਦੇਸ਼
              </p>

              <p className="text-slate-200 text-sm sm:text-base max-w-2xl mt-4 leading-relaxed font-light">
                Welcome to Government College, Dera Bassi. Fostering academic rigor, moral character, holistic personality development, and NEP 2020-aligned contemporary education for every learner.
              </p>

              {/* Quick stats / highlight badges */}
              <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-[#CAD182]">50+ Yrs</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">Educational Legacy</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-white">NEP 2020</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">Curriculum Aligned</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-emerald-300">Grade B++</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">NAAC Accredited</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-amber-300">Open Door</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">Student Mentorship</span>
                </div>
              </div>
            </div>

            {/* Right: Principal Portrait Card */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/30 group w-full max-w-sm aspect-square bg-slate-800">
                <img 
                  src="/images/principal/principal-vinita-rao.jpg" 
                  alt="Principal Smt. Vinita Rao - Government College Dera Bassi" 
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C1D3F]/85 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-center bg-black/40 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-white/20">
                  <h3 className="text-base font-black text-white">{principal.name}</h3>
                  <p className="text-xs font-bold text-[#CAD182] uppercase tracking-wider">{principal.designation}</p>
                  <p className="text-[11px] text-slate-200 mt-0.5">Government College, Dera Bassi</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* MAIN MESSAGE & ADDRESS SECTION */}
        <section className="bg-white rounded-3xl p-8 sm:p-14 border border-slate-200/80 shadow-sm relative overflow-hidden">
          <div className="max-w-4xl mx-auto space-y-8">
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#F7F8F0] border border-[#D6DC9F] flex items-center justify-center text-[#b1ba61] shrink-0 shadow-xs">
                <Quote size={24} className="rotate-180" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#b1ba61]">From The Principal's Desk</span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
                  "Your Future at the Threshold of a New Era"
                </h2>
              </div>
            </div>

            {/* In-depth Narrative */}
            <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-base sm:text-lg space-y-6">
              <p className="bg-[#F7F8F0] p-6 sm:p-8 rounded-2xl border-l-4 border-[#b1ba61] text-slate-800 font-medium shadow-xs">
                "Welcome to Government College, Dera Bassi. As we stand at the threshold of a new era with the implementation of the National Education Policy (NEP 2020), our institution is committed to providing NEP 2020-aligned education that equips every student with contemporary skills, multidisciplinary depth, and critical perspective."
              </p>

              <p>
                Our college has been a shining beacon of higher education for the youth of Dera Bassi, SAS Nagar (Mohali), and adjoining rural regions for over five decades. Founded in 1975, the institution has nurtured thousands of graduates who are today serving with distinction in public service, education, defense forces, commerce, and corporate sectors.
              </p>

              <p>
                Our fundamental educational vision focuses on <strong>holistic development</strong>—fostering not only academic brilliance but also character, moral ethics, creative thinking, and physical fitness. We take immense pride in seamlessly balancing our rich 50-year institutional heritage with modernity, integrating cutting-edge digital learning tools while honoring timeless traditions of academic integrity.
              </p>

              <p>
                Education at Government College, Dera Bassi transcends the traditional classroom boundaries. Through active participation in the <strong>National Cadet Corps (NCC)</strong>, <strong>National Service Scheme (NSS)</strong>, <strong>Red Ribbon Club</strong>, <strong>Sports Tournaments</strong>, and vibrant <strong>Youth Festivals</strong>, our students acquire leadership acumen, community empathy, and lifelong camaraderie.
              </p>

              <p>
                To every student stepping into our halls: embrace the transformative journey ahead and realize your fullest potential as enlightened citizens and future leaders.
              </p>
            </div>

            {/* Signature Block */}
            <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-black text-[#0C1D3F]">{principal.name}</h3>
                <p className="text-sm font-bold text-[#b1ba61] uppercase tracking-wider">{principal.designation}</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Government College, Dera Bassi (Mohali), Punjab</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a 
                  href={`mailto:${principal.email}`} 
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#B5BD67] px-4 py-2.5 rounded-xl shadow-xs transition-colors"
                >
                  <Mail size={15} />
                  <span>{principal.email}</span>
                </a>
                <a 
                  href="tel:01762295167" 
                  className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-4 py-2.5 rounded-xl transition-colors border border-slate-200"
                >
                  <Phone size={15} />
                  <span>01762-295167</span>
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* KEY PILLARS OF LEADERSHIP */}
        <section className="space-y-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 text-[#b1ba61] bg-[#b1ba61]/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles size={14} />
              <span>Institutional Pillars</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
              Our Guiding Principles & Commitments
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Core institutional objectives championing student-centered excellence:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:border-[#b1ba61]/40 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold mb-4">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">NEP 2020 Curriculum</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Multidisciplinary learning, flexible credit framework, and practical skill development aligned with university syllabi.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:border-[#b1ba61]/40 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold mb-4">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Safe & Inclusive Campus</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Zero tolerance for ragging, dedicated Women Development Cell, transparent grievances, and student-first discipline.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:border-[#b1ba61]/40 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center font-bold mb-4">
                <Building2 size={24} />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Modern Infrastructure</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                15-acre permanent green campus, smart classrooms, IT labs, sports stadium, and air-conditioned Central Library.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:border-[#b1ba61]/40 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-rose-100 text-[#b1ba61] flex items-center justify-center font-bold mb-4">
                <Heart size={24} />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">"Dastak" Mentorship</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Signature weekly direct student-principal dialogue sessions for continuous listening, personal advice, and rapid support.
              </p>
            </div>

          </div>
        </section>

        {/* OFFICE DESK & CONTACT DETAILS */}
        <section className="bg-[#FAF9F5] rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#b1ba61] bg-[#b1ba61]/10 px-3 py-1 rounded-full mb-3">
                <Building2 size={13} />
                <span>Office Details</span>
              </div>
              <h3 className="text-xl font-black text-[#0C1D3F]">Office of the Principal</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Administrative Block, Ground Floor, Government College, Dera Bassi, SAS Nagar (Mohali), Punjab – 140507.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                <Clock size={16} className="text-[#b1ba61] shrink-0" />
                <span><strong>Office Hours:</strong> Monday – Friday (9:00 AM – 4:00 PM)</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                <Phone size={16} className="text-[#b1ba61] shrink-0" />
                <span><strong>Telephone:</strong> 01762-295167</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                <Mail size={16} className="text-[#b1ba61] shrink-0" />
                <span><strong>Official Email:</strong> principal.gcdb@punjab.gov.in</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-3 justify-center">
              <Link 
                to="/about/history" 
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-[#0C1D3F] hover:bg-[#152E55] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>Read College History</span>
                <ArrowRight size={14} />
              </Link>
              <Link 
                to="/about/vision-mission" 
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#B5BD67] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>Vision & Mission</span>
                <ArrowRight size={14} />
              </Link>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
};

export default PrincipalMessagePage;
