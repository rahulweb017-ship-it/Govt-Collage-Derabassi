import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  ChevronLeft,
  BookOpen,
  Laptop,
  Building2,
  Clock,
  Globe,
  ExternalLink,
  CheckCircle2,
  Users,
  Camera,
  Maximize2,
  X,
  Sparkles,
  Award,
  ArrowRight,
  BookmarkCheck,
  Search,
  Newspaper,
  Armchair,
  ShieldCheck
} from 'lucide-react';

const libraryHighlights = [
  {
    metric: '19,000+',
    label: 'Number of Books',
    detail:
      'Extensive print collection spanning textbooks, reference encyclopedias, NEP 2020 multidisciplinary readings, Punjabi literature, and competitive exam guides across all 20 departments.',
    icon: BookOpen
  },
  {
    metric: 'Journals & ONOS',
    label: 'Different Journals & E-Resources',
    detail:
      'Peer-reviewed academic journals, research periodicals, ONOS (One Nation One Subscription) portal, INFLIBNET N-LIST, NDLI, and ₹2.75 Lac PM-USHA digital journals allocation.',
    icon: Globe
  },
  {
    metric: 'Daily & Monthly',
    label: 'Magazines & Newspapers',
    detail:
      'Regular subscriptions to leading English, Punjabi, and Hindi newspapers, literary & academic magazines, current affairs digests, and employment bulletins.',
    icon: Newspaper
  },
  {
    metric: 'AC Reading Hub',
    label: 'Sitting Facilities & Study Cubicles',
    detail:
      'Air-conditioned reading hall & study hub featuring glass-partitioned individual study cubicles, spacious reading tables, laptop workstations, and ergonomic seating.',
    icon: Armchair
  }
];

const libraryFacilities = [
  {
    title: 'Air-Conditioned Reading Hall & Study Cubicles',
    description:
      'Newly upgraded glass-partitioned reading room featuring dedicated individual study cubicles, ergonomic seating, and quiet academic zones built under the PM-USHA 2025–26 Library Up-gradation grant.',
    icon: BookOpen
  },
  {
    title: 'General, Reference & Subject Book Sections',
    description:
      'Curated multi-disciplinary collections supporting Arts, Humanities, Commerce, Sciences, Computer Applications, and Postgraduate (M.Com) syllabi aligned with NEP 2020.',
    icon: BookmarkCheck
  },
  {
    title: 'E-Library & Digital Resource Access',
    description:
      'Upgraded under RUSA-1 and strengthened with ₹2.75 Lac PM-USHA digital journal allocation for seamless access to reputed academic journals, e-books, and national digital repositories.',
    icon: Globe
  },
  {
    title: 'Competitive Exam & Periodicals Corner',
    description:
      'Daily English, Punjabi, and Hindi newspapers, academic magazines, employment bulletins, and competitive exam preparation guides for career-focused learners.',
    icon: Search
  }
];

const digitalRepositories = [
  { name: 'National Digital Library of India (NDLI)', url: 'https://ndl.iitkgp.ac.in/' },
  { name: 'Shodhganga — Indian ETD Repository', url: 'https://shodhganga.inflibnet.ac.in/' },
  { name: 'INFLIBNET Centre (N-LIST & E-Resources)', url: 'https://www.inflibnet.ac.in/' },
  { name: 'SWAYAM — Free Online Courses', url: 'https://swayam.gov.in/' },
  { name: 'Swayam Prabha Educational Channels', url: 'https://www.swayamprabha.gov.in/' },
  { name: 'National Academic Depository (NAD)', url: 'https://nad.gov.in/' }
];

const libraryCommittee = [
  { name: 'Smt. Bhupinder Kaur', role: 'Library Purchase Committee' },
  { name: 'Smt. Navjot Kaur', role: 'Library Purchase Committee' },
  { name: 'Shri Anshul Bhatia', role: 'Library Purchase Committee' },
  { name: 'Dr. Nancy', role: 'Library Purchase Committee' },
  { name: 'Shri Jagmohan Singh', role: 'Library Purchase Committee' }
];

