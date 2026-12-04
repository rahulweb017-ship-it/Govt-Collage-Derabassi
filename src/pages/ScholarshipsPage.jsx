import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Home, 
  GraduationCap, 
  Sparkles, 
  Award, 
  CheckCircle2, 
  ExternalLink, 
  IndianRupee, 
  Building2, 
  FileCheck, 
  Calendar, 
  Info, 
  Search, 
  Filter, 
  Users, 
  ShieldCheck, 
  Accessibility, 
  Clock, 
  ChevronRight,
  BookOpen,
  ArrowRight,
  HelpCircle,
  FileText,
  AlertCircle
} from 'lucide-react';

const ScholarshipsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const scholarshipData = [
    // TOP FEATURED: POST-MATRIC SC SCHOLARSHIP
    {
      id: 'sc-post-matric',
      category: 'centre-state',
      categoryLabel: 'Centre / State Scheme',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      title: 'Post-Matric Scholarship for Scheduled Caste (SC) Students',
      authority: 'Ministry of Social Justice & Empowerment & Department of Social Justice, Punjab',
      incomeLimit: '≤ ₹2,50,000 per annum',
      eligibility: [
        'Students belonging to the Scheduled Caste (SC) category with valid Punjab Domicile/Caste Certificate.',
        'Annual family income from all sources must not exceed ₹2,50,000.',
        'Must be enrolled in an approved undergraduate or postgraduate course at Government College Dera Bassi.'
      ],
      benefits: 'Reimbursement of tuition fees and other approved non-refundable institutional expenses, as per government norms.',
      conditions: [
        'The student must take admission by paying the prescribed non-refundable fee.',
        'After receipt of the scholarship amount via DBT, the eligible fee component must be deposited with the college accounts wing.'
      ],
      procedure: 'Mandatory online application on the designated state / NSP portal within the prescribed time window. College document verification → Government approval → DBT disbursement directly to Aadhaar-seeded bank account.',
      applyUrl: 'https://scholarships.punjab.gov.in/',
      isExternal: true
    },

    // CENTRAL SCHEMES (NSP)
    {
      id: 'minority-nsp',
      category: 'central',
      categoryLabel: 'Central Scheme (NSP)',
      badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
      title: 'Minority Category Scholarship',
      authority: 'Ministry of Minority Affairs, Govt. of India (via National Scholarship Portal - NSP)',
      incomeLimit: '≤ ₹2,00,000 per annum',
      eligibility: [
        'Belonging to notified minority communities: Sikh, Christian, Buddhist, Muslim, Parsi, or Jain.',
        'Minimum 50% marks in the previous qualifying examination.',
        'Mandatory minimum 75% class attendance throughout the semester/year.',
        'Total annual family income must not exceed ₹2,00,000 from all sources.'
      ],
      benefits: 'Maintenance allowance and course fee reimbursement directly disbursed via Direct Benefit Transfer (DBT).',
      procedure: 'Apply online on National Scholarship Portal (NSP). Online verification by College Nodal Officer followed by Ministry approval.',
      applyUrl: 'https://scholarships.gov.in/',
      isExternal: true
    },
    {
      id: 'central-sector-merit',
      category: 'central',
      categoryLabel: 'Central Scheme (NSP)',
      badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
      title: 'Central Sector Merit Scholarship for College & University Students',
      authority: 'Department of Higher Education, Ministry of Education, Govt. of India',
      incomeLimit: '≤ ₹8,00,000 per annum',
      eligibility: [
        'Scored ≥ 78% marks in Class 10+2 (Senior Secondary Examination).',
        'Students must be in the top 20th percentile of successful candidates in their relevant stream.',
        'Mandatory minimum 75% regular attendance in all academic courses.',
        'Gross annual family income must not exceed ₹8,00,000.'
      ],
      benefits: '₹12,000 per annum at graduation level for the first three years of college education.',
      procedure: 'Online registration on NSP within the designated application cycle. Subject to state quota and merit rankings.',
      applyUrl: 'https://scholarships.gov.in/',
      isExternal: true
    },

    // CENTRE / STATE SCHEMES
    {
      id: 'obc-scholarship',
      category: 'centre-state',
      categoryLabel: 'Centre / State Scheme',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      title: 'OBC / Other Backward Classes Scholarship Scheme',
      authority: 'Department of Social Justice and Empowerment',
      incomeLimit: '≤ ₹1,00,000 per annum',
      eligibility: [
        'Must belong to the officially recognized Other Backward Classes (OBC) category.',
        'Annual family income must not exceed ₹1,00,000 from all sources.',
        'Satisfactory academic progress and adherence to institutional attendance norms.'
      ],
      benefits: 'Stipend and fee concessions as sanctioned under the state OBC welfare guidelines.',
      conditions: [
        'It is mandatory to apply on the designated online scholarship portal within the prescribed deadline.',
        'Strict compliance with government guidelines and valid digital caste certification is mandatory.'
      ],
      procedure: 'Online portal registration with digital income and OBC certificates, followed by college physical verification.',
      applyUrl: 'https://scholarships.gov.in/',
      isExternal: true
    },
    {
      id: 'ews-scholarship',
      category: 'centre-state',
      categoryLabel: 'Centre / State Scheme',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      title: 'Economically Weaker Section (EWS) Scholarship',
      authority: 'Government of Punjab / National Scholarship Portal',
      incomeLimit: '≤ ₹1,00,000 per annum',
      eligibility: [
        'General Category students belonging to Economically Weaker Sections (EWS).',
        'Annual family income from all sources must not exceed ₹1,00,000.',
        'Enrolled as a full-time regular student at Government College Dera Bassi.'
      ],
      benefits: 'Financial assistance and educational subsidies to ease tuition and academic costs.',
      conditions: [
        'Mandatory submission of competent authority Income Certificate and valid EWS Certificate.'
      ],
      procedure: 'Online portal submission with requisite financial and academic proofs before the portal closing date.',
      applyUrl: 'https://scholarships.gov.in/',
      isExternal: true
    },
    {
      id: 'pwd-scholarship',
      category: 'centre-state',
      categoryLabel: 'Centre / State Scheme',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      title: 'Scholarship for Students with Disabilities (Divyangjan)',
      authority: 'Department of Empowerment of Persons with Disabilities, Govt. of India',
      incomeLimit: '≤ ₹8,00,000 per annum',
      eligibility: [
        'Students having 40% or more certified disability (PwD Certificate from authorized medical board / UDID card).',
        'Total annual family income must not exceed ₹8,00,000.',
        'Enrolled in regular undergraduate or postgraduate degree courses.'
      ],
      benefits: 'Maintenance allowance, book grant, and disability aids/reader allowances as per central guidelines.',
      procedure: 'Apply via National Scholarship Portal under Persons with Disabilities scheme.',
      applyUrl: 'https://scholarships.gov.in/',
      isExternal: true
    },

    // STATE SCHEMES
    {
      id: 'cm-scholarship',
      category: 'state',
      categoryLabel: 'Punjab State Govt Scheme',
      badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
      title: 'Chief Minister Scholarship Scheme (Punjab)',
      authority: 'Department of Higher Education, Government of Punjab',
      incomeLimit: 'Open to All Eligible Regular College Students in Punjab',
      eligibility: [
        'Meritorious students studying in Government Colleges across Punjab.',
        'Based on percentage achieved in the qualifying / annual university examinations.'
      ],
      benefits: 'Graduated Exemption from Examination Fees as per academic score:',
      specialFeature: 'tiered-exemption',
      examFeeSlabs: [
        { score: '60% – 70% Marks', exemption: '70% Exemption from Examination Fees' },
        { score: '70% – 80% Marks', exemption: '80% Exemption from Examination Fees' },
        { score: '80% – 90% Marks', exemption: '90% Exemption from Examination Fees' },
        { score: '90% or above', exemption: '100% Full Exemption from Examination Fees' }
      ],
      objective: 'To recognize, encourage, and provide substantial financial relief to hardworking, meritorious students pursuing higher education in government institutions.',
      procedure: 'Automatic processing via college examination branch upon submission and verification of qualifying marksheets.',
      applyUrl: '#exam-fee-slabs',
      isExternal: false
    },

    // NON-GOVERNMENT / CORPORATE / NGO SCHEMES
    {
      id: 'pernod-ricard',
      category: 'non-govt',
      categoryLabel: 'Non-Government / CSR Scheme',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
      title: 'Pernod Ricard India Foundation Scholarship (NGO)',
      authority: 'Pernod Ricard India Foundation CSR Initiative',
      incomeLimit: '≤ ₹2,50,000 per annum',
      eligibility: [
        'Bona fide permanent resident of Dera Bassi subdivision.',
        'Minimum ≥ 65% aggregate marks in the qualifying board / university exams.',
        'Total annual family income must be ≤ ₹2,50,000.'
      ],
      selection: 'Two-tier verification: Comprehensive document scrutiny followed by physical Home Verification by Foundation representatives.',
      benefits: 'Educational financial grant covering college fees and learning resources for selected local candidates.',
      procedure: 'College notification issued at the start of the semester; applications invited through the Student Welfare Office.'
    },
    {
      id: 'retired-teachers',
      category: 'non-govt',
      categoryLabel: 'Philanthropic Alumni Aid',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
      title: 'Retired Teachers Welfare Association Scholarship',
      authority: 'Retired Teachers Welfare Association, Government College Dera Bassi',
      incomeLimit: 'Need-based (Evaluated by Committee)',
      eligibility: [
        'Deserving and financially challenged regular students of Government College Dera Bassi.',
        'The candidate must maintain good moral character, regular attendance, and passing grades.'
      ],
      benefits: '₹2,500 per year direct financial stipend.',
      conditions: [
        'Strict Condition: The student must NOT be receiving any other government or private scholarship simultaneously.'
      ],
      procedure: 'Offline application form available with the college scholarship branch; interview and selection by the Welfare Committee.'
    },
    {
      id: 'reliance-foundation',
      category: 'non-govt',
      categoryLabel: 'Corporate Foundation Scheme',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
      title: 'Reliance Foundation Undergraduate Scholarship',
      authority: 'Reliance Foundation (Nationwide Merit-cum-Means Grant)',
      incomeLimit: '< ₹15,00,000 per annum',
      eligibility: [
        '1st Year student of ANY stream (B.A., B.Com, B.Sc., BCA) enrolled in a regular, full-time undergraduate programme at GCDB.',
        'Secured minimum 60% aggregate marks in Class 10+2.',
        'Annual household income less than ₹15 Lakhs (preference given to income < ₹2.5 Lakhs).'
      ],
      benefits: 'Substantial grant up to ₹2,00,000 over the duration of the degree programme, along with leadership webinars and alumni networking.',
      deadline: 'October 05, 2026',
      applyUrl: 'https://www.scholarlify.com/e/RLFUG26',
      isExternal: true,
      procedure: 'Direct online application through the official portal. Includes basic aptitude assessment and document upload.'
    },

    // INSTITUTIONAL SCHOLARSHIPS
    {
      id: 'institutional-aid',
      category: 'institutional',
      categoryLabel: 'Institutional Financial Aid',
      badgeColor: 'bg-[#CAD182]/40 text-[#5C6225] border-[#D6DC9F]',
      title: 'Government College Dera Bassi Need-Based Institutional Aid',
      authority: 'College Student Aid Fund & Executive Council',
      incomeLimit: 'Economically Needy Students (Session 2026–27)',
      eligibility: [
        'Enrolled regular students facing unforeseen financial distress.',
        'Shortlisting parameters: Academic merit, regular classroom attendance, and performance in Mid-Semester Tests (MSTs).'
      ],
      benefits: 'Tuition support, book grants, and examination assistance from the college student aid corpus.',
      procedure: 'Announced starting Session 2026–27 through the College Student Welfare and Scholarship Committee.',
      isSession2026: true
    }
  ];

  const categories = [
    { id: 'all', label: 'All Scholarships', count: scholarshipData.length },
    { id: 'central', label: 'Central Schemes (NSP)', count: scholarshipData.filter(s => s.category === 'central').length },
    { id: 'centre-state', label: 'Centre / State Schemes', count: scholarshipData.filter(s => s.category === 'centre-state').length },
    { id: 'state', label: 'Punjab State Schemes', count: scholarshipData.filter(s => s.category === 'state').length },
    { id: 'non-govt', label: 'Non-Govt / CSR / Foundation', count: scholarshipData.filter(s => s.category === 'non-govt').length },
    { id: 'institutional', label: 'Institutional Aid 2026-27', count: scholarshipData.filter(s => s.category === 'institutional').length }
  ];

  const filteredScholarships = scholarshipData.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.authority.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.eligibility.some(e => e.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 pt-8 sm:pt-12 pb-24 font-sans text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* BREADCRUMB */}
        <div className="flex items-center space-x-2 text-xs text-slate-500 -mb-6">
          <Link to="/" className="hover:text-[#b1ba61] flex items-center gap-1 font-medium transition-colors">
            <Home size={13} />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="text-slate-600 font-medium">Students</span>
          <span>/</span>
          <span className="text-[#b1ba61] font-bold">Scholarships & Financial Aid</span>
        </div>

        {/* HERO BANNER */}
        <section className="bg-gradient-to-br from-[#0C1D3F] via-[#152E55] to-[#2E3614] text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden border border-slate-700/40">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#b1ba61]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#CAD182]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="inline-flex items-center gap-2 bg-[#F7F8F0] text-[#5C6225] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider shadow-sm border border-[#D6DC9F]">
                  <Sparkles size={14} className="text-[#b1ba61]" />
                  <span>Student Financial Assistance</span>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur text-white px-3.5 py-1.5 rounded-full text-xs font-semibold border border-white/20">
                  <Award size={13} className="text-[#CAD182]" />
                  <span>Session 2026–27 & Ongoing</span>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-200 px-3.5 py-1.5 rounded-full text-xs font-bold border border-emerald-400/30">
                  <IndianRupee size={13} className="text-emerald-300" />
                  <span>Direct Benefit Transfer (DBT)</span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                Government & Non-Government Scholarships
              </h1>
              <p className="font-gurmukhi text-lg sm:text-2xl text-amber-200/95 font-medium mt-2">
                ਸਰਕਾਰੀ ਅਤੇ ਗੈਰ-ਸਰਕਾਰੀ ਵਜ਼ੀਫ਼ੇ · ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਵਿੱਤੀ ਸਹਾਇਤਾ
              </p>

              <p className="text-slate-200 text-sm sm:text-base max-w-3xl mt-4 leading-relaxed font-light">
                Government College Dera Bassi ensures that no deserving or economically vulnerable student is deprived of higher education. We facilitate access to Central (NSP), Punjab State, Non-Government CSR, Philanthropic, and College Institutional Financial Aid.
              </p>

              {/* Quick Metrics */}
              <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-[#CAD182]">100%</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">SC Post-Matric Cover</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-white">NSP & State</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">Digital Portals</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-emerald-300">Up to 100%</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">CM Exam Fee Relief</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-amber-300">2026–27</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">College Aid Fund</span>
                </div>
              </div>
            </div>

            {/* Right Card: Quick Action Box */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-white w-full max-w-sm space-y-4 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#CAD182] text-[#0C1D3F] flex items-center justify-center font-black">
                    <FileCheck size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white">National Scholarship Portal</h3>
                    <p className="text-[11px] text-slate-300">Govt. of India (NSP)</p>
                  </div>
                </div>

                <p className="text-xs text-slate-200 leading-relaxed">
                  Central schemes and post-matric applications are submitted through the NSP or state portal with college verification.
                </p>

                <div className="space-y-2 pt-2">
                  <a 
                    href="https://scholarships.gov.in/" 
                    target="_blank" 
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b1ba61] px-4 py-3 rounded-xl transition-colors shadow-sm"
                  >
                    <span>Visit NSP Portal (scholarships.gov.in)</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* SEARCH & CATEGORY FILTER TABS */}
        <section className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search scholarships, eligibility..."
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#b1ba61] focus:ring-2 focus:ring-[#b1ba61]/20 transition-all shadow-2xs"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Active count notice */}
            <div className="text-xs text-slate-500 font-medium">
              Showing <strong>{filteredScholarships.length}</strong> scholarship opportunities
            </div>
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border ${
                  selectedCategory === cat.id
                    ? 'bg-[#0C1D3F] text-white border-[#0C1D3F] shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  selectedCategory === cat.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* SCHOLARSHIPS CARDS GRID */}
        <section className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredScholarships.map((sch) => (
              <div 
                key={sch.id}
                id={sch.id}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-5">
                  {/* Category Pill & Income Ceiling */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full border ${sch.badgeColor}`}>
                      <Award size={12} />
                      <span>{sch.categoryLabel}</span>
                    </span>

                    {sch.incomeLimit && (
                      <span className="text-[11px] font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                        Income: {sch.incomeLimit}
                      </span>
                    )}
                  </div>

                  {/* Title & Authority */}
                  <div>
                    <h2 className="text-xl font-black text-[#0C1D3F] tracking-tight">
                      {sch.title}
                    </h2>
                    <p className="text-xs text-slate-500 font-medium mt-1">
                      {sch.authority}
                    </p>
                  </div>

                  {/* Eligibility Criteria */}
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-150 space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                      <CheckCircle2 size={13} className="text-[#5C6225]" />
                      <span>Eligibility Criteria</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {sch.eligibility.map((crit, cIdx) => (
                        <li key={cIdx} className="flex items-start gap-2 leading-relaxed">
                          <span className="text-[#b1ba61] font-bold">•</span>
                          <span>{crit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Benefits */}
                  {sch.benefits && (
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                        <IndianRupee size={13} className="text-[#5C6225]" />
                        <span>Key Benefits & Concessions</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                        {sch.benefits}
                      </p>
                    </div>
                  )}

                  {/* Special Chief Minister Tiered Exemption */}
                  {sch.specialFeature === 'tiered-exemption' && (
                    <div id="exam-fee-slabs" className="overflow-hidden rounded-2xl border border-purple-200">
                      <table className="min-w-full text-xs text-left">
                        <thead className="bg-purple-50 text-purple-900 font-bold border-b border-purple-200">
                          <tr>
                            <th className="px-4 py-2.5">Marks Obtained</th>
                            <th className="px-4 py-2.5 text-right">Fee Exemption</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-purple-100 bg-white">
                          {sch.examFeeSlabs.map((slab, sIdx) => (
                            <tr key={sIdx} className="hover:bg-purple-50/50">
                              <td className="px-4 py-2 font-semibold text-slate-800">{slab.score}</td>
                              <td className="px-4 py-2 text-right font-bold text-purple-700">{slab.exemption}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <div className="bg-purple-50/70 p-3 text-[11px] text-purple-900 leading-relaxed">
                        <strong>Objective:</strong> {sch.objective}
                      </div>
                    </div>
                  )}

                  {/* Specific Conditions */}
                  {sch.conditions && (
                    <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
                      <div className="font-bold flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-amber-800">
                        <AlertCircle size={13} />
                        <span>Important Conditions</span>
                      </div>
                      <ul className="space-y-1 pl-4 list-disc text-[11px] sm:text-xs">
                        {sch.conditions.map((cond, kIdx) => (
                          <li key={kIdx} className="leading-relaxed">{cond}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Selection Method (for Pernod Ricard etc.) */}
                  {sch.selection && (
                    <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
                      <Info size={14} className="shrink-0 mt-0.5 text-blue-700" />
                      <div>
                        <strong>Selection Process:</strong> {sch.selection}
                      </div>
                    </div>
                  )}

                  {/* Deadline (for Reliance Foundation) */}
                  {sch.deadline && (
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-800">
                      <Clock size={13} />
                      <span>Application Deadline: {sch.deadline}</span>
                    </div>
                  )}

                  {/* Procedure */}
                  {sch.procedure && (
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Application Flow
                      </span>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {sch.procedure}
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom Action Footer */}
                <div className="mt-6 pt-4 border-t border-slate-150 flex flex-wrap items-center justify-between gap-3">
                  {sch.applyUrl ? (
                    sch.isExternal ? (
                      <a 
                        href={sch.applyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-bold text-white bg-[#0C1D3F] hover:bg-[#152E55] px-4 py-2.5 rounded-xl transition-colors shadow-2xs"
                      >
                        <span>Apply on Official Portal</span>
                        <ExternalLink size={13} />
                      </a>
                    ) : (
                      <a 
                        href={sch.applyUrl}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5C6225] hover:text-[#0C1D3F] transition-colors"
                      >
                        <span>View Exemption Matrix</span>
                        <ChevronRight size={14} />
                      </a>
                    )
                  ) : (
                    <span className="text-xs font-bold text-[#5C6225] bg-[#5C6225]/10 px-3 py-1.5 rounded-xl">
                      Apply via College Scholarship Desk
                    </span>
                  )}

                  <span className="text-[11px] text-slate-500">
                    GC Dera Bassi Verified
                  </span>
                </div>
              </div>
            ))}
          </div>

          {filteredScholarships.length === 0 && (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-lg mx-auto space-y-4">
              <HelpCircle size={40} className="mx-auto text-slate-400" />
              <h3 className="text-lg font-bold text-slate-800">No scholarships found</h3>
              <p className="text-xs text-slate-500">
                No scholarship matches your search query "{searchQuery}". Try searching by category, caste, or qualification.
              </p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                className="text-xs font-bold text-[#5C6225] underline hover:text-[#0C1D3F]"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </section>

        {/* INSTITUTIONAL SCHOLARSHIPS 2026-27 SPECIAL SPOTLIGHT */}
        <section className="bg-gradient-to-br from-[#FAF9F5] via-[#F3F5E7] to-[#E5E9CA] rounded-3xl p-8 sm:p-12 border border-[#D6DC9F] shadow-sm relative overflow-hidden">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-[#5C6225] bg-white px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-2xs border border-[#D6DC9F]">
              <Sparkles size={14} className="text-[#b1ba61]" />
              <span>Upcoming Institutional Initiative</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
              College Financial Aid for Needy Students (Session 2026–27)
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Government College Dera Bassi has instituted a dedicated college-level financial assistance initiative starting from the academic session <strong>2026–27</strong>. This fund aims to support meritorious and economically distressed students who may not be covered under other statutory welfare schemes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="bg-white/80 backdrop-blur-xs p-4 rounded-2xl border border-[#D6DC9F] shadow-2xs">
                <span className="text-xs font-bold uppercase tracking-wider text-[#5C6225] block mb-1">01. Academic Merit</span>
                <p className="text-xs text-slate-600">Evaluation of continuous academic dedication and previous university grades.</p>
              </div>
              <div className="bg-white/80 backdrop-blur-xs p-4 rounded-2xl border border-[#D6DC9F] shadow-2xs">
                <span className="text-xs font-bold uppercase tracking-wider text-[#5C6225] block mb-1">02. Class Attendance</span>
                <p className="text-xs text-slate-600">Consistent regular attendance in lectures and practical sessions.</p>
              </div>
              <div className="bg-white/80 backdrop-blur-xs p-4 rounded-2xl border border-[#D6DC9F] shadow-2xs">
                <span className="text-xs font-bold uppercase tracking-wider text-[#5C6225] block mb-1">03. MST Performance</span>
                <p className="text-xs text-slate-600">Active evaluation through performance in Mid Semester Tests (MSTs).</p>
              </div>
            </div>
          </div>
        </section>

        {/* MANDATORY DOCUMENTS CHECKLIST & PROCEDURE */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#5C6225]/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
              <FileText size={14} />
              <span>Preparation & Verification</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
              Mandatory Documents Checklist for Application
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Ensure you have scanned digital copies as well as original documents ready before applying on the National Scholarship Portal (NSP) or state portals:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Aadhaar Card (Aadhaar Seeding)',
                desc: 'Must be actively seeded with your personal bank account for Direct Benefit Transfer (DBT).'
              },
              {
                title: 'Income Certificate',
                desc: 'Valid, competent authority certificate (Tehsildar / Sub-Divisional Magistrate) reflecting family annual income.'
              },
              {
                title: 'Category / Caste / EWS Certificate',
                desc: 'Digital SC / OBC / EWS / Minority community certificate issued in student’s name by Punjab Government.'
              },
              {
                title: 'Academic Marksheets',
                desc: 'Matriculation (10th) certificate for Date of Birth proof and 10+2 / previous semester university marksheets.'
              },
              {
                title: 'College Admission Fee Receipt',
                desc: 'Proof of current admission in Government College Dera Bassi showing regular enrollment in an approved course.'
              },
              {
                title: 'Bank Account Passbook Copy',
                desc: 'Bank account in the name of the student with clearly visible Account Number, IFSC code, and branch name.'
              }
            ].map((doc, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#5C6225]/10 text-[#5C6225] flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">
                  {idx + 1}
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">{doc.title}</h4>
                  <p className="text-[11px] sm:text-xs text-slate-600 mt-1 leading-relaxed">{doc.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 3-Step Flow */}
          <div className="pt-6 border-t border-slate-200">
            <h3 className="text-base font-bold text-[#0C1D3F] mb-4">Official Application & Verification Workflow:</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <span className="font-bold text-[#5C6225] block mb-1 text-sm">Step 01. Online Application</span>
                <p className="text-slate-600">Student registers and submits application with correct Aadhaar, course, and income data on NSP / state portal within deadline.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <span className="font-bold text-[#5C6225] block mb-1 text-sm">Step 02. College Verification</span>
                <p className="text-slate-600">College Scholarship Branch physically verifies hard copies of documents against admission records and approves the portal file.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <span className="font-bold text-[#5C6225] block mb-1 text-sm">Step 03. Sanction & DBT</span>
                <p className="text-slate-600">State / Central Welfare Departments sanction the list and disburse scholarship or fee reimbursement directly to the student's bank account.</p>
              </div>
            </div>
          </div>
        </section>

        {/* COLLEGE SCHOLARSHIP HELPDESK & NODAL DESK */}
        <section className="bg-[#FAF9F5] rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5C6225] bg-[#5C6225]/10 px-3 py-1 rounded-full mb-3">
                <Building2 size={13} />
                <span>On-Campus Assistance</span>
              </div>
              <h3 className="text-xl font-black text-[#0C1D3F]">College Scholarship Helpdesk</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                For queries regarding portal verification, income certificates, biometric authentication, or fee adjustment, visit the college administration office.
              </p>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center gap-3">
                <GraduationCap size={16} className="text-[#5C6225] shrink-0" />
                <span><strong>Location:</strong> Scholarship Branch, Administrative Block</span>
              </div>
              <div className="flex items-center gap-3">
                <Calendar size={16} className="text-[#5C6225] shrink-0" />
                <span><strong>Timings:</strong> 09:00 AM – 03:00 PM (Working Days)</span>
              </div>
              <div className="flex items-center gap-3">
                <Info size={16} className="text-[#5C6225] shrink-0" />
                <span><strong>Email:</strong> gcderabassi@gmail.com</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-3 justify-center">
              <a 
                href="https://scholarships.gov.in/" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-[#0C1D3F] hover:bg-[#152E55] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>National Scholarship Portal</span>
                <ExternalLink size={14} />
              </a>
              <Link 
                to="/students/admission-rules"
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b1ba61] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>View Admission Rules & Fees</span>
                <ArrowRight size={14} />
              </Link>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
};

export default ScholarshipsPage;