import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  ChevronLeft,
  BookOpen,
  Laptop,
  Building2,
  FlaskConical,
  Trophy,
  Sun,
  Coffee,
  Landmark,
  Camera,
  Maximize2,
  X,
  Users,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  MapPin,
  Droplets,
  Music,
  Palette,
  Globe,
  Monitor,
  Utensils
} from 'lucide-react';

const physicalZones = [
  {
    number: '01',
    title: 'Academic & Administrative Blocks',
    description:
      'Red-brick heritage Administrative Block, dedicated Science & Arts wings, and the RUSA-1 newly constructed Ground Floor of the Academic / Commerce Block serving over 1,500 learners across 20 departments.',
    icon: Building2
  },
  {
    number: '02',
    title: 'Specialized Departmental Laboratories',
    description:
      'Well-equipped Physics, Chemistry, Home Science, Fine Arts, Geography, Music Vocal, Physical Education, and Computer Laboratories continuously renovated under RUSA-1 and PM-USHA grants.',
    icon: FlaskConical
  },
  {
    number: '03',
    title: 'Sports Complex, 400m Track & Gymnasiums',
    description:
      'Expansive stadium with a 400-meter athletic track, Indoor Gymnasium (Boys & Girls), Open Gymnasium, Girls Gym (RUSA Equity), and upcoming Basketball, Badminton & Cricket Pitch upgradation (PM-USHA).',
    icon: Trophy
  },
  {
    number: '04',
    title: 'Upcoming 495-Seat College Auditorium',
    description:
      'Flagship ₹3.42 Crore PM-USHA infrastructure construction spanning 9,799.68 sq. ft. (420 Ground Level + 75 Balcony seats) designed by the Department of Architecture, Punjab.',
    icon: Landmark
  },
  {
    number: '05',
    title: 'Green Energy, Water & Electrical Systems',
    description:
      '25KW Rooftop Solar Power Plant (PEDA), 5 solar campus lights, Rainwater Harvesting System, newly upgraded heavy-duty Electrical Control Panel (₹13.11L), Sewerage System (₹19.18L), LED Flood Lights, and 80 KVA Silent Generator.',
    icon: Sun
  },
  {
    number: '06',
    title: 'Student Amenities & Welfare Spaces',
    description:
      'Student Center / Recreation Hall, Girls Common Room with vitrified flooring and sanitary vending/incinerator units, College Canteen & Juice Bar, RO Drinking Water Stations, and Medical Aid.',
    icon: Coffee
  }
];

const departmentalLabs = [
  {
    name: 'Home Science Lab',
    badge: 'PM-USHA Upgraded',
    highlights: ['Practical Culinary & Nutrition Counters', 'Textiles, Clothing & Home Management', 'Tiled Workstations & Modern Appliances'],
    description:
      'Modernized laboratory supporting hands-on training in food science, nutrition & dietetics (NEP VAC), textiles, and family resource management.',
    icon: Utensils
  },
  {
    name: 'Geography Lab',
    badge: 'Spatial & Mapping Wing',
    highlights: ['Cartography & Surveying Instruments', 'Topographic Maps, Atlases & Globes', 'Weather & Geomorphology Models'],
    description:
      'Dedicated departmental laboratory enabling practical map analysis, field surveying, weather observation, and geographic research for UG learners.',
    icon: Globe
  },
  {
    name: 'Music Room',
    badge: 'Vocal & Instrumental',
    highlights: ['Harmonium, Tabla & Tanpura Setup', 'Classical & Punjabi Folk Rehearsals', 'Youth Festival Performance Training'],
    description:
      'Dedicated acoustic Music Room nurturing vocal and instrumental talent for university syllabi, Saraswati Vandana, and Punjabi University Youth Festivals.',
    icon: Music
  },
  {
    name: 'Fine Arts Studio',
    badge: 'RUSA-1 Renovated',
    highlights: ['Drawing, Painting & Easel Workstations', 'Clay Modeling, Sculpture & Folk Crafts', 'Exhibition & Creative Display Area'],
    description:
      'Spacious, naturally lit creative studio equipped for sketching, canvas painting, poster making, Phulkari/traditional heritage crafts, and student art displays.',
    icon: Palette
  },
  {
    name: 'Physics & Chemistry Labs',
    badge: 'Science Wing',
    highlights: ['Optical, Electrical & Mechanics Apparatus', 'Chemical Analysis & Titration Benches', 'Safe Ventilation & Lab Storage'],
    description:
      'Well-equipped undergraduate science laboratories providing practical experimental learning for B.Sc. (Non-Medical / Honours) students.',
    icon: FlaskConical
  },
  {
    name: 'Computer Science & IT Labs',
    badge: 'ICT Upgraded',
    highlights: ['Modern Desktop Workstations & Printers', 'Programming, Tally & Web Dev Software', 'High-Speed LAN & Wi-Fi Connectivity'],
    description:
      'Air-conditioned computer laboratories upgraded under RUSA-1 and PM-USHA serving BCA, B.Sc. (CS/IT), B.Com, and B.A. Computer Application students.',
    icon: Monitor
  }
];