const libraryGallery = [
  {
    src: '/images/library/library-principal-book-booth.jpeg',
    title: 'Principal Smt. Vinita Rao at the Library Reading Booth',
    caption:
      'Principal Smt. Vinita Rao with Librarian Smt. Bhupinder Kaur and faculty members promoting reading culture at the "ਪੁਸਤਕਾਂ ਨਾਲ ਕਰੋ ਪਿਆਰ" (Love Books) booth in the Central Library.',
    position: 'object-[50%_20%]'
  },
  {
    src: '/images/library/library-amrita-pritam-team.jpeg',
    title: 'Amrita Pritam Memorial Library & Faculty Team',
    caption:
      'Librarian Smt. Bhupinder Kaur, faculty members, and student readers inside the Amrita Pritam Memorial Library beneath the portrait of Amrita Pritam.',
    position: 'object-center'
  },
  {
    src: '/images/library/library-reading-hall-session.jpeg',
    title: 'Central Library Main Hall & Academic Seminar',
    caption:
      'Students participating in an interactive academic session inside the spacious Central Library hall beneath the Gurmukhi motto "ਵਿੱਦਿਆ ਵੀਚਾਰੀ ਤਾਂ ਪਰਉਪਕਾਰੀ".',
    position: 'object-center'
  },
  {
    src: '/images/library/library-reading-table-study.jpeg',
    title: 'Air-Conditioned Reading Hall & Study Tables',
    caption:
      'Students engaged in quiet study, note-making, and exam preparation around the Central Library’s air-conditioned group reading tables.',
    position: 'object-center'
  },
  {
    src: '/images/library/library-books-browsing.jpeg',
    title: 'General & Languages Book Sections',
    caption:
      'Students browsing textbooks, Punjabi literature, and reference volumes from the organized wooden book stacks of the Central Library.',
    position: 'object-[50%_35%]'
  },
  {
    src: '/images/library/library-periodicals-magazines.jpeg',
    title: 'Periodicals, Magazines & Competitive Exam Corner',
    caption:
      'Dedicated display stand for current affairs magazines, competitive exam periodicals, and student reading resources in the library foyer.',
    position: 'object-[50%_35%]'
  },
  {
    src: '/images/library/library-student-lecture.jpeg',
    title: 'Student Orientation & Reference Wing',
    caption:
      'Library orientation and literary awareness programme bringing students together across disciplines inside the Reference & Reading Hall.',
    position: 'object-center'
  },
  {
    src: '/images/library/library-certificate-distribution.jpeg',
    title: 'Library Reading Competition & Certificate Distribution',
    caption:
      'Students proudly showcasing participation certificates awarded during library reading and literary competitions at Government College, Dera Bassi.',
    position: 'object-center'
  },
  {
    src: '/images/library/library-textbook-cataloging.jpeg',
    title: 'New Textbook Acquisitions & Cataloging Desk',
    caption:
      'Newly procured NEP 2020 undergraduate and postgraduate subject textbooks being accessioned and cataloged for student circulation.',
    position: 'object-center'
  },
  {
    src: '/images/library/library-student-collaboration.jpeg',
    title: 'Collaborative Study Tables & Periodical Wing',
    caption:
      'Students collaborating on course readings and designing creative reading-culture displays beside the Periodical Section.',
    position: 'object-center'
  },
  {
    src: '/images/library/library-read-board-install.jpeg',
    title: 'Student-Created "READ" Book-Cover Display',
    caption:
      'Student volunteers mounting a handmade book-cover "READ" display board above the Librarian’s office to inspire campus-wide reading.',
    position: 'object-[50%_25%]'
  },
  {
    src: '/images/rusa-pmusha/pmusha-image13.jpg',
    title: 'PM-USHA Upgraded Study Cubicles & Book Section',
    caption:
      'Modernized air-conditioned reading hall with partitioned desks and ergonomic chairs installed under PM-USHA 2025–26.',
    position: 'object-center'
  },
  {
    src: '/images/rusa-pmusha/pmusha-image14.jpg',
    title: 'Quiet Self-Study & Laptop Workstations',
    caption:
      'Faculty and students utilizing individual study carrels and digital reading spaces inside the upgraded library wing.',
    position: 'object-center'
  },
  {
    src: '/images/rusa-pmusha/pmusha-image15.jpg',
    title: 'Glass-Partitioned Reading Room Enclosure',
    caption:
      'Dedicated acoustic glass-enclosed reading zone providing a focused, distraction-free environment for exam preparation.',
    position: 'object-center'
  }
];

