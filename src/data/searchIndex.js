/**
 * Comprehensive site-wide search index for Government College, Dera Bassi (GCDB).
 * Covers all pages, programmes, departments, facilities, clubs, statutory portals, and PDFs.
 */

export const SEARCH_CATEGORIES = [
  'All',
  'Academics',
  'Departments',
  'Clubs & Cells',
  'Facilities',
  'Student Services',
  'Notices & PDFs',
  'Portals'
];

export const POPULAR_SEARCHES = [
  'Prospectus 2026-27',
  'Academic Calendar',
  'Courses Offered',
  'Library',
  'Scholarships',
  'College Committees',
  'NEP 2020',
  'RTI Officers',
  'Placement Cell',
  'NSS'
];

export const staticSearchItems = [
  // ABOUT US & GOVERNANCE
  {
    id: 'home',
    title: 'Home — Government College, Dera Bassi',
    category: 'Portals',
    href: '/',
    description: 'Official homepage of Government College, Dera Bassi (Est. 1975, NAAC B++, Affiliated to Punjabi University, Patiala).',
    keywords: 'home gcdb govt college dera bassi main page overview'
  },
  {
    id: 'about-history',
    title: 'College History (Est. 1975 — 50 Saal Bemisaal)',
    category: 'Portals',
    href: '/about/history',
    description: 'Golden Jubilee heritage and five-decade historical journey of Government College, Dera Bassi since 1975.',
    keywords: 'about us history heritage 1975 golden jubilee 50 years foundation'
  },
  {
    id: 'principal-message',
    title: "Principal's Message — Smt. Vinita Rao",
    category: 'Portals',
    href: '/about/principal-message',
    description: 'Message from Principal Smt. Vinita Rao on holistic education, academic rigor, NEP 2020, and student mentorship.',
    keywords: 'principal vinita rao message leadership desk head of institution'
  },
  {
    id: 'vision-mission',
    title: 'Vision & Mission',
    category: 'Portals',
    href: '/about/vision-mission',
    description: 'Institutional vision, mission statement, core values, and educational objectives of GCDB.',
    keywords: 'vision mission goals core values motto'
  },
  {
    id: 'college-shabad',
    title: 'College Shabad — Deh Shiva Bar Mohe Ehai',
    category: 'Portals',
    href: '/about/college-shabad',
    description: 'Official institutional Shabad in Gurmukhi, transliteration, and English meaning.',
    keywords: 'shabad prayer anthem motto deh shiva gurmukhi punjabi'
  },

  // ACADEMICS & COURSES
  {
    id: 'courses-offered',
    title: 'Courses Offered (B.A., B.Com, B.Sc., BCA, M.Com)',
    category: 'Academics',
    href: '/academics/courses-offered',
    description: 'Complete UG, PG, Honours, and JGND PSOU Certificate programmes affiliated to Punjabi University, Patiala.',
    keywords: 'courses programmes degrees ba bcom bsc non medical physical sciences computer sciences bca mcom honours ug pg admission seats'
  },
  {
    id: 'course-ba',
    title: 'B.A. / B.A. (Honours) — Bachelor of Arts',
    category: 'Academics',
    href: '/academics/courses-offered',
    description: '3/4-Year NEP 2020 UG programme across Social Sciences, Languages, Humanities, Fine Arts, Music & Home Science.',
    keywords: 'ba bachelor of arts humanities social sciences languages performing arts'
  },
  {
    id: 'course-bcom',
    title: 'B.Com & B.Com (Honours) — Regular & Self-Financing',
    category: 'Academics',
    href: '/academics/courses-offered',
    description: 'Undergraduate commerce degrees covering accounting, taxation, finance, and business management.',
    keywords: 'bcom bachelor of commerce honours accounting finance self financing'
  },
  {
    id: 'course-bsc',
    title: 'B.Sc. / B.Sc. (Honours) — Physical & Computer Sciences',
    category: 'Academics',
    href: '/academics/courses-offered',
    description: 'Science programme covering Physics, Chemistry, Mathematics, and Computer Sciences with practical lab training.',
    keywords: 'bsc bachelor of science non medical physical sciences computer sciences physics chemistry maths'
  },
  {
    id: 'course-bca',
    title: 'BCA — Bachelor of Computer Applications',
    category: 'Academics',
    href: '/academics/courses-offered',
    description: 'Professional IT and software development undergraduate programme with modern computer labs.',
    keywords: 'bca computer applications software programming it degree'
  },
  {
    id: 'course-mcom',
    title: 'M.Com — Master of Commerce (Postgraduate)',
    category: 'Academics',
    href: '/academics/courses-offered',
    description: '2-Year Postgraduate Master of Commerce degree affiliated to Punjabi University, Patiala.',
    keywords: 'mcom master of commerce pg postgraduate'
  },
  {
    id: 'departments-faculty',
    title: 'Departments & Faculty Directory (20 Departments)',
    category: 'Academics',
    href: '/academics/departments-faculty',
    description: 'Explore all 20 academic departments and faculty members across Humanities, Commerce, Sciences, and Fine Arts.',
    keywords: 'departments faculty teachers staff professors hod directory'
  },
  {
    id: 'academic-calendar',
    title: 'Academic Calendar (2026–27 & Previous Sessions)',
    category: 'Notices & PDFs',
    href: '/academics/calendar',
    description: 'Official Academic Calendar 2026–27 PDF and archive of college & Punjabi University academic calendars.',
    keywords: 'academic calendar 2026-27 2025-26 schedule semester dates holidays exams pdf'
  },
  {
    id: 'academic-calendar-pdf-26-27',
    title: 'Academic Calendar 2026–27 (Official PDF)',
    category: 'Notices & PDFs',
    href: '/images/prospectus/Acedmic/Academic-Calendar-2026-27.pdf',
    isDownload: true,
    description: 'Direct PDF download of the latest Academic Calendar for Session 2026–27.',
    keywords: 'academic calendar 2026 27 pdf download latest session'
  },
  {
    id: 'nep-guidelines',
    title: 'NEP 2020 Guidelines & Credit Framework',
    category: 'Academics',
    href: '/academics/nep-guidelines',
    description: 'National Education Policy 2020 multidisciplinary structure, Major/Minor, AEC, SEC, VAC, MDC, and exit options.',
    keywords: 'nep 2020 guidelines credit framework major minor aec sec vac mdc multidisciplinary 4 year honours'
  },
  {
    id: 'college-committees',
    title: 'College Committees (Session 2026–27 Duty Roster)',
    category: 'Academics',
    href: '/academics/college-committees',
    description: 'Complete list of institutional committees, conveners, and faculty members for Session 2026–27.',
    keywords: 'college committees annual duty roster conveners members iic library admission discipline'
  },
  {
    id: 'prospectus-page',
    title: 'College Prospectus (2026–27 & Archive)',
    category: 'Notices & PDFs',
    href: '/prospectus',
    description: 'Download official GCDB Prospectus 2026–27 and earlier session prospectuses with fee & admission details.',
    keywords: 'prospectus 2026-27 brochure admission handbook fee structure pdf download'
  },

  // 20 DEPARTMENTS
  ...[
    { name: 'Department of Punjabi', kw: 'punjabi literature language gurmukhi' },
    { name: 'Department of English', kw: 'english literature communication language' },
    { name: 'Department of Hindi', kw: 'hindi sahitya language' },
    { name: 'Department of History', kw: 'history social sciences' },
    { name: 'Department of Economics', kw: 'economics finance social sciences' },
    { name: 'Department of Political Science', kw: 'political science civics governance' },
    { name: 'Department of Sociology', kw: 'sociology society social sciences' },
    { name: 'Department of Public Administration', kw: 'public administration governance' },
    { name: 'Department of Geography', kw: 'geography maps lab cartography' },
    { name: 'Department of Commerce', kw: 'commerce bcom mcom accounting' },
    { name: 'Department of Commerce Honours', kw: 'commerce honours bcom hons' },
    { name: 'Department of Physics', kw: 'physics science lab bsc' },
    { name: 'Department of Chemistry', kw: 'chemistry science lab bsc' },
    { name: 'Department of Mathematics', kw: 'mathematics maths bsc ba' },
    { name: 'Department of Computer Science', kw: 'computer science programming labs' },
    { name: 'Department of Computer Application', kw: 'computer application bca it software' },
    { name: 'Department of Fine Arts', kw: 'fine arts painting studio drawing' },
    { name: 'Department of Music (Vocal)', kw: 'music vocal singing performing arts' },
    { name: 'Department of Physical Education', kw: 'physical education sports gym athletics' },
    { name: 'Department of Home Science', kw: 'home science nutrition culinary textile lab' }
  ].map((dept, i) => ({
    id: `dept-${i}`,
    title: dept.name,
    category: 'Departments',
    href: '/academics/departments-faculty',
    description: `Explore faculty, courses, and academic highlights of the ${dept.name} at Government College, Dera Bassi.`,
    keywords: `${dept.name.toLowerCase()} ${dept.kw} department faculty`
  })),

  // STUDENT SERVICES
  {
    id: 'admission-rules',
    title: 'Admission Rules & Eligibility Guidelines',
    category: 'Student Services',
    href: '/students/admission-rules',
    description: 'Centralized Punjab Higher Education admission rules, eligibility criteria, required documents, and attendance norms.',
    keywords: 'admission rules eligibility documents apply form fee attendance discipline'
  },
  {
    id: 'scholarships',
    title: 'Scholarships & Financial Aid Schemes',
    category: 'Student Services',
    href: '/scholarships',
    description: 'Post-Matric SC/ST/OBC/Minority scholarships, Dr. Ambedkar portal, NSP, and state merit fee concessions.',
    keywords: 'scholarships financial aid sc st obc minority post matric nsp ambedkar portal fee concession'
  },
  {
    id: 'placement-cell',
    title: 'Career Guidance & Placement Cell',
    category: 'Student Services',
    href: '/placement',
    description: 'Campus recruitment drives, job fairs, skill development workshops, and career counseling at GCDB.',
    keywords: 'placement cell jobs career guidance recruitment companies rozgar mela internships'
  },
  {
    id: 'alumni',
    title: 'GCDB Alumni Pride & Association',
    category: 'Student Services',
    href: '/students/alumni',
    description: 'Notable alumni achievements across civil services, judiciary, corporate, healthcare, and alumni registration.',
    keywords: 'alumni pride gcdb former students network meet association'
  },
  {
    id: 'anti-ragging',
    title: 'Anti-Ragging & Internal Complaints Cell (ICC)',
    category: 'Student Services',
    href: '/students/anti-ragging',
    description: 'Zero-tolerance anti-ragging policy, UGC helpline, sexual harassment prevention, and grievance redressal committee.',
    keywords: 'anti ragging icc sexual harassment grievance redressal helpline safety complaint'
  },

  // INFRASTRUCTURE & FACILITIES
  {
    id: 'library',
    title: 'Amrita Pritam Memorial Library (19,000+ Books)',
    category: 'Facilities',
    href: '/infrastructure/library',
    description: 'Central Library with 19,000+ books, journals, magazines, ONOS, N-LIST, NDLI, AC study cubicles & photo tour.',
    keywords: 'library amrita pritam books journals magazines newspapers onos inflibnet ndli reading hall study cubicles bhupinder kaur'
  },
  {
    id: 'it-facilities',
    title: 'IT Facilities & Fully Wi-Fi Enabled Campus',
    category: 'Facilities',
    href: '/infrastructure/it-facilities',
    description: 'Campus-wide Wi-Fi connectivity, modern computer labs, smart classrooms, broadband, and digital learning portals.',
    keywords: 'it facilities wifi wi-fi computer lab internet smart classrooms ict digital campus'
  },
  {
    id: 'physical-infra',
    title: 'Physical Infrastructure, Labs & 495-Seat Auditorium',
    category: 'Facilities',
    href: '/infrastructure/physical',
    description: '15-acre green campus with Science, Home Science, Geography, Music & Fine Arts labs, 495-seat Auditorium, Gym & Sports ground.',
    keywords: 'physical infrastructure campus building labs physics chemistry home science geography music fine arts auditorium student centre gym sports canteen'
  },

  // EXTRA-CURRICULAR CLUBS & CELLS
  {
    id: 'nss',
    title: 'NSS — National Service Scheme (2 Units, 200 Volunteers)',
    category: 'Clubs & Cells',
    href: '/extra-curricular/nss',
    description: 'Education Through Service ("NOT ME, BUT YOU") — NSS camps, blood donation, community drives & merit certificates.',
    keywords: 'nss national service scheme volunteers mohnish arya ravinder singh shakuntla community service camp'
  },
  {
    id: 'ncc',
    title: 'NCC — National Cadet Corps (3 PB BN NCC)',
    category: 'Clubs & Cells',
    href: '/ncc',
    description: 'Unity and Discipline — NCC parades, B & C certificate training, annual camps, and defence career preparation.',
    keywords: 'ncc national cadet corps army parade drill b certificate c certificate defence'
  },
  {
    id: 'sveep',
    title: 'SVEEP — Systematic Voters’ Education & Electoral Literacy',
    category: 'Clubs & Cells',
    href: '/extra-curricular/sveep',
    description: 'Electoral literacy club, Form 6 voter registration, ECI portals — Dr. Prabhjot Kaur (Convenor) & Shri Sunil Kumar.',
    keywords: 'sveep voter registration election eci form 6 electoral literacy prabhjot kaur sunil kumar'
  },
  {
    id: 'youth-club',
    title: 'Youth Club & Punjabi University Youth Festival',
    category: 'Clubs & Cells',
    href: '/extra-curricular/youth-club',
    description: 'Youth leadership, cultural events, Golden Hat-Trick Mime Champions, Zonal & Inter-Zonal Youth Festival honours.',
    keywords: 'youth club youth festival cultural mime bhangra giddha theatre fine arts avtar singh punjabi university'
  },
  {
    id: 'eco-club',
    title: 'The Eco Club — Environment & Sustainability',
    category: 'Clubs & Cells',
    href: '/extra-curricular/eco-club',
    description: 'Tree plantation drives, plastic-free campus, rainwater harvesting, and environmental education & awareness.',
    keywords: 'eco club environment tree plantation green campus sustainability plastic free'
  },
  {
    id: 'iic-cell',
    title: 'IIC Cell — Institutional Innovation Council (MoE)',
    category: 'Clubs & Cells',
    href: '/extra-curricular/iic-cell',
    description: 'Ministry of Education IIC promoting student startups, ideation, IPR workshops — Dr. Prabhjot Kaur, Smt. Kanu Garg, Shri Anshul Bhatia.',
    keywords: 'iic institutional innovation council startup entrepreneurship ipr prabhjot kaur kanu garg anshul bhatia'
  },
  {
    id: 'rd-cell',
    title: 'R&D Cell — Research & Development',
    category: 'Clubs & Cells',
    href: '/extra-curricular/rd-cell',
    description: 'Faculty and student research promotion, academic publications, seminars, ONOS & Shodhganga research access.',
    keywords: 'rd cell research development publications journals seminars projects shodhganga'
  },
  {
    id: 'legal-literacy',
    title: 'Legal Literacy Club',
    category: 'Clubs & Cells',
    href: '/extra-curricular/legal-literacy-club',
    description: 'Constitutional rights, fundamental duties, legal awareness workshops, and NALSA/DLSA outreach programmes.',
    keywords: 'legal literacy club law constitution rights nalsa dlsa awareness'
  },
  {
    id: 'red-ribbon',
    title: 'Red Ribbon Club',
    category: 'Clubs & Cells',
    href: '/extra-curricular/red-ribbon-club',
    description: 'Youth health advocacy, voluntary blood donation camps, HIV/AIDS awareness, and community wellness initiatives.',
    keywords: 'red ribbon club blood donation health awareness hiv aids red cross'
  },
  {
    id: 'yudh-nashian',
    title: 'Yudh Nashian Virudh — Anti-Drug Campaign',
    category: 'Clubs & Cells',
    href: '/extra-curricular/yudh-nashian-virudh',
    description: 'Punjab Government anti-drug awareness rallies, youth pledges, seminars, and drug-free campus mission.',
    keywords: 'yudh nashian virudh anti drug nasha mukti buddy programme awareness'
  },

  // STATUTORY, ACCREDITATION & GALLERY
  {
    id: 'iqac-naac',
    title: 'IQAC & NAAC Accreditation (Grade B++, Cycle 3)',
    category: 'Portals',
    href: '/about/naac-report',
    description: 'NAAC Grade B++ (2024) certificate, SSR, AQAR reports, IIQA, and Internal Quality Assurance Cell records.',
    keywords: 'iqac naac accreditation grade b++ ssr aqar peer team quality assurance'
  },
  {
    id: 'rusa-pmusha',
    title: 'RUSA & PM-USHA Infrastructure Grants',
    category: 'Portals',
    href: '/rusa-pm-usha',
    description: 'Centrally sponsored RUSA-1 & PM-USHA (2025–26) campus renovation, library upgradation & digital grants.',
    keywords: 'rusa pm-usha pmusha grant renovation funds infrastructure upgrade'
  },
  {
    id: 'aishe',
    title: 'AISHE — All India Survey on Higher Education (C-22140)',
    category: 'Portals',
    href: '/aishe',
    description: 'Official AISHE institutional code C-22140 certificates and higher education survey compliance records.',
    keywords: 'aishe c-22140 survey certificate higher education ministry'
  },
  {
    id: 'rti',
    title: 'RTI — Right to Information (PIO, APIO & FAA Officers)',
    category: 'Portals',
    href: '/rti',
    description: 'Statutory RTI disclosures: PIO Vice Principal Mrs. Savita Gupta, APIO Mr. Parveen Chandar, FAA The Principal.',
    keywords: 'rti right to information pio apio faa savita gupta parveen chandar principal public information officer'
  },
  {
    id: 'photo-gallery',
    title: 'Photo Gallery — Campus Moments & Events',
    category: 'Portals',
    href: '/gallery',
    description: 'Curated photo archive of GCDB campus life, convocation, sports, festivals, labs, and institutional milestones.',
    keywords: 'photo gallery images pictures campus events moments'
  },
  {
    id: 'news-gallery',
    title: 'News Gallery — Press & Media Clippings',
    category: 'Portals',
    href: '/gallery/news',
    description: 'Newspaper reports and regional press coverage highlighting GCDB students, faculty, and achievements.',
    keywords: 'news gallery press media newspaper clippings reports'
  },
  {
    id: 'contact',
    title: 'Contact Us — Address, Phone & Official Emails',
    category: 'Portals',
    href: '/#contact',
    description: 'Reach Government College, Dera Bassi (SAS Nagar, Mohali, Punjab) — phone numbers, email & location map.',
    keywords: 'contact us address phone email location map dera bassi mohali helpline'
  },

  // OFFICIAL UNIVERSITY & EXTERNAL PORTALS
  {
    id: 'portal-admission',
    title: 'Punjab Govt. Online Admission Portal',
    category: 'Portals',
    href: 'https://admission.punjab.gov.in',
    isExternal: true,
    description: 'Official centralized admission portal of the Department of Higher Education, Punjab.',
    keywords: 'online admission apply punjab government portal registration'
  },
  {
    id: 'portal-syllabus-pup',
    title: 'Latest Syllabus — Punjabi University, Patiala',
    category: 'Academics',
    href: 'https://punjabiuniversity.ac.in/indexSyllabi.aspx',
    isExternal: true,
    description: 'Official Punjabi University, Patiala syllabi portal for all UG & PG courses.',
    keywords: 'syllabus syllabi punjabi university patiala curriculum subjects'
  },
  {
    id: 'portal-datesheet',
    title: 'Examination Date Sheets (Punjabi University)',
    category: 'Portals',
    href: 'https://ds19.pupexamination.ac.in/uploaddatesheet/view-datesheet.php',
    isExternal: true,
    description: 'Check official semester examination date sheets on the Punjabi University Examination portal.',
    keywords: 'date sheet exam timetable examination schedule punjabi university'
  },
  {
    id: 'portal-results',
    title: 'University Examination Results',
    category: 'Portals',
    href: 'https://results.pupexamination.ac.in/t8/results/results.php',
    isExternal: true,
    description: 'Check official Punjabi University semester exam results online.',
    keywords: 'results exam result marksheet grades punjabi university'
  },
  {
    id: 'portal-admit-card',
    title: 'Examination Form & Admit Card Download',
    category: 'Portals',
    href: 'https://pupexamination.ac.in/Login.aspx?Type=PRINTFORM',
    isExternal: true,
    description: 'Download roll number slip / admit card and submit examination forms.',
    keywords: 'admit card roll number slip exam form download'
  }
];