const buildingCommittee = [
  { name: 'Smt. Salony', role: 'Convener — Building & Electricity Committee' },
  { name: 'Dr. Harvinder Kaur', role: 'Co-Convener — Building & Electricity Committee' },
  { name: 'Shri Mohnish Arya', role: 'Member' },
  { name: 'Dr. Gurmeet Singh', role: 'Member' },
  { name: 'Shri Baljinder Singh', role: 'Member' },
  { name: 'Shri Ravinderjeet', role: 'Member' },
  { name: 'Shri Joginder Singh (L.A.)', role: 'Member' },
  { name: 'Shri Parveen Kumar (L.A.)', role: 'Member' }
];

const campusGallery = [
  {
    src: '/images/rusa-pmusha/rusa-image3.jpg',
    title: 'Administrative Block & Manicured Central Lawn',
    caption: 'Iconic red-brick Administrative Block (ਪ੍ਰਬੰਧਕੀ ਬਲਾਕ), spiral ramp, and serene Buddha garden on our 15-acre green campus.'
  },
  {
    src: '/images/rusa-pmusha/rusa-image8.jpg',
    title: '25KW Rooftop Solar Power Plant (PEDA)',
    caption: 'Clean renewable solar energy installation reducing campus carbon footprint under RUSA-1.'
  },
  {
    src: '/images/rusa-pmusha/rusa-image5.jpg',
    title: 'Renovated Fine Arts & Academic Studio',
    caption: 'Spacious ventilated studio and laboratories upgraded for practical and creative excellence.'
  },
  {
    src: '/images/rusa-pmusha/pmusha-image21.jpg',
    title: 'Modernized Home Science Laboratory',
    caption: 'Tiled workstations, practical counters, and equipment supporting hands-on Home Science training.'
  },
  {
    src: '/images/rusa-pmusha/pmusha-image10.jpg',
    title: 'Upgraded Main Electrical Control Panel',
    caption: 'Newly installed safety-compliant electrical panel and campus wiring completed via Punjab PWD under PM-USHA.'
  },
  {
    src: '/images/rusa-pmusha/pmusha-image6.jpg',
    title: 'Green Lawns & Proposed 495-Seat Auditorium Site',
    caption: 'Expansive green campus parcel earmarked for the ₹3.42 Crore PM-USHA College Auditorium.'
  }
];