export default function LibraryInfrastructurePage() {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (lightboxIdx === null) return;
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((p) => (p + 1) % libraryGallery.length);
      if (e.key === 'ArrowLeft') setLightboxIdx((p) => (p - 1 + libraryGallery.length) % libraryGallery.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  const activePhoto = lightboxIdx !== null ? libraryGallery[lightboxIdx] : null;

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-800 font-sans selection:bg-[#CAD182]/30 selection:text-[#0C1D3F]">
      {/* 1. HERO BANNER (SINGLE-COLOR SOLID WHITE HEADING) */}
      <section className="relative bg-[#0C1D3F] text-white pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden border-b-4 border-[#CAD182]">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/library/library-reading-hall-session.jpeg"
            alt="Amrita Pritam Memorial Library — Government College Dera Bassi"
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
            <span className="text-[#CAD182] font-semibold">Library Infrastructure</span>
          </nav>

          {/* Infrastructure Sub-Navigation Pills */}
          <div className="flex flex-wrap gap-2 mb-7">
            <Link
              to="/infrastructure/library"
              className="inline-flex items-center gap-1.5 bg-[#CAD182] text-[#0C1D3F] px-4 py-2 rounded-xl text-xs font-black shadow-sm"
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
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl text-xs font-bold border border-white/20 transition-colors"
            >
              <Building2 size={14} />
              <span>Physical Infrastructure</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 bg-white/10 text-[#CAD182] px-3.5 py-1 rounded-full text-xs font-bold border border-white/20">
                <Sparkles size={13} />
                <span>Upgraded Under RUSA-1 &amp; PM-USHA (2025–26)</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-display">
                Amrita Pritam Memorial Library
              </h1>

              <p className="font-gurmukhi text-lg sm:text-2xl text-[#E5C07B] font-semibold">
                ਅੰਮ੍ਰਿਤਾ ਪ੍ਰੀਤਮ ਯਾਦਗਾਰੀ ਲਾਇਬ੍ਰੇਰੀ • 19,000+ ਪੁਸਤਕਾਂ ਅਤੇ ਈ-ਰਿਸੋਰਸ ਸੈਂਟਰ
              </p>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                Dedicated to the memory of renowned Punjabi litterateur Amrita Pritam, the Central Library of Government College, Dera Bassi houses over 19,000 books alongside journals, newspapers, magazines, ONOS digital resources, and an air-conditioned glass-partitioned Reading Hall &amp; Study Hub.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[
                  { value: '19,000+', label: 'Print Books & Reference' },
                  { value: 'Journals', label: 'Periodicals, ONOS & N-LIST' },
                  { value: 'AC Hall', label: 'Study Cubicles & Seating' },
                  { value: '6+ Portals', label: 'National E-Repositories' }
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
                onClick={() => setLightboxIdx(1)}
                className="bg-white rounded-3xl p-3 border-2 border-[#CAD182]/60 shadow-2xl cursor-pointer group overflow-hidden"
              >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 relative">
                  <img
                    src="/images/library/library-amrita-pritam-team.jpeg"
                    alt="Amrita Pritam Memorial Library — Government College Dera Bassi"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#0C1D3F]/90 text-[#CAD182] text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full">
                    Amrita Pritam Memorial Library
                  </div>
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-[#0C1D3F] text-xs font-bold px-3.5 py-2 rounded-full flex items-center gap-1.5 shadow-lg">
                      <Maximize2 size={14} /> View Full Photo
                    </span>
                  </div>
                </div>
                <div className="px-3 pt-3 pb-1 flex items-center justify-between text-xs text-[#0C1D3F] font-bold">
                  <span>Central Library &amp; Reading Hall</span>
                  <span className="text-[#5C6225]">19,000+ Books</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-16">
        {/* 1B. LIBRARY COLLECTION, JOURNALS, MAGAZINES & SITTING FACILITIES */}
        <section className="space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
              <Sparkles size={14} />
              <span>Library Resources &amp; Seating • Prospectus 2026–27</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
              Books, Journals, Magazines &amp; Sitting Facilities
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {libraryHighlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-lg transition-all flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-11 h-11 rounded-2xl bg-[#0C1D3F] text-[#CAD182] flex items-center justify-center shadow-sm">
                        <Icon size={20} />
                      </div>
                      <span className="text-xs font-black text-[#0C1D3F] bg-[#CAD182] px-2.5 py-1 rounded-lg">
                        {item.metric}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-[#0C1D3F] leading-snug">
                      {item.label}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 2. CORE LIBRARY FEATURES */}
        <section className="space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
              <BookOpen size={14} />
              <span>Modern Learning Spaces</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
              Key Library Facilities &amp; Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {libraryFacilities.map((fac, idx) => {
              const Icon = fac.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-lg transition-all flex items-start gap-5 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#0C1D3F] text-[#CAD182] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    <Icon size={22} />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-black text-[#0C1D3F]">{fac.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{fac.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. LIBRARY PHOTO GALLERY */}
        <section className="space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
              <Camera size={14} />
              <span>Visual Tour • {libraryGallery.length} Photos</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
              Inside Amrita Pritam Memorial Library
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {libraryGallery.map((photo, idx) => (
              <div
                key={photo.src}
                onClick={() => setLightboxIdx(idx)}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-xl transition-all cursor-pointer group flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100 relative">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className={`w-full h-full object-cover ${photo.position || 'object-center'} group-hover:scale-105 transition-transform duration-500`}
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

        {/* 4. DIGITAL E-RESOURCES & NATIONAL REPOSITORIES */}
        <section className="bg-[#0C1D3F] text-white rounded-3xl p-7 sm:p-12 shadow-xl space-y-8">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1.5 rounded-full">
              <Globe size={13} />
              <span>24×7 Open Knowledge Access</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              E-Library &amp; National Academic Repositories
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Students and faculty can access millions of e-books, theses, journals, and NPTEL/MOOC lectures directly through Government of India academic repositories.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {digitalRepositories.map((repo) => (
              <a
                key={repo.url}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/15 hover:border-[#CAD182]/70 transition-all group"
              >
                <span className="text-sm font-bold text-white group-hover:text-[#CAD182] transition-colors">
                  {repo.name}
                </span>
                <ExternalLink size={15} className="text-[#CAD182] shrink-0 ml-2" />
              </a>
            ))}
          </div>
        </section>

        {/* 5. LIBRARY TIMINGS, GUIDELINES & COMMITTEE */}
        <section className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F]">
                <ShieldCheck size={14} />
                <span>Official Prospectus Page 16 • Rules &amp; Regulations</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
                Library Rules, Regulations &amp; Timings
              </h2>
              <div className="space-y-2.5 text-sm text-slate-700">
                {[
                  'Working Hours: Open on all college working days during college timings (book issue & return hours notified by the institution).',
                  'Borrowing Limit: Each student may issue up to two (2) books at a time for a period of two weeks (14 days).',
                  'Overdue Fine: Returning books after 14 days attracts a per-book, per-day fine as per college rules (books due during summer/winter vacations may be returned when the college reopens).',
                  'Renewal Policy: An issued book may be re-issued if it is not required or reserved by another reader.',
                  'Lost Book Policy: In case a book is lost, the student must pay its current new price plus one-third (1/3) additional cost.',
                  'Reference Section: Reference books, university syllabi, journals, and magazines are available for in-library reading against deposit of the student’s Identity Card.',
                  'Mobile Phone & Silence Policy: Carrying or using mobile phones inside the Library and Reading Room is strictly prohibited; complete silence must be maintained in the study cubicles.',
                  'Library Security Refund: Library security deposit must be claimed within one (1) year of leaving the college, failing which it stands forfeited.'
                ].map((rule, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FAF9F5] border border-slate-200/80">
                    <CheckCircle2 size={16} className="text-[#5C6225] shrink-0 mt-0.5" />
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-slate-200/90 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#5C6225]">
                      Session 2026–27 • Committee #19
                    </span>
                    <h3 className="text-base font-black text-[#0C1D3F]">
                      Library Purchase Committee
                    </h3>
                  </div>
                  <Award size={20} className="text-[#5C6225]" />
                </div>

                <div className="space-y-2.5">
                  {libraryCommittee.map((m, idx) => (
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

        {/* NEXT INFRASTRUCTURE LINK */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-slate-200">
          <Link
            to="/infrastructure/physical"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0C1D3F] hover:text-[#5C6225] transition-colors"
          >
            <span>← Physical Infrastructure</span>
          </Link>
          <Link
            to="/infrastructure/it-facilities"
            className="inline-flex items-center gap-2 bg-[#0C1D3F] hover:bg-[#162B5B] text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl transition-colors"
          >
            <span>Next: IT Facilities</span>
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
                  Photo {lightboxIdx + 1} of {libraryGallery.length}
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
                onClick={() => setLightboxIdx((lightboxIdx - 1 + libraryGallery.length) % libraryGallery.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#0C1D3F] shadow-lg cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % libraryGallery.length)}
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
