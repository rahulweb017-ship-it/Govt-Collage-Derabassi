import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Home, 
  Award, 
  FileText, 
  CheckCircle2, 
  Download, 
  ExternalLink, 
  Eye, 
  Building2, 
  Calendar, 
  Users, 
  ShieldCheck, 
  Maximize2, 
  X, 
  Sparkles,
  BarChart3,
  BookOpen,
  ArrowRight,
  Search,
  FileCheck2
} from 'lucide-react';

const AishePage = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [selectedYear, setSelectedYear] = useState('all');

  const certificates = [
    {
      year: '2024–2025',
      surveyYear: 'Survey Year 2024-2025',
      refNo: 'C-22140-2024',
      date: '25/09/2025',
      uploader: 'Smt. Salony',
      status: 'Successfully Submitted (DCF)',
      type: 'Provisional Certificate',
      pdfUrl: '/documents/aishe/AISHE_Certificate_2024-25.pdf',
      imageUrl: '/images/aishe/aishe_2024_25.jpeg',
      description: 'Official submission certificate of Data Capture Format (DCF) for Survey Year 2024-2025 submitted to the Ministry of Education Statistics Division.',
      isLatest: true
    },
    {
      year: '2023–2024',
      surveyYear: 'Survey Year 2023-2024',
      refNo: 'C-22140-2023',
      date: '27/01/2025',
      uploader: 'Smt. Salony',
      status: 'Successfully Submitted',
      type: 'Final Certificate',
      pdfUrl: '/documents/aishe/AISHE_Certificate_2023-24.pdf',
      imageUrl: '/images/aishe/aishe_2023_24.jpeg',
      description: 'Signed by Ms. Navanita Gogoi, Deputy Director General, Department of Higher Education, Statistics Division, New Delhi.',
      isLatest: false
    },
    {
      year: '2022–2023',
      surveyYear: 'Survey Year 2022-2023',
      refNo: 'C-22140-2022',
      date: '22/02/2024',
      uploader: 'Smt. Salony',
      status: 'Successfully Uploaded',
      type: 'Final Certificate',
      pdfUrl: '/documents/aishe/AISHE_Certificate_2022-23.pdf',
      imageUrl: '/images/aishe/aishe_2022_23.jpeg',
      description: 'Comprehensive college statistical upload covering academic programmes, teacher cadre, enrollment ratios, and infrastructure assets.',
      isLatest: false
    },
    {
      year: '2021–2022',
      surveyYear: 'Survey Year 2021-2022',
      refNo: 'C-22140-2021',
      date: '21/12/2022',
      uploader: 'Mrs. Salony',
      status: 'Successfully Uploaded',
      type: 'Final Certificate',
      pdfUrl: '/documents/aishe/AISHE_Certificate_2021-22.pdf',
      imageUrl: '/images/aishe/aishe_2021_22.jpeg',
      description: 'Survey completion certificate for the post-pandemic academic cycle uploaded on the national portal.',
      isLatest: false
    },
    {
      year: '2020–2021',
      surveyYear: 'Survey Year 2020-2021',
      refNo: 'C-22140-2020',
      date: '31/01/2022',
      uploader: 'Principal, Govt. College Dera Bassi',
      status: 'Successfully Uploaded',
      type: 'Final Certificate',
      pdfUrl: '/documents/aishe/AISHE_Certificate_2020-21.pdf',
      imageUrl: '/images/aishe/aishe_2020_21.jpeg',
      description: 'Official certification endorsed through the Office of the Principal, Government College Dera Bassi.',
      isLatest: false
    },
    {
      year: '2016–2017',
      surveyYear: 'Survey Year 2016-2017',
      refNo: 'C-22140-2016',
      date: '30/03/2017',
      uploader: 'Mrs. Ajinder Kaur',
      status: 'Successfully Uploaded (DCF)',
      type: 'Provisional Certificate',
      pdfUrl: '/documents/aishe/AISHE_Certificate_2016-17.pdf',
      imageUrl: '/images/aishe/aishe_2016_17.jpeg',
      description: 'Historical DCF survey certificate uploaded by then AISHE Nodal Officer Mrs. Ajinder Kaur.',
      isLatest: false
    }
  ];

  const filteredCerts = selectedYear === 'all' 
    ? certificates 
    : certificates.filter(c => c.year === selectedYear);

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
          <span className="text-slate-600 font-medium">Institutional Quality</span>
          <span>/</span>
          <span className="text-[#b1ba61] font-bold">AISHE Certificates</span>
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
                  <span>Ministry of Education, Govt. of India</span>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur text-white px-3.5 py-1.5 rounded-full text-xs font-bold border border-white/20">
                  <ShieldCheck size={13} className="text-[#CAD182]" />
                  <span>College AISHE Code: C-22140</span>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-200 px-3.5 py-1.5 rounded-full text-xs font-bold border border-emerald-400/30">
                  <FileCheck2 size={13} className="text-emerald-300" />
                  <span>100% Data Upload Compliance</span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                All India Survey on Higher Education (AISHE)
              </h1>
              <p className="font-gurmukhi text-lg sm:text-2xl text-amber-200/95 font-medium mt-2">
                ਉਚੇਰੀ ਸਿੱਖਿਆ ਬਾਰੇ ਆਲ ਇੰਡੀਆ ਸਰਵੇਖਣ · ਸੰਸਥਾਗਤ ਪ੍ਰਮਾਣੀਕਰਨ ਅਤੇ ਰਿਪੋਰਟਾਂ
              </p>

              <p className="text-slate-200 text-sm sm:text-base max-w-3xl mt-4 leading-relaxed font-light">
                Government College Dera Bassi (AISHE Code: <strong>C-22140</strong>) consistently participates in the annual All India Survey on Higher Education (AISHE) conducted by the Department of Higher Education, Ministry of Education, New Delhi. This statutory survey benchmarks national educational statistics, institutional infrastructure, student diversity, and academic staffing.
              </p>

              {/* Quick Key Metrics */}
              <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-[#CAD182]">C-22140</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">AISHE Institution Code</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-white">2024–25</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">Latest Survey Cycle</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-emerald-300">6 Cycles</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">Archived Certificates</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-amber-300">MoE New Delhi</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">Statistics Division</span>
                </div>
              </div>
            </div>

            {/* Right Card: Latest Certificate Spotlight */}
            <div className="lg:col-span-4 flex justify-center">
              <div 
                onClick={() => setSelectedCertificate(certificates[1])}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-white w-full max-w-sm space-y-3 shadow-2xl cursor-pointer group"
              >
                <div className="relative aspect-[3/4] bg-slate-900 rounded-xl overflow-hidden border border-white/20">
                  <img 
                    src={certificates[1].imageUrl} 
                    alt="Latest AISHE Certificate" 
                    className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2 bg-[#0C1D3F]/90 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-white/20">
                    Featured Certificate
                  </div>
                  <div className="absolute top-2 right-2 bg-black/60 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 size={13} />
                  </div>
                </div>

                <div className="pt-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#CAD182]">{certificates[1].refNo}</span>
                    <span className="text-slate-300 text-[11px]">{certificates[1].date}</span>
                  </div>
                  <p className="text-xs text-slate-200 mt-1 line-clamp-1">
                    Deputy Director General, MoE New Delhi
                  </p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* SIGNIFICANCE & PURPOSE OF AISHE */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#5C6225]/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
              <BarChart3 size={14} />
              <span>National Statistical Framework</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
              What is AISHE and Why is it Essential?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
              To portray the comprehensive status of higher education in the country, the Ministry of Education endeavoured to conduct an annual web-based All India Survey on Higher Education (AISHE). The survey covers all higher education institutions across the nation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center font-bold mb-4">
                <ShieldCheck size={24} />
              </div>
              <h3 className="font-bold text-base text-[#0C1D3F] mb-2">NAAC & NIRF Prerequisite</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                A valid AISHE Code (C-22140) and up-to-date annual survey compliance are statutory prerequisites for NAAC institutional accreditation and NIRF ranking participation.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold mb-4">
                <Building2 size={24} />
              </div>
              <h3 className="font-bold text-base text-[#0C1D3F] mb-2">PM-USHA & RUSA Grant Allocation</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Central and State developmental funding, infrastructure modernization grants, and laboratory expansion under PM-USHA/RUSA utilize verified AISHE data.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold mb-4">
                <Users size={24} />
              </div>
              <h3 className="font-bold text-base text-[#0C1D3F] mb-2">Educational Policy Formulation</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Captures critical demographic indicators: Gross Enrollment Ratio (GER), Gender Parity Index (GPI), Pupil-Teacher Ratio (PTR), and SC/ST/OBC representation.
              </p>
            </div>
          </div>
        </section>

        {/* CERTIFICATES ARCHIVE GRID */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#5C6225]/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                <Award size={14} />
                <span>Statutory Compliance Records</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
                AISHE Official Certificates Archive
              </h2>
              <p className="text-slate-600 text-sm mt-1">
                Official certificates issued by Ministry of Education, Statistics Division, New Delhi for College Code C-22140:
              </p>
            </div>

            {/* Filter by Survey Year */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <button
                onClick={() => setSelectedYear('all')}
                className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition-colors ${
                  selectedYear === 'all'
                    ? 'bg-[#0C1D3F] text-white border-[#0C1D3F]'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                All Cycles ({certificates.length})
              </button>
              {certificates.map(c => (
                <button
                  key={c.year}
                  onClick={() => setSelectedYear(c.year)}
                  className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition-colors whitespace-nowrap ${
                    selectedYear === c.year
                      ? 'bg-[#0C1D3F] text-white border-[#0C1D3F]'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {c.year}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCerts.map((cert, idx) => (
              <div 
                key={idx}
                className="bg-slate-50 rounded-3xl border border-slate-200/90 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Image Preview Container */}
                  <div 
                    onClick={() => setSelectedCertificate(cert)}
                    className="relative aspect-[3/4] bg-slate-900 overflow-hidden cursor-pointer p-4 flex items-center justify-center border-b border-slate-200"
                  >
                    <img 
                      src={cert.imageUrl} 
                      alt={`AISHE Certificate ${cert.year}`} 
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500 shadow-md"
                    />
                    <div className="absolute top-3 left-3 bg-[#0C1D3F]/90 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/20">
                      {cert.year}
                    </div>

                    {cert.isLatest && (
                      <div className="absolute top-3 right-3 bg-emerald-500 text-white text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full shadow-sm">
                        Latest DCF
                      </div>
                    )}

                    <div className="absolute bottom-3 right-3 bg-black/60 text-white p-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 size={16} />
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#5C6225] bg-[#5C6225]/10 px-2.5 py-0.5 rounded-lg">
                        Ref: {cert.refNo}
                      </span>
                      <span className="text-slate-500 font-medium">
                        Dated: {cert.date}
                      </span>
                    </div>

                    <h3 className="font-bold text-base text-[#0C1D3F]">
                      AISHE Certificate ({cert.surveyYear})
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {cert.description}
                    </p>

                    <div className="pt-2 border-t border-slate-200 text-xs text-slate-700 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Status:</span>
                        <span className="font-semibold text-emerald-700 flex items-center gap-1">
                          <CheckCircle2 size={13} />
                          {cert.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Submitted by:</span>
                        <span className="font-semibold text-slate-800">{cert.uploader}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="p-6 pt-0 flex items-center gap-3">
                  <a 
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-[#0C1D3F] hover:bg-[#152E55] px-4 py-2.5 rounded-xl transition-colors shadow-2xs"
                  >
                    <Eye size={13} />
                    <span>View PDF</span>
                  </a>
                  <a 
                    href={cert.pdfUrl}
                    download
                    className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b1ba61] px-4 py-2.5 rounded-xl transition-colors shadow-2xs"
                    title="Download PDF"
                  >
                    <Download size={13} />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* INSTITUTIONAL NODAL CELL DETAILS */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#5C6225]/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
              <Users size={14} />
              <span>Institutional Cell</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
              AISHE Institutional Nodal Desk
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Responsible for the compilation, statistical audit, verification, and online uploading of Data Capture Formats (DCF-II) to the National Portal:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#0C1D3F] text-white flex items-center justify-center font-black text-lg shrink-0">
                M
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-[#5C6225] uppercase tracking-wider block">
                  RUSA / PM-USHA &amp; AISHE Committee
                </span>
                <h3 className="font-bold text-base text-[#0C1D3F]">Shri Manjot Singh</h3>
                <p className="text-xs text-slate-500">AISHE Cell Coordinator, Government College Dera Bassi</p>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Coordinating institutional statistical audit, DCF-II verification, and timely reporting to the Ministry of Education AISHE Portal.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#5C6225] text-white flex items-center justify-center font-black text-lg shrink-0">
                P
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-[#5C6225] uppercase tracking-wider block">
                  Institutional Head & Patron
                </span>
                <h3 className="font-bold text-base text-[#0C1D3F]">Smt. Vinita Rao</h3>
                <p className="text-xs text-slate-500">Principal, Government College Dera Bassi</p>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Executive institutional supervisor presiding over timely compliance, statutory verification, and submission of the College DCF.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* NATIONAL PORTAL LINK & ACTION BANNER */}
        <section className="bg-[#FAF9F5] rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            
            <div className="md:col-span-2 space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5C6225] bg-[#5C6225]/10 px-3 py-1 rounded-full mb-1">
                <ExternalLink size={13} />
                <span>National Portal Access</span>
              </div>
              <h3 className="text-xl font-black text-[#0C1D3F]">Official AISHE Portal (Ministry of Education)</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Explore the national repository of higher education statistics, national reports, state dashboards, and college directory at the official Government of India portal: <strong>aishe.gov.in</strong>.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-3 justify-center">
              <a 
                href="https://aishe.gov.in/" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-[#0C1D3F] hover:bg-[#152E55] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>Visit aishe.gov.in Portal</span>
                <ExternalLink size={14} />
              </a>
              <Link 
                to="/about/naac-report" 
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b1ba61] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>View NAAC / IQAC Reports</span>
                <ArrowRight size={14} />
              </Link>
            </div>

          </div>
        </section>

      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {selectedCertificate && (
        <div 
          onClick={() => setSelectedCertificate(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative animate-in fade-in zoom-in-95 duration-200"
          >
            <button 
              onClick={() => setSelectedCertificate(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 hover:bg-black/75 text-white transition-colors"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 bg-slate-900">
              {/* Image Preview */}
              <div className="md:col-span-8 p-6 flex items-center justify-center max-h-[80vh] overflow-y-auto">
                <img 
                  src={selectedCertificate.imageUrl} 
                  alt={selectedCertificate.refNo} 
                  className="max-h-[72vh] w-auto max-w-full object-contain rounded-lg shadow-2xl"
                />
              </div>

              {/* Sidebar Details */}
              <div className="md:col-span-4 bg-white p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#5C6225] bg-[#5C6225]/10 px-2.5 py-1 rounded-full">
                      {selectedCertificate.surveyYear}
                    </span>
                    <h3 className="text-xl font-black text-[#0C1D3F] mt-2">
                      AISHE Certificate
                    </h3>
                    <p className="text-xs text-slate-500">Government College Dera Bassi (C-22140)</p>
                  </div>

                  <div className="space-y-2 text-xs border-y border-slate-150 py-3">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Reference No:</span>
                      <span className="font-bold text-slate-800">{selectedCertificate.refNo}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Date of Issue:</span>
                      <span className="font-bold text-slate-800">{selectedCertificate.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Certificate Type:</span>
                      <span className="font-semibold text-slate-800">{selectedCertificate.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Submitted by:</span>
                      <span className="font-semibold text-slate-800">{selectedCertificate.uploader}</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {selectedCertificate.description}
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <a 
                    href={selectedCertificate.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-[#0C1D3F] hover:bg-[#152E55] px-4 py-3 rounded-xl transition-colors shadow-sm"
                  >
                    <Eye size={14} />
                    <span>Open Full PDF in New Tab</span>
                  </a>
                  <a 
                    href={selectedCertificate.pdfUrl}
                    download
                    className="w-full inline-flex items-center justify-center gap-2 text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b1ba61] px-4 py-2.5 rounded-xl transition-colors shadow-sm"
                  >
                    <Download size={14} />
                    <span>Download Official PDF</span>
                  </a>
                </div>

              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default AishePage;