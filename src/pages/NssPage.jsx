import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Home, 
  Heart, 
  Sparkles, 
  Award, 
  Calendar, 
  CheckCircle2, 
  ArrowRight, 
  Users, 
  ShieldCheck, 
  Building2, 
  Phone, 
  Mail,
  Search,
  Filter,
  Newspaper,
  BookOpen,
  Compass,
  Flame,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  UserCheck
} from 'lucide-react';
import { nssVolunteersData } from '../data/nssVolunteers';

const nssTeamMembers = [
  {
    name: 'Shri Mohnish Arya',
    role: 'NSS Coordinator',
    department: 'Department of Higher Education',
    designation: 'Assistant Professor & Coordinator'
  },
  {
    name: 'Shri Ravinder Singh',
    role: 'Programme Officer (Unit I)',
    department: 'Department of Higher Education',
    designation: 'Assistant Professor & Programme Officer'
  },
  {
    name: 'Dr. Shakuntla',
    role: 'Programme Officer (Unit II)',
    department: 'Department of Higher Education',
    designation: 'Assistant Professor & Programme Officer'
  }
];

const nssPressActivities = [
  {
    id: 'activity-1',
    date: '02 August 2026',
    titleGurmukhi: 'ਨਸ਼ਾ ਮੁਕਤ ਯੁਵਾ ਵਿਕਸਿਤ ਭਾਰਤ ਮੁਹਿੰਮ ਤਹਿਤ ਆਨਲਾਈਨ ਸਹੁੰ ਚੁੱਕ ਸਮਾਗਮ',
    titleEnglish: 'Online Pledge Ceremony under "Nasha Mukt Yuva Viksit Bharat 2.0" Campaign',
    tag: 'National Youth Campaign',
    source: 'Dera Bassi Media Report',
    summary: 'Organized under the directives of the Ministry of Youth Affairs and Sports, Government of India. NSS Programme Officer Dr. Shakuntla administered the solemn anti-drug pledge to students. Principal Smt. Vinita Rao motivated youth to stay strictly away from intoxicants and actively spread awareness in society. The stage proceedings were conducted by Shri Ravinder Singh, with key contributions from Vice Principal Rajbeer Kaur, Registrar Savita Gupta, and NSS Coordinator Shri Mohnish Arya.'
  },
  {
    id: 'activity-2',
    date: 'August 2026',
    titleGurmukhi: 'ਸੱਤ ਰੋਜ਼ਾ ਯੁਵਾ ਆਪਦਾ ਮਿੱਤਰ ਸਿਖਲਾਈ ਕੈਂਪ ਸਫਲਤਾਪੂਰਵਕ ਸੰਪੰਨ',
    titleEnglish: '7-Day Youth Aapda Mitra Disaster Management Training Camp',
    tag: 'Disaster Relief Training',
    source: 'Joint Initiative with Punjab State Disaster Management Authority (PSDMA)',
    summary: 'Jointly conducted by Punjab Government, Punjab State Disaster Management Authority (PSDMA), Mahatma Gandhi State Institute of Public Administration (MGSIPA), and SAS Nagar District Administration at Sri Sukhmani College Dera Bassi with NSS volunteers of Government College Dera Bassi. Volunteers underwent intensive practical training in fire-fighting, flood and monsoon emergency rescue, snakebite first aid, emergency medical triage, and Chemical, Biological, Radiological, and Nuclear (CBRN) hazards. ID cards and completion certificates were awarded.'
  },
  {
    id: 'activity-3',
    date: '18 August 2026',
    titleGurmukhi: 'ਸਰਕਾਰੀ ਕਾਲਜ ਡੇਰਾਬੱਸੀ ਵਿਖੇ ਨਸ਼ਾ ਵਿਰੋਧੀ ਰਾਸ਼ਟਰੀ ਸਹੁੰ ਚੁੱਕ ਸਮਾਗਮ',
    titleEnglish: 'Anti-Drug National Pledge Ceremony at Government College Dera Bassi',
    tag: 'Yuddh Nashon Ke Viruddh',
    source: 'Punjab State Anti-Drug Mission',
    summary: 'Organized under the patronage of Principal Smt. Vinita Rao in collaboration with Punjab Government’s "Yuddh Nashon Ke Viruddh" (War Against Drugs) mission. College students, faculty members, and staff assembled with high fervor and pledged never to consume intoxicating substances and contribute toward building a drug-free India. Vice Principal Rajbeer Kaur urged the youth to focus diligently on academics, sports, and healthy living.'
  }
];

const NssPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStream, setSelectedStream] = useState('ALL');
  const [selectedGender, setSelectedGender] = useState('ALL');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 15;

  // Filtered Volunteers List
  const filteredVolunteers = useMemo(() => {
    return nssVolunteersData.filter((item) => {
      const matchSearch = 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.fatherName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.rollNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.stream.toLowerCase().includes(searchTerm.toLowerCase());

      const matchStream = selectedStream === 'ALL' || item.stream === selectedStream;
      const matchGender = selectedGender === 'ALL' || item.gender.toLowerCase() === selectedGender.toLowerCase();
      const matchCategory = selectedCategory === 'ALL' || item.category === selectedCategory;

      return matchSearch && matchStream && matchGender && matchCategory;
    });
  }, [searchTerm, selectedStream, selectedGender, selectedCategory]);

  // Reset pagination on filter change
  const totalPages = Math.ceil(filteredVolunteers.length / pageSize) || 1;
  const paginatedVolunteers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredVolunteers.slice(start, start + pageSize);
  }, [filteredVolunteers, currentPage]);

  const handleFilterChange = (setter, val) => {
    setter(val);
    setCurrentPage(1);
  };

  // Metrics
  const totalEnrolled = nssVolunteersData.length;
  const femaleCount = nssVolunteersData.filter(v => v.gender.toLowerCase() === 'female').length;
  const maleCount = nssVolunteersData.filter(v => v.gender.toLowerCase() === 'male').length;

  return (
    <div className="min-h-screen bg-slate-50 pt-8 sm:pt-12 pb-24 font-sans text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* BREADCRUMB */}
        <div className="flex items-center space-x-2 text-xs text-slate-500 -mb-6">
          <Link to="/" className="hover:text-[#b1ba61] flex items-center gap-1 font-medium">
            <Home size={13} />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="text-slate-600 font-medium">Extra Curricular</span>
          <span>/</span>
          <span className="text-[#b1ba61] font-bold">NSS — National Service Scheme</span>
        </div>

        {/* HERO BANNER */}
        <section className="bg-gradient-to-br from-[#0C1D3F] via-[#152E55] to-[#3D4117] text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden border border-slate-700/40">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#b1ba61]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#CAD182]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="inline-flex items-center gap-2 bg-[#F7F8F0] text-[#5C6225] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider shadow-sm border border-[#D6DC9F]">
                  <Sparkles size={14} className="text-[#b1ba61]" />
                  <span>Ministry of Youth Affairs & Sports · Govt. of India</span>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur text-white px-3.5 py-1.5 rounded-full text-xs font-semibold border border-white/20">
                  <Heart size={13} className="text-rose-400" />
                  <span>Motto: "NOT ME, BUT YOU"</span>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-200 px-3.5 py-1.5 rounded-full text-xs font-bold border border-emerald-400/30">
                  <Award size={13} className="text-emerald-300" />
                  <span>Punjabi University, Patiala</span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                National Service Scheme (NSS)
              </h1>
              <p className="font-gurmukhi text-lg sm:text-2xl text-amber-200/90 font-medium mt-2">
                ਰਾਸ਼ਟਰੀ ਸੇਵਾ ਯੋਜਨਾ · "ਨਾ ਮੈਂ, ਪਰ ਤੂੰ"
              </p>

              <p className="text-slate-200 text-sm sm:text-base max-w-3xl mt-4 leading-relaxed font-light">
                Education Through Service — Developing the personality, moral character, and community spirit of student youth through voluntary civic engagement, disaster relief readiness, and rural upliftment.
              </p>

              {/* Quick Metrics */}
              <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-[#CAD182]">{totalEnrolled}</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">Enrolled Volunteers</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-white">{femaleCount} Female / {maleCount} Male</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">Gender Diversity</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-emerald-300">2 Units</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">Unit I & Unit II</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-amber-300">Est. 1969</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">Gandhi Centenary</span>
                </div>
              </div>
            </div>

            {/* Right Side Card */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20 group w-full max-w-sm aspect-[4/3] bg-slate-800">
                <img 
                  src="/images/campus_moments/rally (1).jfif" 
                  alt="NSS Community Rally and Volunteer Drive" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C1D3F]/85 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-left bg-black/40 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-white/15">
                  <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <Heart size={12} />
                    <span>NSS Unit · Government College Dera Bassi</span>
                  </div>
                  <div className="text-[11px] text-slate-200 mt-0.5">Community Action & Disaster Preparedness</div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* INTRODUCTION, VISION & MISSION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Introduction (7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-sm space-y-4">
            <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#5C6225]/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <BookOpen size={14} />
              <span>Introduction</span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
              Education Through Service
            </h2>

            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              National Service Scheme (NSS) was introduced in <strong>1969</strong> with the primary objective of developing the personality and character of the student youth through voluntary community service. <em>‘Education through Service’</em> is the purpose of the NSS.
            </p>

            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              The ideological orientation of the NSS is inspired by the ideals of Mahatma Gandhi. Very appropriately, the motto of NSS is <strong>“NOT ME, BUT YOU”</strong>. An NSS volunteer places the <strong>‘community’</strong> before <strong>‘self’</strong>.
            </p>

            <div className="p-4 rounded-2xl bg-[#F7F8F0] border border-[#D6DC9F] flex items-center gap-3 mt-4">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#D6DC9F] text-[#5C6225] flex items-center justify-center shrink-0">
                <Heart size={20} />
              </div>
              <p className="text-xs text-slate-700 leading-snug">
                <strong>Core Creed:</strong> Instilling empathy, national integration, and a dedicated culture of social responsibility across urban and rural Punjab.
              </p>
            </div>
          </div>

          {/* Vision & Mission Cards (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Vision */}
            <div className="bg-gradient-to-br from-[#0C1D3F] to-[#152E55] text-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-700">
              <div className="inline-flex items-center gap-2 text-[#CAD182] bg-white/10 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                <Compass size={13} />
                <span>Our Vision</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Social Uplift as a Movement</h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-light">
                "The vision of the National Service Scheme (NSS) is to build youth with the mind and spirit to serve society and work for the social uplift of downtrodden masses as a movement."
              </p>
            </div>

            {/* Mission */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
              <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#5C6225]/10 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                <Award size={13} />
                <span>Our Mission</span>
              </div>
              <h3 className="text-xl font-bold text-[#0C1D3F] mb-2">Character & Voluntary Service</h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                "The mission of the National Service Scheme (NSS) is to develop the personality and character of student youth through voluntary community service under the motto <strong>'NOT ME, BUT YOU'</strong>."
              </p>
            </div>

          </div>

        </section>

        {/* NSS LEADERSHIP & FACULTY TEAM */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-sm space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#5C6225]/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
              <Users size={14} />
              <span>NSS Faculty Leadership</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
              Team Members
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Guiding student volunteers under the institutional patronage of Principal Smt. Vinita Rao:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {nssTeamMembers.map((member, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#b1ba61] hover:shadow-xs transition-all flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#0C1D3F] text-[#CAD182] flex items-center justify-center font-bold mb-4">
                    <UserCheck size={24} />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#b1ba61] bg-white px-2.5 py-0.5 rounded border border-slate-200 inline-block mb-2">
                    {member.role}
                  </span>
                  <h3 className="text-lg font-black text-slate-900">{member.name}</h3>
                  <p className="text-xs text-slate-600 mt-1">{member.designation}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200/80 text-[11px] text-slate-500 font-medium">
                  Government College, Dera Bassi
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PRESS COVERAGE & RECENT ACTIVITIES */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#5C6225]/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                <Newspaper size={14} />
                <span>Press & Media Reports</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
                Documented Activities & Press Coverage
              </h2>
              <p className="text-slate-600 text-sm mt-1">
                Official newspaper clippings and reports covering our volunteer initiatives:
              </p>
            </div>
            <span className="text-xs font-bold text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-200 self-start sm:self-auto">
              3 Documented Dispatches
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {nssPressActivities.map((act) => (
              <div key={act.id} className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#0C1D3F] bg-[#CAD182] px-2.5 py-0.5 rounded-full">
                      {act.tag}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      {act.date}
                    </span>
                  </div>

                  <h3 className="font-gurmukhi text-base sm:text-lg font-bold text-[#0C1D3F] leading-snug">
                    {act.titleGurmukhi}
                  </h3>

                  <h4 className="text-xs font-bold text-slate-700 leading-snug">
                    {act.titleEnglish}
                  </h4>

                  <p className="text-xs text-slate-600 leading-relaxed pt-1">
                    {act.summary}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                  <span>{act.source}</span>
                  <CheckCircle2 size={13} className="text-[#b1ba61]" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 200 NSS ENROLLED VOLUNTEERS DIRECTORY (Interactive Table) */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#b1ba61] mb-1">
                <Users size={14} />
                <span>Official Enrollment Register</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
                NSS Volunteer Directory (200 Volunteers)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Official enrollment register of student volunteers, Government College Dera Bassi (SAS Nagar):
              </p>
            </div>

            {/* Quick summary counters */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="px-3 py-1.5 rounded-xl bg-[#0C1D3F] text-[#CAD182]">
                Total: {filteredVolunteers.length} / 200
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-pink-50 text-pink-700 border border-pink-200">
                Female: {femaleCount}
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 border border-blue-200">
                Male: {maleCount}
              </span>
            </div>
          </div>

          {/* SEARCH & FILTERS BAR */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
            
            {/* Search */}
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search Volunteer, Father or Roll No..."
                className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#b1ba61] focus:ring-1 focus:ring-[#b1ba61]"
              />
            </div>

            {/* Stream Filter */}
            <div>
              <select
                value={selectedStream}
                onChange={(e) => handleFilterChange(setSelectedStream, e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#b1ba61]"
              >
                <option value="ALL">All Streams (B.A., B.Com, BCA...)</option>
                <option value="B.A.">B.A.</option>
                <option value="B.Com">B.Com</option>
                <option value="B.Com (Hons)">B.Com (Hons)</option>
                <option value="BCA">BCA</option>
                <option value="BBA">BBA</option>
                <option value="B.Sc">B.Sc</option>
                <option value="M.Com">M.Com</option>
              </select>
            </div>

            {/* Gender Filter */}
            <div>
              <select
                value={selectedGender}
                onChange={(e) => handleFilterChange(setSelectedGender, e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#b1ba61]"
              >
                <option value="ALL">All Genders</option>
                <option value="Female">Female Volunteers</option>
                <option value="Male">Male Volunteers</option>
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => handleFilterChange(setSelectedCategory, e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#b1ba61]"
              >
                <option value="ALL">All Categories</option>
                <option value="General">General</option>
                <option value="SC">SC</option>
                <option value="BC">BC</option>
                <option value="OBC">OBC</option>
              </select>
            </div>

          </div>

          {/* TABLE */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-2xs">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#0C1D3F] text-white uppercase text-[11px] tracking-wider font-bold">
                  <th className="py-3 px-3 w-12 text-center">S.No</th>
                  <th className="py-3 px-3">Volunteer Name</th>
                  <th className="py-3 px-3">Father's Name</th>
                  <th className="py-3 px-2 text-center">Gender</th>
                  <th className="py-3 px-3">Stream / Class</th>
                  <th className="py-3 px-2 text-center">Roll No</th>
                  <th className="py-3 px-2 text-center">Category</th>
                  <th className="py-3 px-3">Contact</th>
                  <th className="py-3 px-2 text-center">Aadhar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {paginatedVolunteers.length > 0 ? (
                  paginatedVolunteers.map((vol) => (
                    <tr key={vol.sNo} className="hover:bg-slate-50 transition-colors">
                      <td className="py-2.5 px-3 text-center font-bold text-slate-500">
                        {vol.sNo}
                      </td>
                      <td className="py-2.5 px-3 font-bold text-slate-900">
                        {vol.name}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600">
                        {vol.fatherName || '-'}
                      </td>
                      <td className="py-2.5 px-2 text-center">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          vol.gender.toLowerCase() === 'female' 
                            ? 'bg-pink-50 text-pink-700 border border-pink-200' 
                            : 'bg-blue-50 text-blue-700 border border-blue-200'
                        }`}>
                          {vol.gender}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-slate-700">
                        <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-[11px]">
                          {vol.stream} ({vol.classYear})
                        </span>
                      </td>
                      <td className="py-2.5 px-2 text-center font-mono text-slate-600 text-[11px]">
                        {vol.rollNo}
                      </td>
                      <td className="py-2.5 px-2 text-center">
                        <span className="px-2 py-0.5 rounded bg-slate-50 border border-slate-200 text-[10px] font-bold text-slate-700">
                          {vol.category}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-[11px] text-slate-500">
                        {vol.phone ? (
                          <div className="font-mono text-slate-700">{vol.phone}</div>
                        ) : null}
                        {vol.email ? (
                          <div className="text-[10px] text-slate-400 truncate max-w-[140px]">{vol.email}</div>
                        ) : null}
                      </td>
                      <td className="py-2.5 px-2 text-center font-mono text-[10px] text-slate-400">
                        {vol.aadhar}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={9} className="py-8 text-center text-slate-400">
                      No volunteers match the current search or filter criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION CONTROLS */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <span className="text-xs text-slate-500">
              Showing page <strong>{currentPage}</strong> of <strong>{totalPages}</strong> ({filteredVolunteers.length} total matching records)
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 flex items-center gap-1"
              >
                <ChevronLeft size={14} />
                <span>Prev</span>
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                  let pNum = i + 1;
                  if (totalPages > 7 && currentPage > 4) {
                    pNum = currentPage - 3 + i;
                    if (pNum > totalPages) pNum = totalPages - (6 - i);
                  }
                  return (
                    <button
                      key={pNum}
                      onClick={() => setCurrentPage(pNum)}
                      className={`w-7 h-7 rounded-lg text-xs font-bold transition-colors ${
                        currentPage === pNum
                          ? 'bg-[#0C1D3F] text-[#CAD182]'
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {pNum}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 flex items-center gap-1"
              >
                <span>Next</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </section>

        {/* ENROLLMENT & CONTACT DESK */}
        <section className="bg-[#FAF9F5] rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5C6225] bg-[#5C6225]/10 px-3 py-1 rounded-full mb-3">
                <Building2 size={13} />
                <span>NSS Department</span>
              </div>
              <h3 className="text-xl font-black text-[#0C1D3F]">Join NSS Units Today</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                NSS is open to all enrolled students of Government College, Dera Bassi. Receive official NSS Merit certificates, gain university credit benefits, and make a meaningful difference.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                <Users size={16} className="text-[#5C6225] shrink-0" />
                <span><strong>NSS Coordinator:</strong> Shri Mohnish Arya</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                <Users size={16} className="text-[#5C6225] shrink-0" />
                <span><strong>Programme Officers:</strong> Shri Ravinder Singh & Dr. Shakuntla</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                <Mail size={16} className="text-[#5C6225] shrink-0" />
                <span><strong>Email:</strong> gcderabassi@gmail.com</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-3 justify-center">
              <Link 
                to="/extra-curricular/sveep" 
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-[#0C1D3F] hover:bg-[#152E55] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>Next: 02. SVEEP Wing</span>
                <ArrowRight size={14} />
              </Link>
              <Link 
                to="/extra-curricular/youth-club#youth-festival" 
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b1ba61] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>Youth Club &amp; Youth Festival</span>
                <ArrowRight size={14} />
              </Link>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
};

export default NssPage;
