import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  ChevronLeft,
  Building2,
  Landmark,
  Wrench,
  Monitor,
  Users,
  CheckCircle2,
  Sun,
  ShieldCheck,
  BookOpen,
  Sparkles,
  Camera,
  Maximize2,
  X,
  Award,
  IndianRupee,
  BarChart3,
  FileSpreadsheet,
  Phone,
  Mail,
  ArrowRight,
  Layers,
  MapPin
} from 'lucide-react';

const pmUshaSummaryCards = [
  {
    title: 'Infrastructure Construction',
    amount: '₹3.42 Cr',
    detail: 'New 495-Seat College Auditorium (9,799.68 sq. ft. — 420 Ground + 75 Balcony)',
    status: 'Tender ₹3.12 Cr • 1st Installment ₹80 Lac to PWD',
    icon: Building2
  },
  {
    title: 'Infrastructure Renovation',
    amount: '₹49 Lac',
    detail: 'Electrical Panel & Wiring (₹15L), Sewerage System (₹20L), Library Up-gradation (₹7L), Sports Ground (₹7L)',
    status: 'Electrical & Sewerage 100% Completed',
    icon: Wrench
  },
  {
    title: 'New Equipment Procurement',
    amount: '₹1.005 Cr',
    detail: 'Computers (₹24L), Furniture (₹40L), Wi-Fi & 32 IP CCTV (₹12L), Lab Equipment (₹10L), Recording Room (₹5L), LED Flood Lights (₹5L), Online UPS (₹4.5L)',
    status: '₹58.49+ Lac Already Procured & Installed',
    icon: Monitor
  },
  {
    title: 'Soft Components',
    amount: '₹8.50 Lac',
    detail: 'Alumni Meet, 3 Faculty Development Programs, 4 Awareness Programs, Girl Student Career Guidance & Entrepreneurship, Digital Library Journals',
    status: 'Alumni Meet Completed (₹90,000 Utilized)',
    icon: Sparkles
  }
];

const pmUshaExpenditureTable = [
  { sr: 1, component: 'Infra Construction', work: 'College Auditorium (495 Seats)', allotted: '3,42,00,000', expenditure: '1,60,00,000', note: 'Tender ₹3,12,81,215 (₹80L transferred to PWD; 2nd ₹80L in process)' },
  { sr: 2, component: 'Infra Renovation', work: 'Electric Work (Panel, Fitting & Wiring)', allotted: '15,00,000', expenditure: '13,11,368', note: 'Completed — full payment transferred to PWD' },
  { sr: 3, component: 'Infra Renovation', work: 'Sewerage System (Admin, Science, Canteen & Ground)', allotted: '20,00,000', expenditure: '19,18,900', note: 'Completed — full payment transferred to PWD' },
  { sr: 4, component: 'Infra Renovation', work: 'Sports Ground (Basketball, Badminton & Cricket Pitch)', allotted: '7,00,000', expenditure: '0', note: 'PWD tender in process' },
  { sr: 5, component: 'Infra Renovation', work: 'Up-gradation of Library (Reading Room & E-Resources)', allotted: '7,00,000', expenditure: '5,93,009', note: 'Modernized reading cubicles & seating installed' },
  { sr: 6, component: 'New Equipment', work: 'Internet Wi-Fi & 32 IP CCTV Cameras Setup', allotted: '12,00,000', expenditure: '11,93,458', note: 'Live across campus & labs' },
  { sr: 7, component: 'New Equipment', work: 'Online UPS Power Backup', allotted: '4,50,000', expenditure: '4,50,000', note: 'Backup for CCTV & Computer Labs' },
  { sr: 8, component: 'New Equipment', work: 'Equipment for 8 Departmental Labs', allotted: '10,00,000', expenditure: '6,07,972', note: 'Geography, Music, Fine Arts, Science, Home Sci, Computer' },
  { sr: 9, component: 'New Equipment', work: 'Photography & Recording Room (E-Content)', allotted: '5,00,000', expenditure: '4,95,979', note: 'Lecture recording & digital content creation' },
  { sr: 10, component: 'New Equipment', work: 'Furniture (Auditorium & New Buildings)', allotted: '40,00,000', expenditure: '2,98,890', note: 'Phase-wise procurement' },
  { sr: 11, component: 'New Equipment', work: 'LED Flood Lights & Campus Wiring', allotted: '5,00,000', expenditure: '5,01,357', note: 'Campus safety & illumination completed' },
  { sr: 12, component: 'New Equipment', work: 'Computers for New Lab & Departments', allotted: '24,00,000', expenditure: '23,02,152', note: 'Installed in Computer Lab & Departments' },
  { sr: 13, component: 'Soft Components', work: 'Alumni Meet, FDPs, Career & Digital Library', allotted: '8,50,000', expenditure: '90,000', note: 'Alumni Meet completed; remaining programs scheduled' }
];

