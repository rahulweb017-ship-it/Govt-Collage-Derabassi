/**
 * Initial Seed Data for Government College Dera Bassi CMS
 * Populates server/data/cms-db.json on first run using all authentic website data.
 */

export const initialCmsData = {
  slides: [
    {
      id: 'annual-convocation',
      type: 'custom',
      theme: 'navy-gold',
      eyebrow: 'ANNUAL CONVOCATION',
      headingLine1: 'Honouring',
      headingLine2: 'Our Graduates',
      title: 'Annual Convocation Ceremony — Government College Dera Bassi',
      description: 'Felicitating our accomplished students with prestigious university degrees, celebrating dedication, merit, and the dawn of bright careers.',
      primaryBtnText: 'Academic Honours',
      primaryBtnLink: '#academics',
      secondaryBtnText: 'College History',
      secondaryBtnLink: '/about/history',
      image: '/images/slides/annual-convocation-ceremony.webp',
      isActive: true,
      order: 1,
      updatedAt: '2026-10-22T18:35:00Z'
    },
    {
      id: 'celebrating-bright-futures',
      type: 'custom',
      theme: 'light-olive',
      eyebrow: 'GOVERNMENT COLLEGE DERA BASSI',
      headingLine1: 'Celebrating',
      headingLine2: 'Bright Futures',
      title: 'Celebrating Bright Futures — Government College Dera Bassi',
      description: 'At Government College Dera Bassi, we celebrate our students’ achievements and the new journeys that begin after convocation.',
      primaryBtnText: 'Explore Campus Life',
      primaryBtnLink: '#campus-life',
      secondaryBtnText: 'About Our College',
      secondaryBtnLink: '/about/history',
      image: '/images/slides/graduates-celebrate-sunny-campus.png',
      isActive: true,
      order: 2,
      updatedAt: '2026-10-23T17:25:00Z'
    },
    {
      id: 'campus-main',
      type: 'image',
      theme: 'dark-overlay',
      eyebrow: 'ESTABLISHED 1975 • NAAC B++ ACCREDITED',
      headingLine1: '',
      headingLine2: '',
      title: 'Government College Dera Bassi Campus',
      description: '15-Acre sprawling green campus affiliated to Punjabi University, Patiala.',
      primaryBtnText: '',
      primaryBtnLink: '',
      secondaryBtnText: '',
      secondaryBtnLink: '',
      image: '/images/slides/campus-main-buddha.jpg',
      isActive: true,
      order: 3,
      updatedAt: '2026-10-15T10:00:00Z'
    },
    {
      id: 'principal-guidance',
      type: 'image',
      theme: 'dark-overlay',
      eyebrow: 'LEADERSHIP & VISION',
      headingLine1: '',
      headingLine2: '',
      title: 'Under the Guidance of Principal',
      description: 'Dedicated to holistic student development and academic excellence.',
      primaryBtnText: '',
      primaryBtnLink: '',
      secondaryBtnText: '',
      secondaryBtnLink: '',
      image: '/images/slides/slide-1-principal-clean.png',
      isActive: true,
      order: 4,
      updatedAt: '2026-10-15T10:00:00Z'
    },
    {
      id: 'admission-open',
      type: 'image',
      theme: 'dark-overlay',
      eyebrow: 'ADMISSIONS 2026–27',
      headingLine1: '',
      headingLine2: '',
      title: 'Admission Open 2026–27',
      description: 'Apply online via the centralized Punjab Government Admission Portal.',
      primaryBtnText: '',
      primaryBtnLink: 'https://admission.punjab.gov.in',
      secondaryBtnText: '',
      secondaryBtnLink: '',
      image: '/images/slides/admission-open-banner.jpg',
      isActive: true,
      order: 5,
      updatedAt: '2026-10-15T10:00:00Z'
    }
  ],

  prospectuses: [
    {
      id: 'prosp-2026-27',
      year: '2026-27',
      title: 'Prospectus 2026-27',
      session: 'Academic Session 2026–2027 (Current)',
      file: '/images/prospectus/Prospectus-GCDB-2026-27.pdf',
      size: '3.3 MB',
      isLatest: true,
      order: 1,
      updatedAt: '2026-08-01T10:00:00Z'
    },
    {
      id: 'prosp-2025-26',
      year: '2025-26',
      title: 'Prospectus 2025-26',
      session: 'Academic Session 2025–2026',
      file: '/images/prospectus/Prospectus%202025-26.pdf',
      size: '2.9 MB',
      isLatest: false,
      order: 2,
      updatedAt: '2025-08-01T10:00:00Z'
    },
    {
      id: 'prosp-2024-25',
      year: '2024-25',
      title: 'Prospectus 2024-25',
      session: 'Academic Session 2024–2025',
      file: '/images/prospectus/Prospectus%202024-25.pdf',
      size: '2.5 MB',
      isLatest: false,
      order: 3,
      updatedAt: '2024-08-01T10:00:00Z'
    },
    {
      id: 'prosp-2023-24',
      year: '2023-24',
      title: 'Prospectus 2023-24',
      session: 'Academic Session 2023–2024',
      file: '/images/prospectus/Prospectus%202023-24.pdf',
      size: '2.5 MB',
      isLatest: false,
      order: 4,
      updatedAt: '2023-08-01T10:00:00Z'
    },
    {
      id: 'prosp-2022-23',
      year: '2022-23',
      title: 'Prospectus 2022-23',
      session: 'Academic Session 2022–2023',
      file: '/images/prospectus/PROSPECTUS%202022-23%20GCDeraBassi.pdf',
      size: '4.4 MB',
      isLatest: false,
      order: 5,
      updatedAt: '2022-08-01T10:00:00Z'
    },
    {
      id: 'prosp-2021-22',
      year: '2021-22',
      title: 'Prospectus 2021-22',
      session: 'Academic Session 2021–2022',
      file: '/images/prospectus/Prospectus%202021-22%20Govt%20College%20Dera%20Bassi.pdf',
      size: '8.5 MB',
      isLatest: false,
      order: 6,
      updatedAt: '2021-08-01T10:00:00Z'
    },
    {
      id: 'prosp-2020-21',
      year: '2020-21',
      title: 'Prospectus 2020-21',
      session: 'Academic Session 2020–2021',
      file: '/images/prospectus/Prospectus2020-21.pdf',
      size: '57.1 MB',
      isLatest: false,
      order: 7,
      updatedAt: '2020-08-01T10:00:00Z'
    }
  ],

  notices: [
    {
      id: 'notice-1',
      title: 'Admissions 2026–27 Now Open for All UG & PG Programmes',
      titleGurmukhi: 'ਸੈਸ਼ਨ 2026-27 ਲਈ ਸਾਰੇ ਅੰਡਰ-ਗ੍ਰੈਜੂਏਟ ਅਤੇ ਪੋਸਟ-ਗ੍ਰੈਜੂਏਟ ਕੋਰਸਾਂ ਵਿੱਚ ਦਾਖਲੇ ਸ਼ੁਰੂ',
      description: 'Apply online through the centralized Punjab Department of Higher Education Admission Portal for B.A., B.Com, B.Com (Hons), B.Sc. (Non-Medical), BCA, and M.Com programmes.',
      date: '2026-08-20',
      expiryDate: '2027-03-31',
      category: 'Admissions',
      status: 'published',
      isFeatured: true,
      showInTicker: true,
      isNew: true,
      attachmentUrl: '/images/prospectus/Prospectus-GCDB-2026-27.pdf',
      imageUrl: '/images/slides/admission-open-banner.jpg',
      link: 'https://admission.punjab.gov.in',
      order: 1,
      updatedAt: '2026-08-20T09:00:00Z'
    },
    {
      id: 'notice-2',
      title: 'GCDB Students Clinch Top Honours at State-Level Geography Quiz Competition',
      titleGurmukhi: 'ਸਰਕਾਰੀ ਕਾਲਜ ਡੇਰਾਬੱਸੀ ਦੀ ਟੀਮ ਨੇ ਰਾਜ ਪੱਧਰੀ ਭੂਗੋਲ ਕੁਇਜ਼ ਵਿੱਚ ਵੱਡੀ ਸਫਲਤਾ ਪ੍ਰਾਪਤ ਕੀਤੀ',
      description: 'Under the guidance and mentorship of Principal Smt. Vinita Rao, the student team of Government College Dera Bassi brought immense prestige to the institution by winning top state laurels, championship trophies, and certificates.',
      date: '2026-08-24',
      expiryDate: '',
      category: 'General Notices',
      status: 'published',
      isFeatured: true,
      showInTicker: true,
      isNew: true,
      attachmentUrl: '',
      imageUrl: '/images/news/state-geography-quiz-win.png',
      link: '#recognition',
      order: 2,
      updatedAt: '2026-08-24T10:00:00Z'
    },
    {
      id: 'notice-3',
      title: 'Mandatory Online Anti-Ragging Undertaking Registration 2026–27',
      titleGurmukhi: '',
      description: 'All newly admitted and continuing students must complete the mandatory online anti-ragging undertaking at antiragging.in before admission confirmation.',
      date: '2026-08-18',
      expiryDate: '2027-05-30',
      category: 'General Notices',
      status: 'published',
      isFeatured: false,
      showInTicker: true,
      isNew: true,
      attachmentUrl: '',
      imageUrl: '',
      link: '/students/anti-ragging',
      order: 3,
      updatedAt: '2026-08-18T11:00:00Z'
    },
    {
      id: 'notice-4',
      title: 'Dr. Ambedkar Post-Matric Scholarship Portal & Document Verification Schedule',
      titleGurmukhi: '',
      description: 'Eligible SC/BC/OBC/Minority students are advised to submit their scholarship applications on the Dr. Ambedkar Portal and verify hard copies with the College Scholarship Committee.',
      date: '2026-08-15',
      expiryDate: '2027-02-28',
      category: 'Scholarships',
      status: 'published',
      isFeatured: true,
      showInTicker: true,
      isNew: false,
      attachmentUrl: '',
      imageUrl: '',
      link: '/scholarships',
      order: 4,
      updatedAt: '2026-08-15T11:30:00Z'
    },
    {
      id: 'notice-5',
      title: 'GCDB Athletes Clinch Gold & Silver Medals at Punjabi University Inter-College Championship',
      titleGurmukhi: '',
      description: 'College athletes excelled in track and field events at the Punjabi University Patiala Inter-College Sports Championship.',
      date: '2026-08-17',
      expiryDate: '',
      category: 'Sports',
      status: 'published',
      isFeatured: true,
      showInTicker: false,
      isNew: false,
      attachmentUrl: '',
      imageUrl: '/images/old_site/sport_20_1_.jpg',
      link: '#campus-life',
      order: 5,
      updatedAt: '2026-08-17T12:00:00Z'
    },
    {
      id: 'notice-6',
      title: 'NSS & Red Ribbon Club Organize Mega Blood Donation & Youth Health Awareness Camp',
      titleGurmukhi: '',
      description: 'Over 100 units of blood donated by student volunteers and faculty in collaboration with PGIMER Chandigarh.',
      date: '2026-08-14',
      expiryDate: '',
      category: 'Community Outreach',
      status: 'published',
      isFeatured: true,
      showInTicker: false,
      isNew: false,
      attachmentUrl: '',
      imageUrl: '/images/old_site/blood_20_1_.JPG',
      link: '/extra-curricular/nss',
      order: 6,
      updatedAt: '2026-08-14T14:00:00Z'
    },
    {
      id: 'notice-7',
      title: 'Mandatory 4-Credit (120-Hour) Internship & Community Service for Semester V Students',
      titleGurmukhi: '',
      description: 'Under NEP 2020 and Punjabi University Patiala guidelines, all Semester V students must complete their 120-hour internship module.',
      date: '2026-07-28',
      expiryDate: '',
      category: 'Examinations',
      status: 'published',
      isFeatured: false,
      showInTicker: true,
      isNew: false,
      attachmentUrl: '',
      imageUrl: '',
      link: '/academics/courses-offered',
      order: 7,
      updatedAt: '2026-07-28T09:00:00Z'
    },
    {
      id: 'notice-8',
      title: 'Tender Notice — College Canteen, Juice Bar, and Stationery Shop Operations 2026–27',
      titleGurmukhi: '',
      description: 'Sealed tenders are invited from registered vendors for operating the College Canteen, Juice Bar, and Stationery Shop for the academic session 2026–27.',
      date: '2026-07-20',
      expiryDate: '2026-12-31',
      category: 'General Notices',
      status: 'published',
      isFeatured: false,
      showInTicker: true,
      isNew: false,
      attachmentUrl: '',
      imageUrl: '',
      link: '#contact',
      order: 8,
      updatedAt: '2026-07-20T09:00:00Z'
    }
  ],

  gallery: [
    // News Gallery Items (14 items)
    {
      id: 'news-clip-1',
      galleryType: 'news',
      src: '/images/old_site/news_20_1_.jpeg',
      title: 'State Level Academic Recognition & Student Merit Awards',
      category: 'Dainik Bhaskar / Jagbani',
      date: '2026-08-12',
      dateLabel: 'Press Coverage',
      description: 'Government College Dera Bassi students secure top merit positions and felicitated by college faculty.',
      order: 1
    },
    {
      id: 'news-clip-2',
      galleryType: 'news',
      src: '/images/old_site/news_20_2_.jpeg',
      title: 'Annual Athletic Meet & Inter-College Sports Trophies',
      category: 'The Tribune / Punjabi Tribune',
      date: '2026-07-28',
      dateLabel: 'Sports Section',
      description: 'Collegiate athletes claim state medals in track events, hammer throw, and sprint competitions.',
      order: 2
    },
    {
      id: 'news-clip-3',
      galleryType: 'news',
      src: '/images/old_site/news_20_3_.jpeg',
      title: 'Mega Blood Donation Camp Organised by NSS Units',
      category: 'Amar Ujala',
      date: '2026-07-15',
      dateLabel: 'Community Service',
      description: 'Over 100 units of blood collected in collaboration with PGIMER Chandigarh and District Health Society.',
      order: 3
    },
    {
      id: 'news-clip-4',
      galleryType: 'news',
      src: '/images/old_site/news_20_4_.jpeg',
      title: 'Seven-Day NSS Special Camp & Village Cleanliness Drive',
      category: 'Punjab Kesari',
      date: '2026-06-20',
      dateLabel: 'Civic Outreach',
      description: 'Volunteers engage in environmental preservation, health awareness, and tree plantation in adopted villages.',
      order: 4
    },
    {
      id: 'news-clip-5',
      galleryType: 'news',
      src: '/images/old_site/news_20_5_.jpeg',
      title: 'Zonal Youth Festival: GCDB Dramatic & Folk Dance Trophies',
      category: 'Jagbani',
      date: '2026-05-18',
      dateLabel: 'Cultural Highlights',
      description: 'College teams win accolades in Punjabi folk singing, theatre skits, and traditional heritage items.',
      order: 5
    },
    {
      id: 'news-clip-6',
      galleryType: 'news',
      src: '/images/old_site/news_20_6_.jpeg',
      title: 'Career Guidance & Campus Placement Drive by Placement Cell',
      category: 'Rozana Spokesman',
      date: '2026-04-22',
      dateLabel: 'Placements',
      description: 'Leading regional enterprises and IT firms conduct interviews and recruit graduating students.',
      order: 6
    },
    {
      id: 'news-clip-7',
      galleryType: 'news',
      src: '/images/old_site/news_20_7_.jpeg',
      title: 'Tree Plantation & Environmental Awareness Campaign',
      category: 'Dainik Jagran',
      date: '2026-04-05',
      dateLabel: 'Green Campus',
      description: 'Eco Club and college management plant saplings across the 14-acre institutional grounds.',
      order: 7
    },
    {
      id: 'news-clip-8',
      galleryType: 'news',
      src: '/images/old_site/news_20_8_.jpeg',
      title: 'Seminar on National Education Policy (NEP 2020) & Skill Courses',
      category: 'The Tribune',
      date: '2026-03-19',
      dateLabel: 'Education Forum',
      description: 'Academic experts and faculty deliberate on modular credit banks and skill certificates.',
      order: 8
    },
    {
      id: 'news-clip-9',
      galleryType: 'news',
      src: '/images/old_site/news_20_9_.jpeg',
      title: 'Anti-Drug Awareness Rally flagged off by Sub-Divisional Magistrate',
      category: 'Punjab Times',
      date: '2026-03-02',
      dateLabel: 'Social Campaign',
      description: 'Students march through Dera Bassi township holding banners promoting healthy lifestyles.',
      order: 9
    },
    {
      id: 'news-clip-10',
      galleryType: 'news',
      src: '/images/old_site/news_20_10_.jpeg',
      title: 'Women Empowerment Workshop & Self-Defence Training',
      category: 'Dainik Bhaskar',
      date: '2026-02-18',
      dateLabel: 'Women Cell',
      description: 'Women Development Cell organizes self-defence and mental wellness training for female scholars.',
      order: 10
    },
    {
      id: 'news-clip-11',
      galleryType: 'news',
      src: '/images/old_site/news_20_11_.jpeg',
      title: 'Commerce Department National Seminar on GST & Financial Literacy',
      category: 'Financial Press',
      date: '2026-02-04',
      dateLabel: 'Academic Seminar',
      description: 'Chartered Accountants and tax practitioners educate B.Com and M.Com students on contemporary fiscal laws.',
      order: 11
    },
    {
      id: 'news-clip-12',
      galleryType: 'news',
      src: '/images/old_site/news_20_12_.jpeg',
      title: 'Science Exhibition & Robotics Demonstration by Physics & CS Depts',
      category: 'Jagbani',
      date: '2026-01-20',
      dateLabel: 'Science Forum',
      description: 'B.Sc. students demonstrate innovative experimental models, sensor kits, and ecological models.',
      order: 12
    },
    {
      id: 'news-clip-13',
      galleryType: 'news',
      src: '/images/old_site/News1.jpeg',
      title: 'GCDB Celebrates Golden Jubilee Milestone & 50 Years of Legacy',
      category: 'Regional Press',
      date: '2025-12-15',
      dateLabel: 'Special Edition',
      description: 'Alumni and dignitaries gather to honour the enduring public education service of the college since 1975.',
      order: 13
    },
    {
      id: 'news-clip-14',
      galleryType: 'news',
      src: '/images/old_site/News2.jpg',
      title: 'NAAC Peer Team Re-Accreditation Cycle Review & Grade B++',
      category: 'Higher Education Digest',
      date: '2024-02-17',
      dateLabel: 'Accreditation',
      description: 'National Assessment and Accreditation Council commends the holistic institutional growth and infrastructure.',
      order: 14
    },

    // Photo Gallery Items (66 curated photos across 11 rows)
    ...[
      { row: 1, category: 'NAAC Peer Team & Dignitaries', files: [
        "773492161_1362046919433739_3949821406479017097_n.jpg",
        "773981624_1362046949433736_8843859270155610838_n.jpg",
        "775201441_1362046886100409_4446176478394313608_n.jpg",
        "775259808_1362047432767021_2004982167574374757_n.jpg",
        "College staff with NAAC PEER team 16-02-2024.JPG",
        "Handing over NAAC certificate by NAAC PEER Team 16-02-2024.JPG"
      ]},
      { row: 2, category: 'Cultural & Youth Festival', files: [
        "471151130_897568249214944_8328849279761937305_n.jpg",
        "475039282_919975386974230_1934722744345990612_n.jpg",
        "475107553_919975400307562_1009558683444390905_n.jpg",
        "475456153_923073919997710_6074902118805624071_n.jpg",
        "Cultural Performance during NAAC visit 15-02-2024.JPG",
        "Youth Festival team with College principal.jpg"
      ]},
      { row: 3, category: 'Annual Convocation', files: [
        "475482709_925680386403730_3639509373296332479_n.jpg",
        "475643771_923073773331058_2817507145000513625_n.jpg",
        "476616047_929331972705238_6052361536113736816_n.jpg",
        "476793206_932807069024395_225822591254432989_n.jpg",
        "Convocation Cheif Guest Maharani Parneet Kaur 30-04-2018 .jpg",
        "Convocation 30-04-2018 cheif guest maharani Parneet Kaur.jpg"
      ]},
      { row: 4, category: 'Alumni & Campus Development', files: [
        "476869930_932807375691031_3843363186741320216_n.jpg",
        "476905893_932807369024365_8788563188631497972_n.jpg",
        "477244393_932807372357698_1643794895627389240_n.jpg",
        "477318943_932807062357729_2993250966903255626_n.jpg",
        "Alimni Meet 12-03-2022.JPG",
        "Boundary wall inaugration-made by donation recieved from idustry association dera bassi 20-12-2019 .jpg"
      ]},
      { row: 5, category: 'Teej & Heritage Celebrations', files: [
        "481466094_948631344108634_5498008527960592922_n.jpg",
        "532202346_1070771168561317_229066116943025275_n.jpg",
        "532894590_1070770615228039_7189536687268036474_n.jpg",
        "532988164_1070770895228011_35375284899516119_n.jpg",
        "3Teej with Dolly Guleria 23-08-2019.jpg",
        "Teej with Dolly Guleria 23-08-2018.jpg"
      ]},
      { row: 6, category: 'NSS & Social Outreach', files: [
        "533016286_1070771038561330_5400447172707988414_n.jpg",
        "533542692_1070770468561387_6037955685776177824_n.jpg",
        "590654983_1156963079942125_5336330149051637037_n.jpg",
        "591268712_1156961756608924_204784242459002836_n.jpg",
        "Nukkad Natak Yudh Nashian virudh 06-05-2025.jpg",
        "Sadbhawna Divas  20-08-2025.JPG"
      ]},
      { row: 7, category: 'Workshops & National Days', files: [
        "641339826_1224835806488185_1442302230746092534_n.jpg",
        "641506174_1224837389821360_8180891415369026258_n.jpg",
        "642845158_1224836806488085_7552588767986684248_n.jpg",
        "642873238_1224837309821368_1830644472842992610_n.jpg",
        "Workshop under scheme career counselling- pospectus of Television 04-03-2023.JPG",
        "Indipendence day 15-08-2025.jpeg"
      ]},
      { row: 8, category: 'Blood Donation & Health Camps', files: [
        "643810503_1224837146488051_9059872649749608343_n.jpg",
        "643975829_1224835983154834_8181967577905549938_n.jpg",
        "644010472_1224837066488059_5714759355864812586_n.jpg",
        "773403016_1362047046100393_7062809402490303177_n.jpg",
        "blood (2).jfif",
        "blood (3).jfif"
      ]},
      { row: 9, category: 'Academic & Lab Activities', files: [
        "comp-1.jpg",
        "comp-2.jpg",
        "comp-3.jpg",
        "cyber.jfif",
        "geo (1).jpg",
        "pic (3).jfif"
      ]},
      { row: 10, category: 'Sports & Awareness Rallies', files: [
        "prif (1).jfif",
        "rally (1).jfif",
        "rally (2).jfif",
        "sport (1).jpg",
        "sport (5).jfif",
        "talenthunt (3).jfif"
      ]},
      { row: 11, category: 'Talent Hunt & Seminars', files: [
        "talenthunt (4).jfif",
        "talenthunt (6).jfif",
        "talenthunt (7).jfif",
        "talenthunt (8).jfif",
        "tele (1).jfif",
        "tele (2).jfif"
      ]}
    ].flatMap((group, gIdx) =>
      group.files.map((fileName, fIdx) => {
        const cleanTitle = fileName
          .replace(/\.[^/.]+$/, '')
          .replace(/^\d+_\d+_\d+_n$/, `Campus Event Highlight #${gIdx * 6 + fIdx + 1}`)
          .replace(/[-_]/g, ' ');
        return {
          id: `photo-${gIdx + 1}-${fIdx + 1}`,
          galleryType: 'photo',
          src: `/images/gallery%20image/${encodeURIComponent(fileName)}`,
          fileName,
          title: cleanTitle,
          category: group.category,
          row: group.row,
          date: '2026-02-16',
          description: `${group.category} — Government College Dera Bassi official photo archive.`,
          order: gIdx * 10 + fIdx + 1
        };
      })
    )
  ],

  studentNotices: [
    {
      id: 'st-notice-1',
      headline: 'Academic Calendar 2026–27 Released for All UG & PG Classes',
      supportingText:
        'Students are informed that the official Academic Calendar for Session 2026–27 (commencement of classes, semester examinations, and vacation schedule) has been published. Download the official PDF below.',
      badgeText: 'NEW',
      date: '2026-08-22',
      expiryDate: '',
      status: 'published',
      isPinned: true,
      documentUrl: '/images/prospectus/Acedmic/Academic-Calendar-2026-27.pdf',
      documentName: 'Academic-Calendar-2026-27.pdf',
      documentType: 'pdf',
      documentSize: '1.8 MB',
      link: '/academics/calendar',
      updatedAt: '2026-08-22T09:00:00Z'
    },
    {
      id: 'st-notice-2',
      headline: 'Prospectus 2026–27 & Centralized Online Admission Guidelines',
      supportingText:
        'Check complete course-wise eligibility, NEP 2020 credit structure, fee details, and required admission documents in the official College Prospectus 2026–27.',
      badgeText: 'IMPORTANT',
      date: '2026-08-20',
      expiryDate: '',
      status: 'published',
      isPinned: true,
      documentUrl: '/images/prospectus/Prospectus-GCDB-2026-27.pdf',
      documentName: 'Prospectus-GCDB-2026-27.pdf',
      documentType: 'pdf',
      documentSize: '3.3 MB',
      link: 'https://admission.punjab.gov.in',
      updatedAt: '2026-08-20T09:00:00Z'
    },
    {
      id: 'st-notice-3',
      headline: 'Post-Matric Scholarship Document Verification & Anti-Ragging Undertaking',
      supportingText:
        'All eligible SC/BC/OBC/Minority students must submit scholarship verification forms at the Scholarship Desk, and all newly admitted students must complete mandatory Anti-Ragging registration.',
      badgeText: 'URGENT',
      date: '2026-08-18',
      expiryDate: '',
      status: 'published',
      isPinned: false,
      documentUrl: '',
      documentName: '',
      documentType: '',
      documentSize: '',
      link: '/scholarships',
      updatedAt: '2026-08-18T10:30:00Z'
    }
  ],

  activityLog: [
    {
      id: 'act-1',
      action: 'Updated Slide #2 Background Image',
      module: 'Homepage Slider',
      user: 'Admin (Principal Office)',
      timestamp: '2026-10-23T17:25:00Z'
    },
    {
      id: 'act-2',
      action: 'Updated Convocation Ceremony Slide',
      module: 'Homepage Slider',
      user: 'Admin (Principal Office)',
      timestamp: '2026-10-22T18:35:00Z'
    },
    {
      id: 'act-3',
      action: 'Published Prospectus 2026–27 as Featured Document',
      module: 'Prospectus',
      user: 'Admin (Academic Cell)',
      timestamp: '2026-08-20T10:15:00Z'
    },
    {
      id: 'act-4',
      action: 'Posted State-Level Geography Quiz Triumph Notice',
      module: 'Notices & News',
      user: 'Admin (IQAC Cell)',
      timestamp: '2026-08-24T09:30:00Z'
    }
  ]
};