export default function PhysicalInfrastructurePage() {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (lightboxIdx === null) return;
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((p) => (p + 1) % campusGallery.length);
      if (e.key === 'ArrowLeft') setLightboxIdx((p) => (p - 1 + campusGallery.length) % campusGallery.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  const activePhoto = lightboxIdx !== null ? campusGallery[lightboxIdx] : null;

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-800 font-sans selection:bg-[#CAD182]/30 selection:text-[#0C1D3F]">
      {/* 1. HERO BANNER (SINGLE-COLOR SOLID WHITE HEADING) */}
      <section className="relative bg-[#0C1D3F] text-white pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden border-b-4 border-[#CAD182]">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/rusa-pmusha/rusa-image3.jpg"
            alt="Government College Dera Bassi 15-Acre Green Campus"
            className="w-full h-full object-cover object-center scale-105 filter brightness-30 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C1D3F]/95 via-[#0C1D3F]/90 to-[#0C1D3F]/80 backdrop-blur-[1px]" />
          <div className="absolute inset-0 bg-phulkari-pattern opacity-10 pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 mb-6 font-medium">
            <Link to="/" className="flex items-center gap-1 hover:text-[#CAD182] transition-colors">
              <Home size={15} />
              <span>Home</span>
            </Link>
            <ChevronRight size={14} className="text-slate-400" />
            <span className="text-slate-300">Infrastructure</span>
            <ChevronRight size={14} className="text-slate-400" />
            <span className="text-[#CAD182] font-semibold">Physical Infrastructure</span>
          </nav>

          {/* Infrastructure Sub-Navigation Pills */}
          <div className="flex flex-wrap gap-2 mb-7">
            <Link
              to="/infrastructure/library"
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl text-xs font-bold border border-white/20 transition-colors"
            >
              <BookOpen size={14} />
              <span>Library Infrastructure</span>
            </Link>
            <Link
              to="/infrastructure/it-facilities"
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl text-xs font-bold border border-white/20 transition-colors"
            >
              <Laptop size={14} />
              <span>IT Facilities</span>
            </Link>
            <Link
              to="/infrastructure/physical"
              className="inline-flex items-center gap-1.5 bg-[#CAD182] text-[#0C1D3F] px-4 py-2 rounded-xl text-xs font-black shadow-sm"
            >
              <Building2 size={14} />
              <span>Physical Infrastructure</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 bg-white/10 text-[#CAD182] px-3.5 py-1 rounded-full text-xs font-bold border border-white/20">
                <MapPin size={13} />
                <span>15.0 Acres Eco-Friendly Campus • Est. 1975</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-display">
                Physical Infrastructure
              </h1>

              <p className="font-gurmukhi text-lg sm:text-2xl text-[#E5C07B] font-semibold">
                ਭੌਤਿਕ ਬੁਨਿਆਦੀ ਢਾਂਚਾ • 15 ਏਕੜ ਹਰਿਆ-ਭਰਿਆ ਕੈਂਪਸ, ਡੇਰਾ ਬੱਸੀ
              </p>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                Spread across 15 manicured green acres in Dera Bassi (SAS Nagar), Government College combines timeless red-brick academic architecture with modern laboratories, a 400m athletic stadium, renewable solar energy, and the upcoming 495-seat PM-USHA Auditorium.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[
                  { value: '15 Acres', label: 'Green Campus Land' },
                  { value: '20 Depts', label: 'Classrooms & Labs' },
                  { value: '495 Seats', label: 'New Auditorium Plan' },
                  { value: '25 KW', label: 'Rooftop Solar Power' }
                ].map((stat, idx) => (
                  <div key={idx} className="p-3 rounded-2xl bg-white/10 border border-white/15">
                    <div className="text-base sm:text-lg font-black text-[#CAD182]">{stat.value}</div>
                    <div className="text-[11px] text-slate-200 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                onClick={() => setLightboxIdx(0)}
                className="bg-white rounded-3xl p-3 border-2 border-[#CAD182]/60 shadow-2xl cursor-pointer group overflow-hidden"
              >
                <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 relative">
                  <img
                    src="/images/rusa-pmusha/rusa-image3.jpg"
                    alt="Administrative Block and Central Lawn"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#0C1D3F]/90 text-[#CAD182] text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full">
                    15-Acre Heritage Campus
                  </div>
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-[#0C1D3F] text-xs font-bold px-3.5 py-2 rounded-full flex items-center gap-1.5 shadow-lg">
                      <Maximize2 size={14} /> View Campus Gallery
                    </span>
                  </div>
                </div>
                <div className="px-3 pt-3 pb-1 flex items-center justify-between text-xs text-[#0C1D3F] font-bold">
                  <span>Administrative Block &amp; Lush Central Lawns</span>
                  <span className="text-[#5C6225]">Est. 1975</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-16">
        {/* 2. SIX CAMPUS INFRASTRUCTURE ZONES */}
        <section className="space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
              <Sparkles size={14} />
              <span>Holistic Campus Facilities</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
              Campus Buildings, Labs, Sports &amp; Utilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {physicalZones.map((zone) => {
              const Icon = zone.icon;
              return (
                <div
                  key={zone.number}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-lg transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-[#0C1D3F] text-[#CAD182] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                        <Icon size={22} />
                      </div>
                      <span className="text-xs font-black text-[#5C6225] bg-[#F7F8F0] border border-[#D6DC9F] px-3 py-1 rounded-full">
                        Zone {zone.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-[#0C1D3F] mb-2 leading-snug">
                      {zone.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{zone.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 2B. DEPARTMENTAL LABORATORIES & CREATIVE STUDIOS */}
        <section id="campus-labs" className="space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
              <FlaskConical size={14} />
              <span>Practical &amp; Creative Learning Spaces</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
              Departmental Laboratories, Music Room &amp; Fine Arts Studio
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Hands-on academic laboratories and dedicated artistic spaces supporting experiential NEP 2020 education across Sciences, Humanities, Performing Arts, and Computing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departmentalLabs.map((lab, idx) => {
              const Icon = lab.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-11 h-11 rounded-2xl bg-[#0C1D3F] text-[#CAD182] flex items-center justify-center shadow-sm">
                        <Icon size={20} />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] border border-[#D6DC9F] px-2.5 py-1 rounded-full">
                        {lab.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-[#0C1D3F]">{lab.name}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{lab.description}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-1.5">
                    {lab.highlights.map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                        <CheckCircle2 size={13} className="text-[#5C6225] shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 2C. NEW AUDITORIUM & STUDENT CENTRE SPOTLIGHT */}
        <section id="auditorium-student-centre" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* New Auditorium Details */}
          <div className="bg-[#0C1D3F] text-white rounded-3xl p-7 sm:p-9 shadow-xl border border-[#CAD182]/40 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 bg-[#CAD182] text-[#0C1D3F] px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                  <Landmark size={13} />
                  <span>New Flagship Facility • PM-USHA</span>
                </span>
                <span className="text-xs font-bold text-slate-200 bg-white/10 px-3 py-1 rounded-full border border-white/15">
                  ₹3.42 Crore Project
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                New 495-Seat College Auditorium
              </h3>
              <p className="font-gurmukhi text-base text-[#E5C07B] font-semibold">
                ਨਵਾਂ ਆਧੁਨਿਕ ਆਡੀਟੋਰੀਅਮ (495 ਸੀਟਾਂ) • ਪੀ.ਐਮ.-ਊਸ਼ਾ ਗ੍ਰਾਂਟ ਅਧੀਨ
              </p>

              <p className="text-sm text-slate-200 leading-relaxed">
                Designed by the Department of Architecture, Punjab, the new multipurpose College Auditorium spans <strong>9,799.68 sq. ft.</strong> and will host convocations, national seminars, inter-college Youth Festivals, theatrical performances, and institutional ceremonies.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                {[
                  { value: '495', label: 'Total Seating' },
                  { value: '420 + 75', label: 'Ground + Balcony' },
                  { value: '9,800 sq ft', label: 'Built-Up Area' }
                ].map((s, i) => (
                  <div key={i} className="bg-white/10 border border-white/15 rounded-xl p-3 text-center">
                    <div className="text-base sm:text-lg font-black text-[#CAD182]">{s.value}</div>
                    <div className="text-[11px] text-slate-200">{s.label}</div>
                  </div>
                ))}
              </div>

              <ul className="space-y-2 pt-1 text-xs sm:text-sm text-slate-200">
                {[
                  'Modern performance stage with acoustic panelling, lighting & audio-visual systems.',
                  'Dedicated artist green rooms, VIP lounge, entrance foyer & barrier-free access.',
                  'Approved architectural blueprint under PM-USHA New Construction Grant (₹3.42 Cr).'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#CAD182] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <Link
                to="/rusa-pm-usha"
                className="inline-flex items-center gap-2 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] text-xs font-black px-5 py-3 rounded-xl transition-colors"
              >
                <span>View Auditorium Blueprints &amp; Progress</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Student Centre Details */}
          <div className="bg-white rounded-3xl p-7 sm:p-9 border-2 border-[#D6DC9F] shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 bg-[#F7F8F0] text-[#5C6225] border border-[#D6DC9F] px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                  <Coffee size={13} />
                  <span>Student Welfare Hub • Prospectus p. 20</span>
                </span>
                <span className="text-xs font-bold text-[#0C1D3F] bg-slate-100 px-3 py-1 rounded-full">
                  Recreation &amp; Canteen
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] leading-tight">
                Student Centre &amp; Canteen Complex
              </h3>
              <p className="font-gurmukhi text-base text-[#5C6225] font-bold">
                ਸਟੂਡੈਂਟ ਸੈਂਟਰ ਅਤੇ ਕੈਂਟੀਨ • ਵਿਦਿਆਰਥੀ ਸਹਿਯੋਗ ਅਤੇ ਰਚਨਾਤਮਕ ਕੇਂਦਰ
              </p>

              <p className="text-sm text-slate-600 leading-relaxed">
                The College Student Centre and Canteen serve as the vibrant social heart of the campus—offering comfortable spaces for student relaxation, peer interaction, collaborative discussions, creative club activities, and nutritious refreshments in a clean, monitored environment.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {[
                  { title: 'Hygienic Canteen & Juice Bar', desc: 'Fresh, affordable meals & refreshments regulated by the College Canteen Committee (#22).' },
                  { title: 'Student Interaction Hub', desc: 'Open seating and recreation zone for discussions, peer learning & society meetings.' },
                  { title: 'Girls Common Room', desc: 'Dedicated vitrified-floor common room equipped with sanitary vending & incinerator units.' },
                  { title: 'RO Water & CCTV Safety', desc: 'Automatic RO drinking water stations and 24×7 IP CCTV surveillance coverage.' }
                ].map((feat, i) => (
                  <div key={i} className="bg-[#FAF9F5] border border-slate-200 rounded-2xl p-3.5 space-y-1">
                    <div className="text-xs font-black text-[#0C1D3F]">{feat.title}</div>
                    <div className="text-[11px] text-slate-600 leading-relaxed">{feat.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold text-[#5C6225]">Managed under Campus Welfare &amp; Canteen Committee</span>
              <span className="font-bold text-[#0C1D3F]">15-Acre Campus</span>
            </div>
          </div>
        </section>

        {/* 3. CAMPUS PHOTO TOUR */}
        <section className="space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
              <Camera size={14} />
              <span>Campus Visual Tour</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
              Physical Infrastructure Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {campusGallery.map((photo, idx) => (
              <div
                key={photo.src}
                onClick={() => setLightboxIdx(idx)}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-xl transition-all cursor-pointer group flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-[#0C1D3F] text-xs font-bold px-3.5 py-2 rounded-full flex items-center gap-1.5 shadow-lg">
                      <Maximize2 size={13} /> View Full Photo
                    </span>
                  </div>
                </div>
                <div className="p-5 space-y-1.5">
                  <h3 className="text-base font-black text-[#0C1D3F] leading-snug">{photo.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{photo.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. GREEN SUSTAINABILITY & BUILDING COMMITTEE */}
        <section className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F]">
                <Droplets size={14} />
                <span>Green &amp; Safe Campus Highlights</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
                Sustainable, Barrier-Free &amp; Student-First
              </h2>
              <div className="space-y-2.5 text-sm text-slate-700">
                {[
                  '25KW PEDA Rooftop Solar Power Plant & 5 Solar Street Lights powering clean campus operations.',
                  'Dedicated Rainwater Harvesting System constructed under RUSA-1 for groundwater recharge.',
                  'AQUAFRESH Automatic Water Purification Systems & RO Drinking Water Coolers across blocks.',
                  'Upgraded Sewerage Network & Heavy-Duty Electrical Panel completed through Punjab PWD.',
                  'LED Campus Flood Lights, Fire Extinguishers & 24×7 IP CCTV ensuring student safety.'
                ].map((point, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FAF9F5] border border-slate-200/80">
                    <CheckCircle2 size={16} className="text-[#5C6225] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
              <div className="pt-1">
                <Link
                  to="/rusa-pm-usha"
                  className="inline-flex items-center gap-2 bg-[#0C1D3F] hover:bg-[#162B5B] text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl transition-colors"
                >
                  <span>Inspect Auditorium Blueprints &amp; PM-USHA Grants</span>
                  <ArrowRight size={15} className="text-[#CAD182]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-slate-200/90 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#5C6225]">
                      Session 2026–27 • Committee #36
                    </span>
                    <h3 className="text-base font-black text-[#0C1D3F]">
                      Building &amp; Electricity Committee
                    </h3>
                  </div>
                  <Users size={20} className="text-[#5C6225]" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {buildingCommittee.map((m, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200/80"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#0C1D3F] text-[#CAD182] text-xs font-black flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold text-[#0C1D3F] truncate">{m.name}</div>
                        <div className="text-[10px] text-slate-500 truncate">{m.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NEXT INFRASTRUCTURE LINK */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-slate-200">
          <Link
            to="/infrastructure/it-facilities"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0C1D3F] hover:text-[#5C6225] transition-colors"
          >
            <span>← IT Facilities</span>
          </Link>
          <Link
            to="/infrastructure/library"
            className="inline-flex items-center gap-2 bg-[#0C1D3F] hover:bg-[#162B5B] text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl transition-colors"
          >
            <span>Explore Library Infrastructure</span>
            <ArrowRight size={15} className="text-[#CAD182]" />
          </Link>
        </div>
      </div>

      {/* LIGHTBOX MODAL */}
      {activePhoto && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-slate-950/92 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-hidden shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200">
              <div>
                <h4 className="text-sm sm:text-base font-black text-[#0C1D3F]">{activePhoto.title}</h4>
                <p className="text-xs text-slate-500">
                  Photo {lightboxIdx + 1} of {campusGallery.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <div className="relative bg-slate-950 flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx - 1 + campusGallery.length) % campusGallery.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#0C1D3F] shadow-lg cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % campusGallery.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#0C1D3F] shadow-lg cursor-pointer"
              >
                <ChevronRight size={20} />
              </button>
            </div>
            <div className="px-5 py-3.5 bg-[#FAF9F5] text-xs sm:text-sm text-slate-700 border-t border-slate-200">
              {activePhoto.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