const softComponentBreakdown = [
  { activity: 'Alumni Meet', units: '1', cost: '₹1,50,000', purpose: 'Organise Alumni Meet & collect alumni placement data under Alumni Connect Portal' },
  { activity: 'Faculty Development Program (FDP)', units: '3', cost: '₹1,05,000', purpose: 'Equip teachers with modern ICT pedagogical tools and teaching advancements' },
  { activity: 'Awareness & Sensitization Programs', units: '4', cost: '₹1,00,000', purpose: 'Gender equality, women empowerment, self-defense, nutrition, cleanliness & sustainability' },
  { activity: 'Career Guidance & Counselling (Girl Students)', units: '4', cost: '₹1,20,000', purpose: 'Awareness on modern career options, skill development & employability' },
  { activity: 'Entrepreneurship Programs (Girl Students)', units: '2', cost: '₹1,00,000', purpose: 'Workshops & training to build economic independence and confidence' },
  { activity: 'Digital Library & Reputed Journal Subscriptions', units: '1', cost: '₹2,75,000', purpose: 'Expand access to reputed online journals and academic databases' }
];

const rusaFinishedWorks = [
  { item: 'Ground Floor of New Academic / Commerce Block & Rainwater Harvesting', amount: '₹70,00,000', category: 'New Construction' },
  { item: 'Furniture Across Classrooms & Academic Blocks', amount: '₹20,80,251.76', category: 'New Equipment' },
  { item: 'Renovation of Fine Arts Lab, Physics Lab & Chemistry Lab', amount: '₹20,21,000', category: 'Renovation' },
  { item: 'Smart Classroom & Virtual Classroom Setup', amount: '₹14,48,057', category: 'Up-gradation' },
  { item: 'IT Equipment for Computer Lab & Departments', amount: '₹14,26,095', category: 'New Equipment' },
  { item: '25KW Rooftop Solar Plant (₹10,67,020) & 5 Solar Lights (₹50,000) via PEDA', amount: '₹11,17,020', category: 'Green Energy' },
  { item: 'Science Laboratories Equipment (Physics & Chemistry)', amount: '₹7,64,576', category: 'New Equipment' },
  { item: '80 KVA Silent Generator', amount: '₹5,24,999', category: 'Campus Utility' },
  { item: 'Air Conditioners (₹2,50,553), CCTV (₹77,350), Garden Benches (₹67,968) & Fire Extinguishers (₹33,276)', amount: '₹4,29,147', category: 'Safety & Amenities' }
];

const rusaEquityItems = [
  'Girls Common Room Vitrified Tile Flooring',
  'Equipment for Girls Gym + Flooring & Mirrors',
  'Sanitary Napkin Vending Machine & Napkin Incinerator',
  'AQUAFRESH Fully Automatic Water Purification System & Water Cooler',
  'Canon Photocopier & Remedial Classes Support',
  'Steel Shelving Almirah, 18-Locker Steel Compartment & 12 Moulded Chairs'
];

const committee2026 = [
  { name: 'Smt. Salony', role: 'RUSA / PM-USHA Coordinator' },
  { name: 'Shri Ravinderjeet', role: 'IFMS / PFMS & GeM Portal' },
  { name: 'Shri Manjot Singh', role: 'RUSA / PM-USHA & AISHE Committee' },
  { name: 'Smt. Kanu Garg', role: 'RUSA / PM-USHA & AISHE Committee' }
];

