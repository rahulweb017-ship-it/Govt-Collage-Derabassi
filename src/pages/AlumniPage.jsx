import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  ChevronLeft,
  GraduationCap,
  Briefcase,
  Building2,
  Users,
  Search,
  Award,
  ShieldCheck,
  Sparkles,
  Calendar,
  Maximize2,
  X,
  Phone,
  Mail,
  ArrowRight
} from 'lucide-react';

const alumniProfiles = [
  {
    id: 'alumni-6',
    name: 'Harpreet Kaur',
    designation: 'Accountant',
    company: 'Featherlite Furniture (Mohali)',
    batch: 'B.Com (Batch 2018–21)',
    sector: 'Finance & Accounting',
    fullDescription: 'Harpreet Kaur — Accountant, Featherlite Furniture (Mohali) • B.Com Batch 2018–21',
    image: '/images/alumni/harpreet-kaur.jpg'
  },
  {
    id: 'alumni-21',
    name: 'Vaishali Chauhan',
    designation: 'Senior Fashion Consultant',
    company: 'Superdrive, Bangalore',
    batch: 'B.A. (Batch 2020–23)',
    sector: 'Corporate, IT & Healthcare',
    fullDescription: 'Vaishali Chauhan — Senior Fashion Consultant, Superdrive, Bangalore • B.A. Batch 2020–23',
    image: '/images/alumni/vaishali-chauhan.jpeg'
  },
  {
    id: 'alumni-17',
    name: 'Saloni Dhiman',
    designation: 'Finance Assistant',
    company: 'Pernod Ricard India Pvt. Ltd.',
    batch: 'B.Com (Batch 2020–23)',
    sector: 'Finance & Accounting',
    fullDescription: 'Saloni Dhiman — Finance Assistant, Pernod Ricard India Pvt. Ltd. • B.Com Batch 2020–23',
    image: '/images/alumni/saloni-dhiman.jpeg'
  },
  {
    id: 'alumni-22',
    name: 'Vanshika Rani',
    designation: 'Accountant',
    company: 'Deekay Industries',
    batch: 'B.Com (Batch 2020–24)',
    sector: 'Finance & Accounting',
    fullDescription: 'Vanshika Rani — Accountant, Deekay Industries • B.Com Batch 2020–24',
    image: '/images/alumni/vanshika-rani.jpeg'
  },
  {
    id: 'alumni-8',
    name: 'Jasmeet Kaur',
    designation: 'Program Associate',
    company: 'Youth Dreamers Foundation',
    batch: 'B.Com (Batch 2020–23)',
    sector: 'Arts, Education & Social',
    fullDescription: 'Jasmeet Kaur — Program Associate, Youth Dreamers Foundation • B.Com Batch 2020–23',
    image: '/images/alumni/jasmeet-kaur.jpeg'
  },
  {
    id: 'alumni-11',
    name: 'Khushi',
    designation: 'Assistant Accountant',
    company: 'Uniteach Build Care',
    batch: 'B.Sc. Non-Medical (Batch 2021–24)',
    sector: 'Finance & Accounting',
    fullDescription: 'Khushi — Assistant Accountant, Uniteach Build Care • B.Sc. Non-Medical Batch 2021–24',
    image: '/images/alumni/khushi.jpeg?v=2'
  },
  {
    id: 'alumni-10',
    name: 'Kajal Bhatti',
    designation: 'Constable',
    company: 'Punjab Police',
    batch: 'B.Sc. Non-Medical (Batch 2017–20)',
    sector: 'Police & Defence',
    fullDescription: 'Kajal Bhatti — Constable, Punjab Police • B.Sc. Non-Medical Batch 2017–20',
    image: '/images/alumni/kajal-bhatti.jpeg'
  },
  {
    id: 'alumni-14',
    name: 'Pooja Kumari',
    designation: 'Business Development Executive',
    company: 'Saphinx Life Sciences',
    batch: 'B.A. (Batch 2020–23)',
    sector: 'Corporate, IT & Healthcare',
    fullDescription: 'Pooja Kumari — Business Development Executive, Saphinx Life Sciences • B.A. Batch 2020–23',
    image: '/images/alumni/pooja-kumari.jpeg'
  },
  {
    id: 'alumni-1',
    name: 'Akvinder Kaur',
    designation: 'Constable',
    company: 'Punjab Police',
    batch: 'B.Sc. Non-Medical (2021–24)',
    sector: 'Police & Defence',
    fullDescription: 'Akvinder Kaur — Constable, Punjab Police • B.Sc. Non-Medical (2021–24)',
    image: '/images/alumni/akvinder-kaur.jpeg'
  },
  {
    id: 'alumni-2',
    name: 'Amar Sharma',
    designation: 'CAPF SSB Constable',
    company: 'Sashastra Seema Bal (CAPF)',
    batch: 'B.Sc. Non-Medical (Batch 2018–2021)',
    sector: 'Police & Defence',
    fullDescription: 'Amar Sharma — CAPF SSB Constable • B.Sc. Non-Medical Batch 2018–2021',
    image: '/images/alumni/amar-sharma.jpeg?v=2'
  },
  {
    id: 'alumni-3',
    name: 'Atul Rana',
    designation: 'Defence Personnel',
    company: 'Indian Army',
    batch: 'B.Com (Batch 2021–24)',
    sector: 'Police & Defence',
    fullDescription: 'Atul Rana — Indian Army • B.Com Batch 2021–24',
    image: '/images/alumni/atul-rana.jpeg'
  },
  {
    id: 'alumni-4',
    name: 'Bhagwan Singh',
    designation: 'Actor and Theatre Director',
    company: 'Theatre & Performing Arts',
    batch: 'B.Com (Batch 2017–20)',
    sector: 'Arts, Education & Social',
    fullDescription: 'Bhagwan Singh — Actor and Theatre Director • B.Com Batch 2017–20',
    image: '/images/alumni/bhagwan-singh.jpeg'
  },
  {
    id: 'alumni-5',
    name: 'Gourav',
    designation: 'Private Job in School',
    company: 'School Education Sector',
    batch: 'B.A. (Batch 2020–23)',
    sector: 'Arts, Education & Social',
    fullDescription: 'Gourav — Private Job in School • B.A. Batch 2020–23',
    image: '/images/alumni/gourav.jpeg?v=2'
  },
  {
    id: 'alumni-7',
    name: 'Jaskaran Singh',
    designation: 'Accountant',
    company: 'Mittal and Garg, Chandigarh',
    batch: 'B.Com (Batch 2021–24)',
    sector: 'Finance & Accounting',
    fullDescription: 'Jaskaran Singh — Accountant, Mittal and Garg, Chandigarh • B.Com Batch 2021–24',
    image: '/images/alumni/jaskaran-singh.jpeg'
  },
  {
    id: 'alumni-9',
    name: 'Kailash Dhiman',
    designation: 'MRD Incharge Manager',
    company: 'Apollo Clinic, Sector 8C, Chandigarh',
    batch: 'B.A. (Batch 2021–24)',
    sector: 'Corporate, IT & Healthcare',
    fullDescription: 'Kailash Dhiman — MRD Incharge Manager, Apollo Clinic Sector 8C Chandigarh • B.A. Batch 2021–24',
    image: '/images/alumni/kailash-dhiman.jpeg'
  },
  {
    id: 'alumni-12',
    name: 'Maharaj Singh',
    designation: 'Accountant',
    company: 'Naachiketta Papers Ltd., Mubarakpur',
    batch: 'B.Com (Batch 2021–24)',
    sector: 'Finance & Accounting',
    fullDescription: 'Maharaj Singh — Accountant, Naachiketta Papers Ltd, Mubarakpur • B.Com Batch 2021–24',
    image: '/images/alumni/maharaj-singh.jpeg'
  },
  {
    id: 'alumni-13',
    name: 'Omji',
    designation: 'Seaman',
    company: 'Indian Navy',
    batch: 'B.A. (Batch 2019–22)',
    sector: 'Police & Defence',
    fullDescription: 'Omji — Seaman, Indian Navy • B.A. Batch 2019–22',
    image: '/images/alumni/omji.jpeg'
  },
  {
    id: 'alumni-15',
    name: 'Sahil Rana',
    designation: 'HEIS Clerk',
    company: 'Govt. College Dera Bassi',
    batch: 'Batch 2019–22',
    sector: 'Arts, Education & Social',
    fullDescription: 'Sahil Rana — HEIS Clerk at Govt. College Dera Bassi • Batch 2019–22',
    image: '/images/alumni/sahil-rana.jpeg'
  },
  {
    id: 'alumni-16',
    name: 'Sakshi Gupta',
    designation: 'Accountant',
    company: 'Kiran Foreign Trade',
    batch: 'B.Com (Batch 2018–21)',
    sector: 'Finance & Accounting',
    fullDescription: 'Sakshi Gupta — Accountant, Kiran Foreign Trade • B.Com Batch 2018–21',
    image: '/images/alumni/sakshi-gupta.jpeg?v=2'
  },
  {
    id: 'alumni-18',
    name: 'Shivani',
    designation: 'Accounts Assistant',
    company: 'Jet Facility Management',
    batch: 'B.Sc. Non-Medical (Batch 2020–24)',
    sector: 'Finance & Accounting',
    fullDescription: 'Shivani — Accounts Assistant, Jet Facility Management • B.Sc. Non-Medical Batch 2020–24',
    image: '/images/alumni/shivani.jpeg'
  },
  {
    id: 'alumni-19',
    name: 'Supinder Singh',
    designation: 'Constable',
    company: 'Punjab Police',
    batch: 'Batch 2022–25',
    sector: 'Police & Defence',
    fullDescription: 'Supinder Singh — Constable, Punjab Police • Batch 2022–25',
    image: '/images/alumni/supinder-singh.png'
  },
  {
    id: 'alumni-20',
    name: 'Tushar Singh',
    designation: 'Soldier',
    company: 'Indian Army, Ahmedabad, Gujarat',
    batch: 'B.A. (Batch 2020–23)',
    sector: 'Police & Defence',
    fullDescription: 'Tushar Singh — Soldier, Indian Army, Ahmedabad, Gujarat • B.A. Batch 2020–23',
    image: '/images/alumni/tushar-singh.jpeg'
  },
  {
    id: 'alumni-23',
    name: 'Vishal Saini',
    designation: 'AI Software Engineer',
    company: 'Teqdeft',
    batch: 'BCA (Batch 2019–22)',
    sector: 'Corporate, IT & Healthcare',
    fullDescription: 'Vishal Saini — AI Software Engineer, Teqdeft • BCA Batch 2019–22',
    image: '/images/alumni/vishal-saini.jpg'
  }
];

const sectors = [
  'All Alumni (23)',
  'Finance & Accounting',
  'Police & Defence',
  'Corporate, IT & Healthcare',
  'Arts, Education & Social'
];

const alumniCommittee = [
  'Dr. Prabhjot Kaur',
  'Shri Ravinder Singh',
  'Dr. Sumita Katoch',
  'Smt. Sushma',
  'Dr. Amanjeet',
  'Smt. Jaitika'
];

export default function AlumniPage() {
  const [selectedSector, setSelectedSector] = useState('All Alumni (23)');
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filteredAlumni = useMemo(() => {
    return alumniProfiles.filter((item) => {
      const matchesSector =
        selectedSector === 'All Alumni (23)' || item.sector === selectedSector;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchesSector;

      return (
        matchesSector &&
        (item.name.toLowerCase().includes(q) ||
          item.designation.toLowerCase().includes(q) ||
          item.company.toLowerCase().includes(q) ||
          item.batch.toLowerCase().includes(q))
      );
    });
  }, [selectedSector, searchQuery]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIdx === null) return;
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) => (prev > 0 ? prev - 1 : filteredAlumni.length - 1));
      }
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev < filteredAlumni.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIdx, filteredAlumni.length]);

  const activeAlumnus = lightboxIdx !== null ? filteredAlumni[lightboxIdx] : null;

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-800 font-sans selection:bg-[#CAD182]/30 selection:text-[#0C1D3F]">
      {/* 1. HERO BANNER (SINGLE-COLOR WHITE HEADING) */}
      <section className="relative bg-[#0C1D3F] text-white pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden border-b-4 border-[#CAD182]">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/gallery%20image/Alimni%20Meet%2012-03-2022.JPG"
            alt="Government College Dera Bassi Alumni Meet"
            className="w-full h-full object-cover object-center scale-105 filter brightness-35 contrast-125"
            onError={(e) => {
              e.target.src = '/images/slides/campus-main-buddha.jpg';
            }}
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
            <span className="text-slate-300">Students</span>
            <ChevronRight size={14} className="text-slate-400" />
            <span className="text-[#CAD182] font-semibold">Alumni</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                  <GraduationCap size={14} />
                  <span>Est. 1975 • Pride of GCDB</span>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md text-white px-3.5 py-1 rounded-full text-xs font-semibold border border-white/20">
                  <Sparkles size={13} className="text-[#CAD182]" />
                  <span>Lifelong Institutional Bond</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-display">
                Alumni Association
              </h1>

              <p className="text-slate-200 text-sm sm:text-base lg:text-[17px] leading-relaxed max-w-3xl">
                An Alumni Association serves as the vital bridge between an educational institution and its graduates, fostering lifelong relationships, mutual growth, and continuous engagement. Being a rural Government College, this college is serving the educational and social needs of this region, our Alumni Association aims to preserve the rich legacy of our institution, strengthen the bond between the college and its former students, and promote education, values, and community development with dignity, commitment, and grace.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#distinguished-alumni"
                  className="inline-flex items-center gap-2 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all"
                >
                  <Award size={16} />
                  <span>Meet Our Placed Alumni (23)</span>
                </a>
              </div>
            </div>

            {/* Right Stats Card */}
            <div className="lg:col-span-4">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 sm:p-7 space-y-5 shadow-2xl">
                <div className="flex items-center gap-3 border-b border-white/15 pb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#CAD182] text-[#0C1D3F] flex items-center justify-center shrink-0">
                    <Users size={22} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#CAD182]">
                      Alumni Footprint
                    </div>
                    <div className="text-base font-black text-white">
                      Serving Nation &amp; Industry
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 rounded-2xl p-3.5 border border-white/10 text-center">
                    <div className="text-2xl font-black text-[#CAD182]">23+</div>
                    <div className="text-[11px] text-slate-300 mt-0.5">Featured Profiles</div>
                  </div>
                  <div className="bg-white/5 rounded-2xl p-3.5 border border-white/10 text-center">
                    <div className="text-2xl font-black text-[#CAD182]">1975</div>
                    <div className="text-[11px] text-slate-300 mt-0.5">Legacy Since</div>
                  </div>
                  <div className="bg-white/5 rounded-2xl p-3.5 border border-white/10 text-center">
                    <div className="text-sm font-black text-white">Defence &amp; Police</div>
                    <div className="text-[11px] text-slate-300 mt-0.5">Army, Navy, CAPF, PP</div>
                  </div>
                  <div className="bg-white/5 rounded-2xl p-3.5 border border-white/10 text-center">
                    <div className="text-sm font-black text-white">Corporate &amp; IT</div>
                    <div className="text-[11px] text-slate-300 mt-0.5">Finance, AI, Pharma</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-14">
        {/* 2. VISION & PURPOSE OF ALUMNI ASSOCIATION */}
        <section className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F]">
                <Building2 size={14} />
                <span>About Our Alumni Network</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
                Preserving Legacy &amp; Strengthening Lifelong Bonds
              </h2>

              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                An Alumni Association serves as the vital bridge between an educational institution and its graduates, fostering lifelong relationships, mutual growth, and continuous engagement.
              </p>

              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Being a rural Government College, this college is serving the educational and social needs of this region, our Alumni Association aims to preserve the rich legacy of our institution, strengthen the bond between the college and its former students, and promote education, values, and community development with dignity, commitment, and grace.
              </p>
            </div>

            {/* Alumni Association Committee (Session 2026-27) */}
            <div className="lg:col-span-5">
              <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-slate-200/90 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#5C6225]">
                      Session 2026–27
                    </span>
                    <h3 className="text-base font-black text-[#0C1D3F]">
                      Alumni Association Committee
                    </h3>
                  </div>
                  <ShieldCheck size={20} className="text-[#5C6225]" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {alumniCommittee.map((member, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200/80 text-xs font-bold text-[#0C1D3F]"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#0C1D3F] text-[#CAD182] text-[10px] font-black flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <span>{member}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. DISTINGUISHED & PLACED ALUMNI SHOWCASE */}
        <section id="distinguished-alumni" className="space-y-8 scroll-mt-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
                <Award size={14} />
                <span>Our Graduates in Action</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
                Distinguished &amp; Placed Alumni Directory
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-1.5 max-w-2xl">
                Celebrating our graduates excelling across the Indian Armed Forces, Punjab Police, Corporate Finance, AI Software Engineering, Healthcare, Performing Arts, and Public Service.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80 shrink-0">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search alumni by name, role, company..."
                className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#0C1D3F] shadow-2xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Sector Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {sectors.map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => {
                  setSelectedSector(sec);
                  setLightboxIdx(null);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedSector === sec
                    ? 'bg-[#0C1D3F] text-[#CAD182] shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-[#0C1D3F]'
                }`}
              >
                {sec}
              </button>
            ))}
          </div>

          {/* Alumni Cards Grid */}
          {filteredAlumni.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center space-y-3">
              <GraduationCap size={40} className="text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-[#0C1D3F]">No Matching Alumni Found</h3>
              <p className="text-xs text-slate-500">
                Try clearing your search filter or selecting &ldquo;All Alumni (23)&rdquo;.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredAlumni.map((alum, idx) => (
                <div
                  key={alum.id}
                  onClick={() => setLightboxIdx(idx)}
                  className="bg-white rounded-2xl border border-slate-200/90 hover:border-[#b1ba61] overflow-hidden shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    {/* Portrait Image Container */}
                    <div className="aspect-[4/4.3] bg-slate-900 relative overflow-hidden">
                      <img
                        src={alum.image}
                        alt={alum.fullDescription}
                        loading="lazy"
                        className="w-full h-full object-cover object-[50%_20%] group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0C1D3F]/90 via-transparent to-transparent opacity-70" />

                      {/* Top Sector Badge */}
                      <div className="absolute top-3 left-3">
                        <span className="bg-[#0C1D3F]/85 backdrop-blur-xs text-[#CAD182] text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#CAD182]/40">
                          {alum.sector}
                        </span>
                      </div>

                      {/* Zoom Icon on Hover */}
                      <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#0C1D3F] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center shadow-md">
                        <Maximize2 size={14} />
                      </div>

                      {/* Name Overlay at Bottom of Photo */}
                      <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                        <h3 className="text-lg font-black leading-tight drop-shadow-xs">
                          {alum.name}
                        </h3>
                        <div className="text-xs font-bold text-[#CAD182] mt-0.5">
                          {alum.designation}
                        </div>
                      </div>
                    </div>

                    {/* Details Body */}
                    <div className="p-4 space-y-2.5">
                      <div className="flex items-start gap-2 text-xs text-slate-700">
                        <Briefcase size={14} className="text-[#5C6225] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                            Organization / Company
                          </span>
                          <span className="font-bold text-[#0C1D3F]">{alum.company}</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 text-xs text-slate-700">
                        <GraduationCap size={14} className="text-[#5C6225] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                            Course &amp; Batch
                          </span>
                          <span className="font-semibold text-slate-700">{alum.batch}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-4 py-2.5 bg-[#FAF9F5] border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-[#5C6225]">
                    <span>GCDB Alumni Pride</span>
                    <span className="group-hover:translate-x-0.5 transition-transform">View Profile →</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* LIGHTBOX MODAL */}
      {activeAlumnus && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 select-none"
        >
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20 text-white">
            <span className="text-xs sm:text-sm font-bold bg-white/15 px-3.5 py-1.5 rounded-full backdrop-blur-md">
              {lightboxIdx + 1} / {filteredAlumni.length} • {activeAlumnus.name}
            </span>
            <button
              onClick={() => setLightboxIdx(null)}
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center backdrop-blur-md cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((prev) => (prev > 0 ? prev - 1 : filteredAlumni.length - 1));
            }}
            className="absolute left-3 sm:left-6 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center backdrop-blur-md cursor-pointer"
          >
            <ChevronLeft size={24} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 grid grid-cols-1 sm:grid-cols-12"
          >
            <div className="sm:col-span-6 bg-slate-900 flex items-center justify-center max-h-[65vh]">
              <img
                src={activeAlumnus.image}
                alt={activeAlumnus.name}
                className="w-full h-full max-h-[65vh] object-cover"
              />
            </div>
            <div className="sm:col-span-6 p-6 sm:p-7 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="inline-block text-[10px] font-black uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] border border-[#D6DC9F] px-2.5 py-1 rounded-full">
                  {activeAlumnus.sector}
                </span>
                <h3 className="text-2xl font-black text-[#0C1D3F]">{activeAlumnus.name}</h3>
                <div className="text-sm font-bold text-[#5C6225]">{activeAlumnus.designation}</div>

                <div className="pt-3 border-t border-slate-100 space-y-2.5 text-xs text-slate-600">
                  <div>
                    <strong className="text-[#0C1D3F] block">Organization / Company:</strong>
                    {activeAlumnus.company}
                  </div>
                  <div>
                    <strong className="text-[#0C1D3F] block">Programme &amp; Batch:</strong>
                    {activeAlumnus.batch}
                  </div>
                  <div>
                    <strong className="text-[#0C1D3F] block">Institution:</strong>
                    Government College, Dera Bassi
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="w-full py-2.5 rounded-xl bg-[#0C1D3F] text-white text-xs font-bold cursor-pointer"
              >
                Close Profile
              </button>
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((prev) => (prev < filteredAlumni.length - 1 ? prev + 1 : 0));
            }}
            className="absolute right-3 sm:right-6 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center backdrop-blur-md cursor-pointer"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </div>
  );
}