const galleryItems = [
  {
    src: '/images/rusa-pmusha/pmusha-image13.jpg',
    title: 'Upgraded Library Reading Room & Study Cubicles',
    caption: 'Modernized General Book Section & individual student reading cubicles created under the PM-USHA Library Up-gradation grant (₹7 Lac).',
    category: 'PM-USHA Works'
  },
  {
    src: '/images/rusa-pmusha/pmusha-image17.jpg',
    title: 'Newly Equipped Computer Laboratory',
    caption: 'Modern desktop systems procured and installed under the PM-USHA Equipment Grant (₹23.02 Lac utilized).',
    category: 'PM-USHA Works'
  },
  {
    src: '/images/rusa-pmusha/pmusha-image20.jpg',
    title: '32 IP CCTV Campus Surveillance Network',
    caption: 'Live high-definition IP CCTV coverage monitoring Waiting Hall, Student Center, Sports Track, and Canteen (₹11.93 Lac Wi-Fi & CCTV).',
    category: 'PM-USHA Works'
  },
  {
    src: '/images/rusa-pmusha/pmusha-image10.jpg',
    title: 'Upgraded Main Electrical Panel & Wiring',
    caption: 'Brand-new heavy-duty electrical control panel completed through Punjab PWD under PM-USHA Infrastructure Renovation (₹13.11 Lac).',
    category: 'PM-USHA Works'
  },
  {
    src: '/images/rusa-pmusha/pmusha-image21.jpg',
    title: 'Modernized Home Science Laboratory',
    caption: 'Upgraded workstations, storage, and equipment for the Department of Home Science under PM-USHA.',
    category: 'PM-USHA Works'
  },
  {
    src: '/images/rusa-pmusha/pmusha-image23.jpg',
    title: 'Fine Arts Studio with Interactive Smart Display',
    caption: 'Renovated Fine Arts studio equipped with smart display board and drafting desks under PM-USHA.',
    category: 'PM-USHA Works'
  },
  {
    src: '/images/rusa-pmusha/pmusha-image6.jpg',
    title: 'Proposed Site for 495-Seat College Auditorium',
    caption: 'Geo-tagged campus site earmarked for the ₹3.42 Crore PM-USHA Auditorium building.',
    category: 'PM-USHA Works'
  },
  {
    src: '/images/rusa-pmusha/pmusha-image4.jpg',
    title: 'Auditorium Ground Floor Plan (495 Seats)',
    caption: 'Department of Architecture, Punjab blueprint: 420 Ground Level seats + 75 Balcony seats = 495 total capacity (9,799.68 sq. ft.).',
    category: 'Auditorium Blueprints',
    isBlueprint: true
  },
  {
    src: '/images/rusa-pmusha/pmusha-image3.jpg',
    title: 'Campus Master Layout Plan for Auditorium',
    caption: 'Approved Punjab Architecture Department layout situating the Auditorium next to the existing college block and 400m stadium.',
    category: 'Auditorium Blueprints',
    isBlueprint: true
  },
  {
    src: '/images/rusa-pmusha/pmusha-image2.jpg',
    title: 'PWD Combined Abstract of Cost — Auditorium (₹342 Lac)',
    caption: 'Signed Punjab PWD B&R abstract covering Civil Work (₹2.77 Cr), Internal Electrical Services (₹28.98 L), and P.H./Water Harvesting (₹34.03 L).',
    category: 'Auditorium Blueprints',
    isBlueprint: true
  },
  {
    src: '/images/rusa-pmusha/rusa-image8.jpg',
    title: '25KW Rooftop Solar Power Plant (PEDA)',
    caption: 'Clean solar energy plant (₹10,67,020) and 5 solar campus lights (₹50,000) installed under RUSA-1.',
    category: 'RUSA-1 Works'
  },
  {
    src: '/images/rusa-pmusha/rusa-image18.jpg',
    title: 'Smart Classroom & Virtual Classroom (PeopleLink)',
    caption: 'Digital e-Podium, interactive smart board, and virtual conferencing system set up under RUSA-1 (₹14,48,057).',
    category: 'RUSA-1 Works'
  },
  {
    src: '/images/rusa-pmusha/rusa-image5.jpg',
    title: 'Renovated Fine Arts, Physics & Chemistry Labs',
    caption: 'Comprehensive lab renovation completed under RUSA-1 Infrastructure Up-gradation (₹20.21 Lakh).',
    category: 'RUSA-1 Works'
  },
  {
    src: '/images/rusa-pmusha/rusa-image10.jpg',
    title: 'Science Laboratory Apparatus & Instruments',
    caption: 'Physics and Chemistry laboratory instruments procured under RUSA-1 (₹7,64,576).',
    category: 'RUSA-1 Works'
  }
];

const galleryTabs = ['All Photos', 'PM-USHA Works', 'Auditorium Blueprints', 'RUSA-1 Works'];

export default function RusaPmUshaPage() {
  const [activeScheme, setActiveScheme] = useState('pm-usha');
  const [galleryTab, setGalleryTab] = useState('All Photos');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredGallery =
    galleryTab === 'All Photos'
      ? galleryItems
      : galleryItems.filter((item) => item.category === galleryTab);

  useEffect(() => {
    const handleKey = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredGallery.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filteredGallery.length) % filteredGallery.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredGallery.length]);

  const activeLightbox = lightboxIndex !== null ? filteredGallery[lightboxIndex] : null;

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-800 font-sans selection:bg-[#CAD182]/30 selection:text-[#0C1D3F]">
      {/* 1. HERO BANNER (SINGLE-COLOR SOLID WHITE HEADING) */}
      <section className="relative bg-[#0C1D3F] text-white pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden border-b-4 border-[#CAD182]">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/rusa-pmusha/pmusha-image13.jpg"
            alt="Government College Dera Bassi — RUSA and PM-USHA Infrastructure"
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
            <span className="text-slate-300">Institutional Initiatives</span>
            <ChevronRight size={14} className="text-slate-400" />
            <span className="text-[#CAD182] font-semibold">RUSA / PM-USHA</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                  <Landmark size={13} />
                  <span>Ministry of Education • Govt. of India &amp; Punjab</span>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md text-white px-3.5 py-1 rounded-full text-xs font-semibold border border-white/20">
                  <Award size={13} className="text-[#CAD182]" />
                  <span>AISHE C-22140 • NAAC B++ (Valid upto Feb 2029)</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-display">
                RUSA / PM-USHA
              </h1>

              <p className="font-gurmukhi text-lg sm:text-2xl text-[#E5C07B] font-semibold">
                ਰਾਸ਼ਟਰੀ ਅਤੇ ਪ੍ਰਧਾਨ ਮੰਤਰੀ ਉੱਚਤਰ ਸਿੱਖਿਆ ਅਭਿਆਨ • ਸਰਕਾਰੀ ਕਾਲਜ, ਡੇਰਾ ਬੱਸੀ
              </p>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                Transforming Government College, Dera Bassi across 50 years of excellence through Central and State higher education development grants — from 100% completed <strong className="text-white">RUSA-1 (₹2.075 Cr)</strong> campus modernization to the prestigious <strong className="text-white">PM-USHA ₹5 Crore Grant to Strengthen Colleges</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#scheme-details"
                  onClick={() => setActiveScheme('pm-usha')}
                  className="inline-flex items-center gap-2 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all"
                >
                  <IndianRupee size={15} />
                  <span>PM-USHA (₹5 Cr)</span>
                </a>
                <a
                  href="#scheme-details"
                  onClick={() => setActiveScheme('rusa-1')}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl border border-white/25 backdrop-blur-xs transition-all"
                >
                  <CheckCircle2 size={15} className="text-[#CAD182]" />
                  <span>RUSA-1 (₹2.075 Cr)</span>
                </a>
                <a
                  href="#works-gallery"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl border border-white/25 backdrop-blur-xs transition-all"
                >
                  <Camera size={15} />
                  <span>Works &amp; Blueprints</span>
                </a>
              </div>
            </div>

            {/* Right KPI Highlight Panel */}
            <div className="lg:col-span-5">
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#CAD182]">
                      Combined Development Funding
                    </span>
                    <h2 className="text-xl font-black text-white">
                      ₹7.075 Crore Total Grants
                    </h2>
                  </div>
                  <BarChart3 size={24} className="text-[#CAD182]" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15">
                    <div className="text-[11px] font-semibold text-slate-300">PM-USHA Sanctioned</div>
                    <div className="text-xl font-black text-[#CAD182] mt-0.5">₹5.00 Cr</div>
                    <div className="text-[10px] text-slate-300 mt-0.5">₹2.56+ Cr Utilized</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15">
                    <div className="text-[11px] font-semibold text-slate-300">RUSA-1 Completed</div>
                    <div className="text-xl font-black text-white mt-0.5">₹2.075 Cr</div>
                    <div className="text-[10px] text-emerald-300 mt-0.5">100% Utilized</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15">
                    <div className="text-[11px] font-semibold text-slate-300">New Auditorium</div>
                    <div className="text-xl font-black text-white mt-0.5">495 Seats</div>
                    <div className="text-[10px] text-slate-300 mt-0.5">9,799.68 sq. ft.</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15">
                    <div className="text-[11px] font-semibold text-slate-300">Campus Area</div>
                    <div className="text-xl font-black text-[#CAD182] mt-0.5">15.0 Acres</div>
                    <div className="text-[10px] text-slate-300 mt-0.5">20 Departments</div>
                  </div>
                </div>

                <div className="pt-1">
                  <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                    <span className="text-slate-200">PM-USHA Utilization Progress</span>
                    <span className="text-[#CAD182]">₹2,56,88,085 / ₹5,00,00,000 (51.4%)</span>
                  </div>
                  <div className="w-full h-2.5 bg-white/15 rounded-full overflow-hidden">
                    <div className="h-full bg-[#CAD182] rounded-full" style={{ width: '51.4%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-16">
        {/* 2. INSTITUTIONAL PROFILE & RUSA/PM-USHA COMMITTEE */}
        <section className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F]">
                <Building2 size={14} />
                <span>Institutional Grant Profile</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
                Government College, Dera Bassi — Grant Overview
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                {[
                  { label: 'AISHE Code', value: 'C-22140' },
                  { label: 'Affiliated University', value: 'Punjabi University, Patiala' },
                  { label: 'District & State', value: 'S.A.S. Nagar, Punjab' },
                  { label: 'Year of Opening', value: '1975 (50 Years of Excellence)' },
                  { label: 'NAAC Accreditation', value: 'Grade B++ (Valid upto Feb 21, 2029)' },
                  { label: 'Land & Geo-Coordinates', value: '15.0 Acres • 30.58721° N, 76.84281° E' }
                ].map((info, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-[#FAF9F5] border border-slate-200/80"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {info.label}
                    </div>
                    <div className="text-sm font-black text-[#0C1D3F] mt-0.5">{info.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* RUSA / PM-USHA Committee Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-slate-200/90 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#5C6225]">
                      Session 2026–27 • Committee #23
                    </span>
                    <h3 className="text-base font-black text-[#0C1D3F]">
                      RUSA / PM-USHA &amp; AISHE Committee
                    </h3>
                  </div>
                  <Users size={20} className="text-[#5C6225]" />
                </div>

                <div className="space-y-2.5">
                  {committee2026.map((m, idx) => (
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

        {/* 3. INTERACTIVE SCHEME SWITCHER: PM-USHA (₹5 Cr) vs RUSA-1 (₹2.075 Cr) */}
        <section id="scheme-details" className="space-y-8 scroll-mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
                <Layers size={14} />
                <span>Scheme-Wise Breakdown</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
                PM-USHA &amp; RUSA-1 Grants
              </h2>
            </div>

            {/* Switcher Buttons */}
            <div className="inline-flex rounded-2xl bg-white p-1.5 border border-slate-200 shadow-xs self-start md:self-auto">
              <button
                type="button"
                onClick={() => setActiveScheme('pm-usha')}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                  activeScheme === 'pm-usha'
                    ? 'bg-[#0C1D3F] text-[#CAD182] shadow-sm'
                    : 'text-slate-600 hover:text-[#0C1D3F]'
                }`}
              >
                PM-USHA (₹5 Crore)
              </button>
              <button
                type="button"
                onClick={() => setActiveScheme('rusa-1')}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                  activeScheme === 'rusa-1'
                    ? 'bg-[#0C1D3F] text-[#CAD182] shadow-sm'
                    : 'text-slate-600 hover:text-[#0C1D3F]'
                }`}
              >
                RUSA-1 (₹2.075 Crore)
              </button>
            </div>
          </div>

          {/* TAB A: PM-USHA CONTENT */}
          {activeScheme === 'pm-usha' ? (
            <div className="space-y-10">
              {/* 4 Major Heads */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {pmUshaSummaryCards.map((card, idx) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-12 h-12 rounded-2xl bg-[#0C1D3F] text-[#CAD182] flex items-center justify-center shadow-sm">
                            <Icon size={22} />
                          </div>
                          <span className="text-lg sm:text-xl font-black text-[#0C1D3F] bg-[#F7F8F0] border border-[#D6DC9F] px-3.5 py-1 rounded-xl">
                            {card.amount}
                          </span>
                        </div>
                        <h3 className="text-lg font-black text-[#0C1D3F] mb-2">{card.title}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{card.detail}</p>
                      </div>
                      <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-[#5C6225]">
                        <CheckCircle2 size={14} className="shrink-0" />
                        <span>{card.status}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Component-Wise Expenditure Table */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 sm:p-8 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] mb-1">
                      <FileSpreadsheet size={14} />
                      <span>Transparent Financial Summary</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-[#0C1D3F]">
                      PM-USHA Component-Wise Allocation &amp; Expenditure
                    </h3>
                  </div>
                  <div className="text-xs sm:text-sm font-black bg-[#0C1D3F] text-[#CAD182] px-4 py-2 rounded-xl self-start sm:self-auto">
                    Utilized: ₹2,56,88,085 / ₹5,00,00,000
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#FAF9F5] border-b border-slate-200 text-[#0C1D3F] uppercase text-[11px] tracking-wider">
                        <th className="py-3.5 px-4 font-black">#</th>
                        <th className="py-3.5 px-4 font-black">Component</th>
                        <th className="py-3.5 px-4 font-black">Name of Work</th>
                        <th className="py-3.5 px-4 font-black text-right">Allotted (₹)</th>
                        <th className="py-3.5 px-4 font-black text-right">Expenditure (₹)</th>
                        <th className="py-3.5 px-4 font-black">Status / Remarks</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {pmUshaExpenditureTable.map((row) => (
                        <tr key={row.sr} className="hover:bg-[#FAF9F5]/80 transition-colors">
                          <td className="py-3.5 px-4 font-bold text-slate-500">{row.sr}</td>
                          <td className="py-3.5 px-4">
                            <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#F7F8F0] text-[#5C6225] border border-[#D6DC9F]">
                              {row.component}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-bold text-[#0C1D3F]">{row.work}</td>
                          <td className="py-3.5 px-4 text-right font-semibold text-slate-700 tabular-nums">
                            {row.allotted}
                          </td>
                          <td className="py-3.5 px-4 text-right font-black text-[#0C1D3F] tabular-nums">
                            {row.expenditure}
                          </td>
                          <td className="py-3.5 px-4 text-xs text-slate-600">{row.note}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="bg-[#0C1D3F] text-white font-black">
                        <td colSpan={3} className="py-4 px-4 text-sm uppercase tracking-wider">
                          Total PM-USHA Grant &amp; Expenditure So Far
                        </td>
                        <td className="py-4 px-4 text-right tabular-nums text-[#CAD182]">
                          ₹5,00,00,000
                        </td>
                        <td className="py-4 px-4 text-right tabular-nums text-white">
                          ₹2,56,88,085
                        </td>
                        <td className="py-4 px-4 text-xs font-semibold text-slate-300">
                          51.4% Utilized • Works Actively Progressing
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              {/* Soft Components Detail */}
              <div className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200 shadow-sm space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-black text-[#0C1D3F]">
                      PM-USHA Soft Components Breakdown (₹8.50 Lac)
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      Academic empowerment, girl student entrepreneurship, alumni engagement, and digital journal subscriptions.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {softComponentBreakdown.map((s, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl bg-[#FAF9F5] border border-slate-200/90 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black text-[#5C6225] bg-white px-2.5 py-0.5 rounded-full border border-[#D6DC9F]">
                          {s.units} {s.units === '1' ? 'Unit' : 'Units'}
                        </span>
                        <span className="text-sm font-black text-[#0C1D3F]">{s.cost}</span>
                      </div>
                      <h4 className="text-sm font-black text-[#0C1D3F]">{s.activity}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">{s.purpose}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* TAB B: RUSA-1 CONTENT */
            <div className="space-y-10">
              {/* Central + State Share Completion Card */}
              <div className="bg-[#0C1D3F] text-white rounded-3xl p-7 sm:p-10 shadow-xl space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="inline-block text-xs font-black uppercase tracking-wider bg-[#CAD182] text-[#0C1D3F] px-3 py-1 rounded-full mb-2">
                      100% Completed • RUSA Phase-I
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white">
                      RUSA-1 Grant Utilization Summary
                    </h3>
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#CAD182] bg-white/10 px-4 py-2 rounded-xl border border-white/15">
                    Infrastructure (₹2 Cr) + Equity (₹5 Lac) + MMER (₹2.5 Lac)
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="p-5 rounded-2xl bg-white/5 border border-white/15">
                    <div className="text-xs text-slate-300 uppercase font-bold tracking-wider">Central Share (60%)</div>
                    <div className="text-2xl font-black text-[#CAD182] mt-1">₹1.20 Crore</div>
                    <div className="text-xs text-slate-300 mt-1">Approved: ₹1.20 Cr • Released: ₹1.20 Cr • Utilized: ₹1.20 Cr</div>
                  </div>
                  <div className="p-5 rounded-2xl bg-white/5 border border-white/15">
                    <div className="text-xs text-slate-300 uppercase font-bold tracking-wider">State Share (40%)</div>
                    <div className="text-2xl font-black text-white mt-1">₹0.80 Crore</div>
                    <div className="text-xs text-slate-300 mt-1">Approved: ₹0.80 Cr • Released: ₹0.80 Cr • Utilized: ₹0.80 Cr</div>
                  </div>
                  <div className="p-5 rounded-2xl bg-white/5 border border-white/15">
                    <div className="text-xs text-slate-300 uppercase font-bold tracking-wider">Total Infrastructure Grant</div>
                    <div className="text-2xl font-black text-emerald-300 mt-1">₹2.00 Crore</div>
                    <div className="text-xs text-emerald-200 mt-1">Project Completed: Yes (100% Utilized)</div>
                  </div>
                </div>
              </div>

              {/* RUSA-1 Finished Works Table */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 sm:p-8 border-b border-slate-200">
                  <h3 className="text-xl sm:text-2xl font-black text-[#0C1D3F]">
                    RUSA-1 Finished Infrastructure &amp; Equipment Works
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    New Construction (₹70 Lacs) • Repair, Renovation &amp; Up-gradation (₹70 Lacs) • Purchase of New Equipment (₹60 Lacs)
                  </p>
                </div>
                <div className="divide-y divide-slate-100">
                  {rusaFinishedWorks.map((work, idx) => (
                    <div
                      key={idx}
                      className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#FAF9F5]/80 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 size={17} className="text-[#5C6225] shrink-0 mt-0.5" />
                        <div>
                          <div className="text-sm font-bold text-[#0C1D3F]">{work.item}</div>
                          <span className="inline-block text-[11px] font-bold text-[#5C6225] mt-0.5">
                            {work.category}
                          </span>
                        </div>
                      </div>
                      <div className="text-sm font-black text-[#0C1D3F] bg-[#F7F8F0] border border-[#D6DC9F] px-3.5 py-1.5 rounded-xl self-start sm:self-auto shrink-0">
                        {work.amount}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Equity Initiatives & MMER */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 bg-white rounded-3xl p-7 border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg sm:text-xl font-black text-[#0C1D3F]">
                      Equity Initiatives (₹5 Lacs)
                    </h3>
                    <span className="text-xs font-black text-[#5C6225] bg-[#F7F8F0] px-3 py-1 rounded-full border border-[#D6DC9F]">
                      Student Welfare
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {rusaEquityItems.map((eq, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FAF9F5] border border-slate-200/80 text-xs sm:text-sm font-medium text-slate-700"
                      >
                        <CheckCircle2 size={15} className="text-[#5C6225] shrink-0 mt-0.5" />
                        <span>{eq}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 bg-white rounded-3xl p-7 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <span className="inline-block text-xs font-black text-[#5C6225] bg-[#F7F8F0] px-3 py-1 rounded-full border border-[#D6DC9F]">
                      MMER Grant
                    </span>
                    <h3 className="text-lg sm:text-xl font-black text-[#0C1D3F]">
                      Management, Monitoring, Evaluation &amp; Research (₹2.5 Lacs)
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Utilized for classroom white boards and dedicated IT equipment supporting institutional monitoring, reporting, and documentation.
                    </p>
                  </div>
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#0C1D3F]">
                      <CheckCircle2 size={14} className="text-[#5C6225]" />
                      <span>Classroom White Boards</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#0C1D3F]">
                      <CheckCircle2 size={14} className="text-[#5C6225]" />
                      <span>Monitoring &amp; Reporting IT Equipment</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* 4. WORKS, INFRASTRUCTURE & AUDITORIUM BLUEPRINT GALLERY */}
        <section id="works-gallery" className="space-y-8 scroll-mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
                <Camera size={14} />
                <span>Verified Progress &amp; Campus Upgrades</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
                Infrastructure Works &amp; Blueprint Gallery
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {galleryTabs.map((tab) => {
                const active = galleryTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setGalleryTab(tab);
                      setLightboxIndex(null);
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#0C1D3F] text-[#CAD182] shadow-sm'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-[#b1ba61]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item, idx) => (
              <div
                key={item.src}
                onClick={() => setLightboxIndex(idx)}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col"
              >
                <div className={`aspect-[16/10] overflow-hidden relative ${item.isBlueprint ? 'bg-slate-50 p-2' : 'bg-slate-100'}`}>
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className={`w-full h-full ${item.isBlueprint ? 'object-contain' : 'object-cover object-center'} group-hover:scale-105 transition-transform duration-500`}
                  />
                  <div className="absolute top-3 left-3 bg-[#0C1D3F]/88 text-[#CAD182] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-xs">
                    {item.category}
                  </div>
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-[#0C1D3F] text-xs font-bold px-3.5 py-2 rounded-full flex items-center gap-1.5 shadow-lg">
                      <Maximize2 size={13} /> {item.isBlueprint ? 'Inspect Blueprint' : 'View Full Photo'}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                  <h3 className="text-base font-black text-[#0C1D3F] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. PROJECT MONITORING UNIT & CONTACT */}
        <section className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] border border-[#D6DC9F] px-3 py-1 rounded-full mb-3">
                <ShieldCheck size={13} />
                <span>Project Monitoring Unit (PMU)</span>
              </div>
              <h3 className="text-xl font-black text-[#0C1D3F]">
                Government College, Dera Bassi
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                All RUSA-1 and PM-USHA civil, electrical, equipment, and soft component expenditures are executed transparently via Punjab PWD, GeM Portal, and IFMS/PFMS under the college PMU.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                <Users size={16} className="text-[#5C6225] shrink-0 mt-0.5" />
                <span>
                  <strong>Coordinator &amp; Team:</strong> Smt. Salony, Shri Ravinderjeet, Shri Manjot Singh &amp; Smt. Kanu Garg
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
                to="/aishe"
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-[#0C1D3F] hover:bg-[#162B5B] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>View AISHE Data (C-22140)</span>
                <ArrowRight size={14} className="text-[#CAD182]" />
              </Link>
              <Link
                to="/about/naac-report"
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b5bd65] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>View IQAC / NAAC B++</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* LIGHTBOX MODAL */}
      {activeLightbox && (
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
                  {activeLightbox.title}
                </h4>
                <p className="text-xs text-slate-500">
                  {activeLightbox.category} • Item {lightboxIndex + 1} of {filteredGallery.length}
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

            <div className="relative bg-slate-950 flex items-center justify-center max-h-[70vh] overflow-auto">
              <img
                src={activeLightbox.src}
                alt={activeLightbox.title}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />

              {filteredGallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#0C1D3F] shadow-lg cursor-pointer"
                    aria-label="Previous"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredGallery.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#0C1D3F] shadow-lg cursor-pointer"
                    aria-label="Next"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3.5 bg-[#FAF9F5] text-xs sm:text-sm text-slate-700 border-t border-slate-200">
              {activeLightbox.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
