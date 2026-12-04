import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Home, 
  ChevronRight, 
  FileText, 
  Download, 
  ExternalLink, 
  Search, 
  Award, 
  ShieldCheck, 
  CheckCircle2, 
  Calendar, 
  Users, 
  BookOpen, 
  Layers, 
  HelpCircle, 
  BarChart3, 
  Sparkles, 
  Check, 
  Eye, 
  X,
  Filter
} from 'lucide-react';

const BASE_URL = 'https://gcderabassi.ac.in';

// Helper to construct absolute URL to college assets
const getDocUrl = (path) => {
  if (!path) return '#';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${BASE_URL}/${cleanPath}`;
};

// 1. NAAC Accreditation Cycle Records
const accreditationCycles = [
  {
    cycle: 'Cycle 3',
    year: '2024',
    grade: 'B++',
    status: 'Current & Active',
    isCurrent: true,
    score: 'High Academic & Institutional Performance',
    validity: 'Valid through 2029',
    certificateDoc: 'uploads/naac/NAAC Certificate_Score Sheet 2024.pdf',
    highlight: 'Awarded Grade B++ in Cycle 3 Assessment by NAAC Peer Team in February 2024.'
  },
  {
    cycle: 'Cycle 2',
    year: '2016',
    grade: 'B',
    status: 'Completed',
    isCurrent: false,
    score: 'Substantial Institutional Upgradation',
    validity: '2016 – 2021',
    certificateDoc: 'images/SSR_2014_15.pdf',
    highlight: 'Accredited with Grade B, spurring infrastructure, digital libraries, and lab expansion.'
  },
  {
    cycle: 'Cycle 1',
    year: '2004',
    grade: 'B+',
    status: 'Completed',
    isCurrent: false,
    score: 'Foundational Quality Benchmarking',
    validity: '2004 – 2009',
    certificateDoc: null,
    highlight: 'Pioneering institutional assessment establishing the Internal Quality Assurance Cell.'
  }
];

// 2. Peer Team Visit Visuals
const inspectionImages = [
  {
    src: '/images/gallery%20image/Handing%20over%20NAAC%20certificate%20by%20NAAC%20PEER%20Team%2016-02-2024.JPG',
    title: 'NAAC Certificate Handover Ceremony',
    date: 'February 16, 2024',
    desc: 'NAAC Peer Team formally handing over the Cycle-3 Assessment report and provisional certificate to the Principal and IQAC steering committee.'
  },
  {
    src: '/images/gallery%20image/College%20staff%20with%20NAAC%20PEER%20team%2016-02-2024.JPG',
    title: 'Faculty & Steering Committee with NAAC Team',
    date: 'February 16, 2024',
    desc: 'Government College Dera Bassi faculty, department heads, and administrative staff with the distinguished NAAC Peer Inspection Committee.'
  },
  {
    src: '/images/gallery%20image/Cultural%20Performance%20during%20NAAC%20visit%2015-02-2024.JPG',
    title: 'Student Cultural Exhibition during Inspection',
    date: 'February 15, 2024',
    desc: 'Vibrant cultural and traditional Punjabi artistic presentations showcasing student talent and holistic campus life.'
  }
];

// 3. Document Repository Data
const documentsData = [
  // --- TAB: AQAR REPORTS ---
  {
    id: 'aqar-2024-cert',
    category: 'aqar',
    title: 'NAAC Certificate & Official Score Sheet',
    session: '2023-24',
    criterion: 'NAAC Cycle 3',
    file: 'uploads/naac/NAAC Certificate_Score Sheet 2024.pdf',
    isLatest: true,
    featured: true
  },
  {
    id: 'aqar-2023-24',
    category: 'aqar',
    title: 'Annual Quality Assurance Report (AQAR)',
    session: '2023-24',
    criterion: 'Institutional Audit',
    file: 'uploads/naac/AQAR 2023-24.pdf',
    isLatest: true
  },
  {
    id: 'aqar-2022-23',
    category: 'aqar',
    title: 'Annual Quality Assurance Report (AQAR)',
    session: '2022-23',
    criterion: 'Institutional Audit',
    file: 'uploads/naac/AQAR 2022-23.pdf'
  },
  {
    id: 'aqar-2021-22',
    category: 'aqar',
    title: 'Annual Quality Assurance Report (AQAR)',
    session: '2021-22',
    criterion: 'Institutional Audit',
    file: 'uploads/naac/AQAR 2021-22.pdf'
  },
  {
    id: 'aqar-2020-21',
    category: 'aqar',
    title: 'Annual Quality Assurance Report (AQAR)',
    session: '2020-21',
    criterion: 'Institutional Audit',
    file: 'uploads/naac/AQAR 2020-21.pdf'
  },
  {
    id: 'aqar-2019-20',
    category: 'aqar',
    title: 'Annual Quality Assurance Report (AQAR)',
    session: '2019-20',
    criterion: 'Institutional Audit',
    file: 'uploads/naac/AQAR 2019-20.pdf'
  },
  {
    id: 'aqar-2018-19',
    category: 'aqar',
    title: 'Annual Quality Assurance Report (AQAR)',
    session: '2018-19',
    criterion: 'Institutional Audit',
    file: 'uploads/naac/AQAR 2018-19.pdf'
  },
  {
    id: 'aqar-2017-18',
    category: 'aqar',
    title: 'Annual Quality Assurance Report (AQAR)',
    session: '2017-18',
    criterion: 'Institutional Audit',
    file: 'uploads/naac/AQAR 2017-18.pdf'
  },
  {
    id: 'aqar-2016-17',
    category: 'aqar',
    title: 'Annual Quality Assurance Report (AQAR)',
    session: '2016-17',
    criterion: 'Institutional Audit',
    file: 'uploads/naac/aqar_report 2016-17.pdf'
  },

  // --- TAB: SSR REPORTS ---
  {
    id: 'ssr-cycle-3',
    category: 'ssr',
    title: 'Self Study Report (SSR) — Cycle III',
    session: '2023',
    criterion: 'Comprehensive Institutional Assessment',
    file: 'images/GCDB_SSR_2023.pdf',
    featured: true,
    isLatest: true
  },
  {
    id: 'ssr-cycle-2',
    category: 'ssr',
    title: 'Self Study Report (SSR) — Cycle II',
    session: '2014-15',
    criterion: 'Comprehensive Institutional Assessment',
    file: 'images/SSR_2014_15.pdf'
  },

  // --- TAB: SSR SUPPORTING DOCUMENTS (Grouped by Academic Sessions) ---
  // Session 2023-24
  {
    id: 'ssr-sup-2324-1',
    category: 'ssr-supporting',
    title: 'IQAC Committee Composition',
    session: '2023-24',
    criterion: 'Governance & Leadership',
    file: 'uploads/naac/IQAC composition 2023-24.pdf'
  },
  {
    id: 'ssr-sup-2324-2',
    category: 'ssr-supporting',
    title: 'Minutes of IQAC Meetings',
    session: '2023-24',
    criterion: 'Internal Monitoring',
    file: 'uploads/naac/IQAC Meeting 2023-24.pdf'
  },
  {
    id: 'ssr-sup-2324-3',
    category: 'ssr-supporting',
    title: 'Student Satisfaction Survey (SSS) Analysis Report',
    session: '2023-24',
    criterion: 'Criterion 2.7',
    file: 'uploads/naac/SSS 2023-24.pdf'
  },
  {
    id: 'ssr-sup-2324-4',
    category: 'ssr-supporting',
    title: 'Seminars, Workshops and Academic Conferences Report',
    session: '2023-24',
    criterion: 'Criterion 3.2.2',
    file: 'uploads/naac/Seminar, workshop and conferences2023-24.pdf'
  },
  {
    id: 'ssr-sup-2324-5',
    category: 'ssr-supporting',
    title: 'NSS Social Outreach & Camp Activities Annual Report',
    session: '2023-24',
    criterion: 'Criterion 3.4.3',
    file: 'uploads/naac/NSS_Report_2023-24.pdf'
  },
  {
    id: 'ssr-sup-2324-6',
    category: 'ssr-supporting',
    title: 'Institutional Collaborative Activities & Academic Linkages',
    session: '2023-24',
    criterion: 'Criterion 3.5.1',
    file: 'uploads/naac/Collaborative_Activities2023-24.pdf'
  },
  {
    id: 'ssr-sup-2324-7',
    category: 'ssr-supporting',
    title: 'Institutional Best Practices — Practice 1 & Practice 2',
    session: '2023-24',
    criterion: 'Criterion 7.2.1',
    file: 'uploads/naac/BEST PRACTICES -1 and 2.pdf'
  },
  {
    id: 'ssr-sup-2324-8',
    category: 'ssr-supporting',
    title: 'Sensitization of Students and Employees to Constitutional Obligations',
    session: '2023-24',
    criterion: 'Criterion 7.1.8',
    file: 'uploads/naac/Sensitization of students and employees.pdf'
  },
  {
    id: 'ssr-sup-2324-9',
    category: 'ssr-supporting',
    title: 'Gender Sensitization Action Plan & Programs',
    session: '2023-24',
    criterion: 'Criterion 7.1.1',
    file: 'uploads/naac/Gender_sensatization.pdf'
  },
  {
    id: 'ssr-sup-2324-10',
    category: 'ssr-supporting',
    title: 'Faculty Curriculum Feedback and Analysis Report',
    session: '2023-24',
    criterion: 'Criterion 1.4.1',
    file: 'uploads/naac/Faculty Feedback 2023-24.pdf'
  },

  // Session 2022-23
  {
    id: 'ssr-sup-2223-1',
    category: 'ssr-supporting',
    title: 'Criterion 1.4.2: Feedback Analysis and Action Taken Report',
    session: '2022-23',
    criterion: 'Criterion 1.4.2',
    file: 'uploads/naac/1.4.2.pdf'
  },
  {
    id: 'ssr-sup-2223-2',
    category: 'ssr-supporting',
    title: 'Criterion 5.1.2: Capacity Development and Skills Enhancement',
    session: '2022-23',
    criterion: 'Criterion 5.1.2',
    file: 'uploads/naac/5.1.2 capacity development and skills enhancement.pdf'
  },
  {
    id: 'ssr-sup-2223-3',
    category: 'ssr-supporting',
    title: 'Criterion 5.1.3: Capacity Building & Career Skills Initiatives',
    session: '2022-23',
    criterion: 'Criterion 5.1.3',
    file: 'uploads/naac/5.1.3 - Capacity building and skills enhancement initiatives.pdf'
  },
  {
    id: 'ssr-sup-2223-4',
    category: 'ssr-supporting',
    title: 'Criterion 5.2.1: Student Placement and Higher Progression Data',
    session: '2022-23',
    criterion: 'Criterion 5.2.1',
    file: 'uploads/naac/5.2.1 Placement.pdf'
  },
  {
    id: 'ssr-sup-2223-5',
    category: 'ssr-supporting',
    title: 'Criterion 5.2.2: Students Qualifying in State/National/International Examinations',
    session: '2022-23',
    criterion: 'Criterion 5.2.2',
    file: 'uploads/naac/5.2.2 Students qualifications.pdf'
  },
  {
    id: 'ssr-sup-2223-6',
    category: 'ssr-supporting',
    title: 'Criterion 5.3.1: Awards & Medals in Sports & Cultural Activities',
    session: '2022-23',
    criterion: 'Criterion 5.3.1',
    file: 'uploads/naac/5.3.1 Awards Medals.pdf'
  },
  {
    id: 'ssr-sup-2223-7',
    category: 'ssr-supporting',
    title: 'Criterion 5.3.2: Administrative, Co-Curricular & Extracurricular Activities',
    session: '2022-23',
    criterion: 'Criterion 5.3.2',
    file: 'uploads/naac/5..3.2  co-curricular and extracurricular activities.pdf'
  },
  {
    id: 'ssr-sup-2223-8',
    category: 'ssr-supporting',
    title: 'Criterion 5.1.1: Institutional Freeship and Scholarship Data Record',
    session: '2022-23',
    criterion: 'Criterion 5.1.1',
    file: 'uploads/naac/5.1.1. freeship data.pdf'
  },
  {
    id: 'ssr-sup-2223-9',
    category: 'ssr-supporting',
    title: 'Criterion 7.3.1: Portray the Performance of the Institution in Distinctive Area',
    session: '2022-23',
    criterion: 'Criterion 7.3.1',
    file: 'uploads/naac/7.3.1 Portray the performance of the Institution.pdf'
  },
  {
    id: 'ssr-sup-2223-10',
    category: 'ssr-supporting',
    title: 'Green Audit Report (Comprehensive Environmental Audit)',
    session: '2022-23',
    criterion: 'Criterion 7.1.6',
    file: 'uploads/naac/Green audit report 2023-24.pdf'
  },
  {
    id: 'ssr-sup-2223-11',
    category: 'ssr-supporting',
    title: 'Green Campus Environmental Policy Document',
    session: '2022-23',
    criterion: 'Criterion 7.1.5',
    file: 'uploads/naac/Green Campus Policy.pdf'
  },
  {
    id: 'ssr-sup-2223-12',
    category: 'ssr-supporting',
    title: 'Energy Audit Report & Conservation Strategy',
    session: '2022-23',
    criterion: 'Criterion 7.1.2',
    file: 'uploads/naac/Energy Audit report 2023-24.pdf'
  },
  {
    id: 'ssr-sup-2223-13',
    category: 'ssr-supporting',
    title: 'Energy Conservation Policy Document',
    session: '2022-23',
    criterion: 'Criterion 7.1.2',
    file: 'uploads/naac/Energy conservation policy.pdf'
  },
  {
    id: 'ssr-sup-2223-14',
    category: 'ssr-supporting',
    title: 'Institutional Garbage & Solid Waste Management Protocols',
    session: '2022-23',
    criterion: 'Criterion 7.1.3',
    file: 'uploads/naac/Garbage Management web.pdf'
  },
  {
    id: 'ssr-sup-2223-15',
    category: 'ssr-supporting',
    title: 'Student Project Work, Field Study & Internship Reports',
    session: '2022-23',
    criterion: 'Criterion 1.3.3',
    file: 'uploads/naac/Report field study.pdf'
  },
  {
    id: 'ssr-sup-2223-16',
    category: 'ssr-supporting',
    title: 'Best Practices I & II (Dastak Initiative & Environmental Drive)',
    session: '2022-23',
    criterion: 'Criterion 7.2.1',
    file: 'uploads/naac/Best Practice -I,II 2023-24.pdf'
  },
  {
    id: 'ssr-sup-2223-17',
    category: 'ssr-supporting',
    title: 'Alumni Engagement & Networking Initiative Record',
    session: '2022-23',
    criterion: 'Criterion 5.4.1',
    file: 'uploads/naac/Alumni Engagement.pdf'
  },
  {
    id: 'ssr-sup-2223-18',
    category: 'ssr-supporting',
    title: 'Dastak Best Practice Student Dialogue Feedback Report',
    session: '2022-23',
    criterion: 'Best Practice',
    file: 'uploads/naac/Feedback dastak.pdf'
  },
  {
    id: 'ssr-sup-2223-19',
    category: 'ssr-supporting',
    title: 'Criterion 3.5.1: Linkages with Academic & Professional Bodies',
    session: '2022-23',
    criterion: 'Criterion 3.5.1',
    file: 'uploads/naac/linkage with different bodies .pdf'
  },
  {
    id: 'ssr-sup-2223-20',
    category: 'ssr-supporting',
    title: 'Criterion 3.2.2: Seminars, Workshops and Conferences',
    session: '2022-23',
    criterion: 'Criterion 3.2.2',
    file: 'uploads/naac/3.2.2 Seminars, Workshops and Conferences.pdf'
  },
  {
    id: 'ssr-sup-2223-21',
    category: 'ssr-supporting',
    title: 'Criterion 3.4.3: Extension and Community Outreach Activities',
    session: '2022-23',
    criterion: 'Criterion 3.4.3',
    file: 'uploads/naac/3.4.3 Extension Activities (2022-23).pdf'
  },
  {
    id: 'ssr-sup-2223-22',
    category: 'ssr-supporting',
    title: 'Sanctioned Teaching Posts Official Order',
    session: '2022-23',
    criterion: 'Criterion 2.4.1',
    file: 'uploads/naac/sanctioned Teaching post.pdf'
  },
  {
    id: 'ssr-sup-2223-23',
    category: 'ssr-supporting',
    title: 'Comprehensive Departmental Quality Reports',
    session: '2022-23',
    criterion: 'Academic Audit',
    file: 'uploads/naac/Departmental Reports 2022-23.pdf'
  },

  // Session 2021-22
  {
    id: 'ssr-sup-2122-1',
    category: 'ssr-supporting',
    title: 'Criterion 3.1.3: National & Regional Seminars / Workshops',
    session: '2021-22',
    criterion: 'Criterion 3.1.3',
    file: 'uploads/naac/3.1.3 seminars.pdf'
  },
  {
    id: 'ssr-sup-2122-2',
    category: 'ssr-supporting',
    title: 'Sanctioned Teaching Posts Document',
    session: '2021-22',
    criterion: 'Criterion 2.4.1',
    file: 'uploads/naac/Sanctioned Post 2021-22.pdf'
  },
  {
    id: 'ssr-sup-2122-3',
    category: 'ssr-supporting',
    title: 'Institutional Strategic Plan 2021-22',
    session: '2021-22',
    criterion: 'Criterion 6.2.1',
    file: 'uploads/naac/Strategic_Plan_2021-22.pdf'
  },
  {
    id: 'ssr-sup-2122-4',
    category: 'ssr-supporting',
    title: 'Institutional Organogram and Governance Framework',
    session: '2021-22',
    criterion: 'Criterion 6.2.2',
    file: 'uploads/naac/Organogram_2021-22.pdf'
  },
  {
    id: 'ssr-sup-2122-5',
    category: 'ssr-supporting',
    title: 'Criterion 7.2.1: Institutional Best Practices',
    session: '2021-22',
    criterion: 'Criterion 7.2.1',
    file: 'uploads/naac/7.2.1 BEST PRACTICES 21-22.pdf'
  },
  {
    id: 'ssr-sup-2122-6',
    category: 'ssr-supporting',
    title: 'Annual College Report (English Edition)',
    session: '2021-22',
    criterion: 'Annual Review',
    file: 'uploads/naac/ANNUAL REPORT ENGLISH 2021-22.pdf'
  },
  {
    id: 'ssr-sup-2122-7',
    category: 'ssr-supporting',
    title: 'Statutory Declaration Document (Affiliation & Approvals)',
    session: '2021-22',
    criterion: 'Institutional Compliance',
    file: 'uploads/naac/Statutory declaration 9-6-23.pdf'
  },
  {
    id: 'ssr-sup-2122-8',
    category: 'ssr-supporting',
    title: 'Clean India Mission & Swachh Bharat Report',
    session: '2021-22',
    criterion: 'Criterion 7.1.2',
    file: 'uploads/naac/Clean India Report 21-22.pdf'
  },

  // Session 2020-21
  {
    id: 'ssr-sup-2021-1',
    category: 'ssr-supporting',
    title: 'Criterion 4.3.1: ICT Enabled Rooms & Digital Learning Infrastructure',
    session: '2020-21',
    criterion: 'Criterion 4.3.1',
    file: 'uploads/naac/ICT enabled rooms.pdf'
  },
  {
    id: 'ssr-sup-2021-2',
    category: 'ssr-supporting',
    title: 'Official Student Enrolment and Strength Record',
    session: '2020-21',
    criterion: 'Criterion 2.1.1',
    file: 'uploads/naac/Student Strength2020-21.pdf'
  },
  {
    id: 'ssr-sup-2021-3',
    category: 'ssr-supporting',
    title: 'Mentor-Mentee Scheme & Buddy Tutorial Groups Implementation',
    session: '2020-21',
    criterion: 'Criterion 2.3.3',
    file: 'uploads/naac/buddy tutorial groups2020-21.pdf'
  },
  {
    id: 'ssr-sup-2021-4',
    category: 'ssr-supporting',
    title: 'NSS Special Outreach & Azadi Ka Amrit Mahotsav Program',
    session: '2020-21',
    criterion: 'Criterion 3.4.3',
    file: 'uploads/naac/N.S. Report and Ajadi ka amrit 2020-21.pdf'
  },
  {
    id: 'ssr-sup-2021-5',
    category: 'ssr-supporting',
    title: 'Criterion 7.1.3: Waste Management & Environmental Standards',
    session: '2020-21',
    criterion: 'Criterion 7.1.3',
    file: 'uploads/naac/7.1.3 Waste management.pdf'
  },
  {
    id: 'ssr-sup-2021-6',
    category: 'ssr-supporting',
    title: 'Annual College Report 2020-21',
    session: '2020-21',
    criterion: 'Annual Review',
    file: 'uploads/naac/ANNUAL REPORT 2020-21 .pdf'
  },
  {
    id: 'ssr-sup-2021-7',
    category: 'ssr-supporting',
    title: 'Criterion 4.4.2: Procedures and Policies for Academic & Support Facilities',
    session: '2020-21',
    criterion: 'Criterion 4.4.2',
    file: 'uploads/naac/4.4.2.pdf'
  },

  // Session 2018-19 & 2019-20
  {
    id: 'ssr-sup-1920-1',
    category: 'ssr-supporting',
    title: 'Institutional Policies and Procedures IQAC-NAAC',
    session: '2019-20',
    criterion: 'Governance Manual',
    file: 'uploads/naac/Policies and Procedures.pdf'
  },
  {
    id: 'ssr-sup-1920-2',
    category: 'ssr-supporting',
    title: 'Institutional Best Practices Report',
    session: '2019-20',
    criterion: 'Criterion 7.2.1',
    file: 'uploads/naac/Best practices of the institution2019-20.pdf'
  },
  {
    id: 'ssr-sup-1920-3',
    category: 'ssr-supporting',
    title: 'Seminar on Overseas Higher Education, Immigration & Global Careers',
    session: '2019-20',
    criterion: 'Criterion 3.2.2',
    file: 'uploads/naac/3.2.2 (2019-20) Overseas, Immigrations.pdf'
  },
  {
    id: 'ssr-sup-1819-1',
    category: 'ssr-supporting',
    title: 'Criterion 2.1.6: Program Outcomes (PO), PSOs, and Course Outcomes (CO)',
    session: '2018-19',
    criterion: 'Criterion 2.1.6',
    file: 'uploads/naac/PO Pso and CO 2.1.6.pdf'
  },
  {
    id: 'ssr-sup-1819-2',
    category: 'ssr-supporting',
    title: 'Buddy Group & Tutorial Mentoring Groups Roster',
    session: '2018-19',
    criterion: 'Criterion 2.3.3',
    file: 'uploads/naac/Buddy Group 2018-19.pdf'
  },
  {
    id: 'ssr-sup-1819-3',
    category: 'ssr-supporting',
    title: 'Criterion 4.4.2: Infrastructure Utilization Policies',
    session: '2018-19',
    criterion: 'Criterion 4.4.2',
    file: 'uploads/naac/4.4.2(2018-19)procedure and policies .pdf'
  },
  {
    id: 'ssr-sup-1819-4',
    category: 'ssr-supporting',
    title: 'Criterion 7.2.1: Best Practices of the Institution',
    session: '2018-19',
    criterion: 'Criterion 7.2.1',
    file: 'uploads/naac/2018-19 Best practices 7.2.1 corrected.pdf'
  },
  {
    id: 'ssr-sup-1819-5',
    category: 'ssr-supporting',
    title: 'Institutional Distinctiveness Performance Report',
    session: '2018-19',
    criterion: 'Criterion 7.3.1',
    file: 'uploads/naac/institional Distinctiveness2018-19.pdf'
  },
  {
    id: 'ssr-sup-1819-6',
    category: 'ssr-supporting',
    title: 'International Academic Conference Proceedings',
    session: '2018-19',
    criterion: 'Criterion 3.2.2',
    file: 'uploads/naac/3.2.2 (2018-19) International conference.pdf'
  },

  // --- TAB: IQAC COMPOSITION & MEETINGS ---
  {
    id: 'iqac-5yr-report',
    category: 'iqac-cell',
    title: 'Comprehensive IQAC 5-Year Performance Report (2018–2023)',
    session: '2018–2023',
    criterion: 'Consolidated Quality Review',
    file: 'uploads/naac/IQAC 2018-2023.pdf',
    featured: true
  },
  {
    id: 'iqac-atr-2023',
    category: 'iqac-cell',
    title: 'IQAC Action Taken Report (ATR) 2023',
    session: '2023',
    criterion: 'Resolutions & Implementation',
    file: 'uploads/naac/Action Taken report9-9-23.pdf'
  },
  {
    id: 'iqac-comp-2223',
    category: 'iqac-cell',
    title: 'IQAC Committee Composition & Members',
    session: '2022-23',
    criterion: 'Cell Composition',
    file: 'uploads/naac/IQAC Compostion 2022-23.pdf'
  },
  {
    id: 'iqac-comp-2122',
    category: 'iqac-cell',
    title: 'IQAC Committee Composition & Members',
    session: '2021-22',
    criterion: 'Cell Composition',
    file: 'uploads/naac/composition 2021-22.pdf'
  },
  {
    id: 'iqac-comp-2021',
    category: 'iqac-cell',
    title: 'IQAC Committee Composition & Members',
    session: '2020-21',
    criterion: 'Cell Composition',
    file: 'uploads/naac/Composition of IQAC 2020-21.pdf'
  },
  {
    id: 'iqac-mom-23',
    category: 'iqac-cell',
    title: 'Minutes of Meeting — IQAC Quarterly Review',
    session: '2023',
    criterion: 'Meeting Minutes',
    file: 'uploads/naac/IQAC Meetings 2023.pdf'
  },
  {
    id: 'iqac-mom-2122',
    category: 'iqac-cell',
    title: 'Minutes of Meeting — IQAC Quality Benchmarks',
    session: '2021-22',
    criterion: 'Meeting Minutes',
    file: 'uploads/naac/Minutes of Meeting.pdf'
  },
  {
    id: 'iqac-mom-2021',
    category: 'iqac-cell',
    title: 'Minutes of Meeting — IQAC Strategy & Monitoring',
    session: '2020-21',
    criterion: 'Meeting Minutes',
    file: 'uploads/naac/Minutes of Meeting 20-21.pdf'
  },
  {
    id: 'iqac-mom-1920',
    category: 'iqac-cell',
    title: 'Minutes of Meeting — IQAC Annual Session',
    session: '2019-20',
    criterion: 'Meeting Minutes',
    file: 'uploads/naac/minutes of meetings 2019-20.pdf'
  },
  {
    id: 'iqac-mom-1819',
    category: 'iqac-cell',
    title: 'Minutes of Meeting — IQAC Planning Cell',
    session: '2018-19',
    criterion: 'Meeting Minutes',
    file: 'uploads/naac/Minutes2018-19.pdf'
  },
  {
    id: 'iqac-mom-1718',
    category: 'iqac-cell',
    title: 'Minutes of Meeting — IQAC Annual Session',
    session: '2017-18',
    criterion: 'Meeting Minutes',
    file: 'uploads/naac/minutes of meeting 2017-18.pdf'
  },

  // --- TAB: FEEDBACK ANALYSIS & SSS ---
  {
    id: 'sss-2122',
    category: 'feedback-reports',
    title: 'Student Satisfaction Survey (SSS) Comprehensive Analysis',
    session: '2021-22',
    criterion: 'Criterion 2.7.1',
    file: 'uploads/naac/STUDENT SATISFACTION SURVEY 2021-22.pdf',
    featured: true
  },
  {
    id: 'sss-2021',
    category: 'feedback-reports',
    title: 'Student Satisfaction Survey (SSS) Analysis Report',
    session: '2020-21',
    criterion: 'Criterion 2.7.1',
    file: 'uploads/naac/sss 2020-21.pdf'
  },
  {
    id: 'sss-1920',
    category: 'feedback-reports',
    title: 'Student Satisfaction Survey (SSS) Analysis Report',
    session: '2019-20',
    criterion: 'Criterion 2.7.1',
    file: 'uploads/naac/Student Satisfaction survey 2019-20.pdf'
  },
  {
    id: 'sss-1819',
    category: 'feedback-reports',
    title: 'Student Satisfaction Survey (SSS) Questionnaire & Analysis',
    session: '2018-19',
    criterion: 'Criterion 2.7.1',
    file: 'uploads/naac/2.7.1(SSS) Questionaire and Analysis 2018-19 corrected(1).pdf'
  },
  {
    id: 'sss-1718',
    category: 'feedback-reports',
    title: 'Student Satisfaction Survey (SSS) Analysis Report',
    session: '2017-18',
    criterion: 'Criterion 2.7',
    file: 'uploads/naac/2.7 Student Satisfication Survey 2017-18.pdf'
  },
  {
    id: 'sss-1617',
    category: 'feedback-reports',
    title: 'Student Satisfaction Survey (SSS) Analysis Report',
    session: '2016-17',
    criterion: 'Criterion 2.7',
    file: 'uploads/naac/2.7 SSS 2016-17.pdf'
  },

  // --- TAB: STAFF PUBLICATIONS ---
  {
    id: 'pub-books',
    category: 'staff-publications',
    title: 'Criterion 3.3.2: Books & Book Chapters Published by Faculty',
    session: 'Institutional',
    criterion: 'Criterion 3.3.2',
    file: 'uploads/naac/(3.3.2) Books-chapters published.pdf',
    featured: true
  },
  {
    id: 'pub-papers',
    category: 'staff-publications',
    title: 'Criterion 3.3.1: Research Papers Published in Recognized Journals',
    session: 'Institutional',
    criterion: 'Criterion 3.3.1',
    file: 'uploads/naac/(3.3.1) Research Papers published.pdf',
    featured: true
  }
];

// Direct Stakeholder Online Feedback Links
const feedbackForms = [
  {
    title: "Student's Feedback Form (2022–23)",
    target: 'Current Students',
    desc: 'Collects student perspectives on teaching methodologies, curriculum relevance, lab facilities, and campus climate.',
    url: 'https://forms.gle/eFxDVHvqsJPdj8eM7',
    color: 'border-amber-400 bg-amber-50/50 hover:bg-amber-50',
    badgeColor: 'bg-amber-100 text-amber-900 border-amber-300'
  },
  {
    title: "Student's Feedback Form (2020–21)",
    target: 'Historical Batch Feedback',
    desc: 'Analysis of remote/hybrid learning experiences, student support cells, and institutional responsiveness during pandemic.',
    url: 'https://forms.gle/S5QE8SmZ47aTAtir9',
    color: 'border-blue-400 bg-blue-50/50 hover:bg-blue-50',
    badgeColor: 'bg-blue-100 text-blue-900 border-blue-300'
  },
  {
    title: 'Faculty Feedback Form',
    target: 'Teaching Faculty',
    desc: 'Feedback from academic staff on syllabus design, evaluation patterns, administrative support, and research facilities.',
    url: 'https://forms.gle/czMrbvomtexjUqHW6',
    color: 'border-emerald-400 bg-emerald-50/50 hover:bg-emerald-50',
    badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300'
  },
  {
    title: 'Alumni Feedback Form',
    target: 'College Alumni Network',
    desc: 'Valuable insights from GCDB graduates regarding career readiness, skill alignment with industry, and institution mentorship.',
    url: 'https://forms.gle/6pNV9q4JnMGhituJ8',
    color: 'border-rose-400 bg-rose-50/50 hover:bg-rose-50',
    badgeColor: 'bg-rose-100 text-rose-900 border-rose-300'
  }
];

// Tabs configuration
const categoryTabs = [
  { id: 'aqar', label: 'AQAR Reports', icon: FileText, count: 9 },
  { id: 'ssr', label: 'SSR Reports', icon: BookOpen, count: 2 },
  { id: 'ssr-supporting', label: 'SSR Supporting Documents', icon: Layers, count: 32 },
  { id: 'iqac-cell', label: 'IQAC Composition & Meetings', icon: Users, count: 11 },
  { id: 'feedback-forms', label: 'Feedback Forms', icon: HelpCircle, count: 4, isFormTab: true },
  { id: 'feedback-reports', label: 'Feedback Analysis / SSS', icon: BarChart3, count: 6 },
  { id: 'staff-publications', label: 'Staff Publications', icon: Award, count: 2 }
];

export default function IqacNaacPage() {
  const [activeTab, setActiveTab] = useState('aqar');
  const [searchQuery, setSearchQuery] = useState('');
  const [sessionFilter, setSessionFilter] = useState('all');
  const [lightboxImg, setLightboxImg] = useState(null);

  // Available sessions for filter
  const availableSessions = useMemo(() => {
    const sessions = new Set();
    documentsData.forEach((doc) => {
      if (doc.session && doc.session !== 'Institutional') {
        sessions.add(doc.session);
      }
    });
    return Array.from(sessions).sort().reverse();
  }, []);

  // Filtered documents
  const filteredDocuments = useMemo(() => {
    return documentsData.filter((doc) => {
      // Category filter
      if (doc.category !== activeTab) return false;

      // Session filter
      if (sessionFilter !== 'all' && doc.session !== sessionFilter) return false;

      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchTitle = doc.title.toLowerCase().includes(query);
        const matchCriterion = doc.criterion?.toLowerCase().includes(query) || false;
        const matchSession = doc.session?.toLowerCase().includes(query) || false;
        if (!matchTitle && !matchCriterion && !matchSession) return false;
      }

      return true;
    });
  }, [activeTab, sessionFilter, searchQuery]);

  return (
    <div className="bg-[#FAF9F5] min-h-screen text-slate-800 font-sans selection:bg-[#b1ba61]/20 selection:text-[#b1ba61]">
      
      {/* 1. HERO SECTION (Institutional Deep Crimson + Navy Backdrop) */}
      <section className="relative bg-gradient-to-br from-[#0C1D3F] via-[#12254e] to-[#0A1630] text-white pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden border-b-4 border-[#b1ba61]">
        <div className="absolute inset-0 z-0 opacity-10 bg-phulkari-pattern pointer-events-none" />
        
        {/* Subtle Ambient Glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#CAD182]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#b1ba61]/25 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 mb-6 font-medium">
            <Link to="/" className="flex items-center gap-1 hover:text-[#CAD182] transition-colors">
              <Home size={15} />
              <span>Home</span>
            </Link>
            <ChevronRight size={14} className="text-slate-400" />
            <Link to="/about/overview" className="hover:text-[#CAD182] transition-colors">
              About Us
            </Link>
            <ChevronRight size={14} className="text-slate-400" />
            <span className="text-[#CAD182] font-semibold">IQAC / NAAC Reports</span>
          </nav>

          {/* Hero Header Content */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-white/10 text-[#CAD182] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-white/15 backdrop-blur-xs">
                <ShieldCheck size={14} className="text-[#CAD182]" />
                <span>Internal Quality Assurance Cell (IQAC) & NAAC</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight font-display">
                IQAC / NAAC Reports & Quality Governance
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-200 font-light leading-relaxed">
                Empowering academic excellence, institutional accountability, and holistic student development at Government College Dera Bassi. Access all Self Study Reports (SSR), Annual Quality Assurance Reports (AQAR), governance resolutions, and stakeholder surveys.
              </p>
            </div>

            {/* NAAC Official Seal Card */}
            <div className="shrink-0 bg-white/95 rounded-2xl p-4 sm:p-5 shadow-2xl border-2 border-[#D6DC9F] flex items-center gap-4 max-w-sm">
              <img 
                src="/images/old_site/iqacnaac.jpg" 
                alt="National Assessment and Accreditation Council Seal" 
                className="w-20 sm:w-24 h-auto object-contain shrink-0"
              />
              <div className="text-left">
                <span className="text-[10px] font-black tracking-widest text-[#b1ba61] uppercase block">
                  Accredited Institution
                </span>
                <h4 className="text-sm font-extrabold text-slate-900 leading-snug mt-0.5">
                  NAAC Cycle-3 Grade B++
                </h4>
                <p className="text-[11px] text-slate-600 mt-1 font-medium">
                  Autonomous Quality Assessment by NAAC, Bangalore (UGC)
                </p>
                <a 
                  href={getDocUrl('uploads/naac/NAAC Certificate_Score Sheet 2024.pdf')}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#b1ba61] hover:text-[#3D4117] mt-2 underline underline-offset-2"
                >
                  <Eye size={12} />
                  <span>View Score Sheet (PDF)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Stats Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-8 border-t border-white/15">
            <div className="bg-white/10 rounded-xl p-3.5 backdrop-blur-xs border border-white/10">
              <span className="text-2xl sm:text-3xl font-black text-[#CAD182]">3</span>
              <p className="text-xs text-slate-200 font-semibold mt-0.5 uppercase tracking-wide">NAAC Cycles Completed</p>
            </div>
            <div className="bg-white/10 rounded-xl p-3.5 backdrop-blur-xs border border-white/10">
              <span className="text-2xl sm:text-3xl font-black text-[#CAD182]">B++</span>
              <p className="text-xs text-slate-200 font-semibold mt-0.5 uppercase tracking-wide">Current NAAC Grade (2024)</p>
            </div>
            <div className="bg-white/10 rounded-xl p-3.5 backdrop-blur-xs border border-white/10">
              <span className="text-2xl sm:text-3xl font-black text-[#CAD182]">8+</span>
              <p className="text-xs text-slate-200 font-semibold mt-0.5 uppercase tracking-wide">Years of AQAR Reports</p>
            </div>
            <div className="bg-white/10 rounded-xl p-3.5 backdrop-blur-xs border border-white/10">
              <span className="text-2xl sm:text-3xl font-black text-[#CAD182]">100%</span>
              <p className="text-xs text-slate-200 font-semibold mt-0.5 uppercase tracking-wide">Institutional Transparency</p>
            </div>
          </div>

        </div>
      </section>

      {/* 2. ACCREDITATION PROGRESSION JOURNEY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="text-xs font-bold text-[#b1ba61] tracking-widest uppercase bg-[#F7F8F0] px-3.5 py-1 rounded-full border border-[#D6DC9F]">
            Institutional Evolution
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 font-display">
            NAAC Accreditation Track Record
          </h2>
          <p className="text-sm text-slate-600 mt-1 font-light">
            Government College Dera Bassi has consistently undergone periodic, comprehensive quality audits by NAAC.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {accreditationCycles.map((cycle, idx) => (
            <div 
              key={idx}
              className={`rounded-2xl p-6 relative transition-all duration-300 shadow-sm hover:shadow-xl ${
                cycle.isCurrent 
                  ? 'bg-gradient-to-b from-white to-[#FFFDF7] border-2 border-[#b1ba61]' 
                  : 'bg-white border border-slate-200'
              }`}
            >
              {cycle.isCurrent && (
                <span className="absolute -top-3 right-6 bg-[#CAD182] text-[#0C1D3F] font-bold text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                  Active Accreditation
                </span>
              )}

              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-slate-500">
                  {cycle.cycle} · {cycle.year}
                </span>
                <span className={`text-2xl sm:text-3xl font-black px-3 py-1 rounded-xl ${
                  cycle.isCurrent 
                    ? 'bg-[#b1ba61] text-[#CAD182]' 
                    : 'bg-slate-100 text-slate-800'
                }`}>
                  Grade {cycle.grade}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mt-4">
                {cycle.score}
              </h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                {cycle.highlight}
              </p>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>Period: {cycle.validity}</span>
                {cycle.certificateDoc && (
                  <a
                    href={getDocUrl(cycle.certificateDoc)}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-[#b1ba61] hover:text-[#3D4117] flex items-center gap-1 underline"
                  >
                    <span>View File</span>
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. PEER TEAM VISIT GALLERY PREVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 mb-6">
            <div>
              <span className="text-xs font-bold text-[#b1ba61] tracking-wider uppercase">
                Inspection Visuals
              </span>
              <h3 className="text-xl font-extrabold text-slate-900 font-display mt-0.5">
                NAAC Peer Team Visit Moments
              </h3>
            </div>
            <Link
              to="/gallery"
              className="text-xs font-bold text-[#b1ba61] hover:text-[#3D4117] inline-flex items-center gap-1.5"
            >
              <span>Explore Complete Photo Gallery</span>
              <ChevronRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {inspectionImages.map((img, idx) => (
              <div 
                key={idx}
                onClick={() => setLightboxImg(img.src)}
                className="group cursor-pointer rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-xs hover:shadow-lg transition-all"
              >
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img 
                    src={img.src} 
                    alt={img.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white/90 text-slate-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5">
                      <Eye size={13} />
                      <span>Click to Enlarge</span>
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <span className="text-[10px] font-bold text-[#b1ba61] uppercase tracking-wider block">
                    {img.date}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 mt-1 line-clamp-1">
                    {img.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {img.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MAIN INTERACTIVE DOCUMENT & REPORTS REPOSITORY */}
      <section id="documents-hub" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20">
        
        {/* Section Heading & Category Tabs */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold text-[#b1ba61] tracking-wider uppercase">
                Official Repository
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display mt-0.5">
                IQAC Document Archive & Reports
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Browse official compliance records, accreditation audits, and institutional resolutions.
              </p>
            </div>

            {/* Live Search Input */}
            <div className="relative w-full lg:w-80">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search document title, criteria..."
                className="w-full pl-10 pr-9 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#b1ba61] focus:bg-white transition-all shadow-2xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Navigation Category Tabs (Horizontal Scrollable on Mobile) */}
          <div className="flex items-center gap-2 overflow-x-auto py-4 scrollbar-none border-b border-slate-100">
            {categoryTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSessionFilter('all');
                  }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#CAD182] text-[#0C1D3F] font-bold shadow-md'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Icon size={15} className={isActive ? 'text-[#0C1D3F]' : 'text-slate-500'} />
                  <span>{tab.label}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
                    isActive ? 'bg-[#0C1D3F]/15 text-[#0C1D3F]' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sub-Filter for SSR Supporting Documents (By Academic Session) */}
          {activeTab === 'ssr-supporting' && (
            <div className="flex items-center gap-2 pt-4 pb-2 flex-wrap">
              <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5 mr-2">
                <Filter size={13} />
                <span>Filter by Session:</span>
              </span>
              <button
                onClick={() => setSessionFilter('all')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  sessionFilter === 'all'
                    ? 'bg-[#CAD182] text-[#0C1D3F] font-bold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                All Sessions
              </button>
              {availableSessions.map((session) => (
                <button
                  key={session}
                  onClick={() => setSessionFilter(session)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    sessionFilter === session
                      ? 'bg-[#CAD182] text-[#0C1D3F] font-bold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {session}
                </button>
              ))}
            </div>
          )}

          {/* TAB CONTENT 1: STAKEHOLDER FEEDBACK FORMS */}
          {activeTab === 'feedback-forms' ? (
            <div className="pt-6">
              <div className="bg-[#F7F8F0] border border-[#D6DC9F] rounded-2xl p-5 mb-6 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <span className="font-bold text-[#b1ba61]">Online Feedback Portal: </span>
                In accordance with NAAC guidelines, Government College Dera Bassi routinely gathers structured feedback on syllabus, infrastructure, and institutional climate from students, faculty, and alumni. Click any form below to record your response.
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {feedbackForms.map((form, idx) => (
                  <div 
                    key={idx}
                    className={`rounded-2xl p-6 border-2 transition-all duration-300 shadow-xs hover:shadow-xl flex flex-col justify-between ${form.color}`}
                  >
                    <div>
                      <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border inline-block mb-3 ${form.badgeColor}`}>
                        {form.target}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900 leading-snug">
                        {form.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                        {form.desc}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between">
                      <span className="text-[11px] text-slate-500 font-medium">Google Forms Portal</span>
                      <a
                        href={form.url}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-[#CAD182] hover:bg-[#B5BD67] text-[#0C1D3F] font-bold font-bold text-xs px-4 py-2 rounded-xl inline-flex items-center gap-1.5 transition-colors shadow-sm"
                      >
                        <span>Open Feedback Form</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* TAB CONTENT 2: DOCUMENTS GRID */
            <div className="pt-6">
              
              {/* If no documents match search */}
              {filteredDocuments.length === 0 ? (
                <div className="py-14 text-center">
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400 mb-3">
                    <Search size={22} />
                  </div>
                  <h4 className="text-sm font-bold text-slate-700">No matching reports found</h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Try clearing your search query or switching to another category tab.
                  </p>
                  <button
                    onClick={() => { setSearchQuery(''); setSessionFilter('all'); }}
                    className="mt-4 px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold text-xs rounded-lg transition-colors"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredDocuments.map((doc) => {
                    const docUrl = getDocUrl(doc.file);
                    return (
                      <div 
                        key={doc.id}
                        className={`rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between group/card ${
                          doc.featured
                            ? 'bg-gradient-to-br from-amber-50/70 to-white border-amber-300 shadow-sm hover:shadow-md'
                            : 'bg-white border-slate-200 hover:border-[#b1ba61]/40 hover:shadow-md'
                        }`}
                      >
                        <div>
                          {/* Top Tag Strip */}
                          <div className="flex items-center justify-between gap-2 mb-2.5">
                            <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                              Session: {doc.session}
                            </span>
                            {doc.isLatest && (
                              <span className="text-[9px] font-black uppercase text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                                <CheckCircle2 size={10} />
                                <span>Latest</span>
                              </span>
                            )}
                            {doc.criterion && !doc.isLatest && (
                              <span className="text-[10px] font-semibold text-[#b1ba61] bg-[#b1ba61]/10 px-2 py-0.5 rounded-md truncate max-w-[150px]">
                                {doc.criterion}
                              </span>
                            )}
                          </div>

                          {/* Title */}
                          <h4 className="text-sm font-bold text-slate-900 group-hover/card:text-[#b1ba61] transition-colors line-clamp-2 leading-snug">
                            {doc.title}
                          </h4>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-[10px] font-semibold text-slate-400 flex items-center gap-1">
                            <FileText size={12} className="text-red-600" />
                            <span>PDF Document</span>
                          </span>

                          <div className="flex items-center gap-2">
                            <a
                              href={docUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-[#b1ba61] text-slate-700 hover:text-white text-xs font-bold transition-colors inline-flex items-center gap-1"
                              title="View Document"
                            >
                              <Eye size={12} />
                              <span>View</span>
                            </a>
                            <a
                              href={docUrl}
                              download
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
                              title="Download PDF"
                            >
                              <Download size={13} />
                            </a>
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}

            </div>
          )}

        </div>
      </section>

      {/* 5. LIGHTBOX MODAL FOR INSPECTION PHOTOS */}
      {lightboxImg && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 select-none backdrop-blur-sm animate-fadeIn"
          onClick={() => setLightboxImg(null)}
        >
          <button
            onClick={() => setLightboxImg(null)}
            className="absolute top-4 right-4 text-white bg-white/20 hover:bg-white/30 rounded-full p-2.5 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X size={20} />
          </button>
          <div 
            className="max-w-4xl max-h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={lightboxImg} 
              alt="NAAC Inspection Full Preview"
              className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
            />
          </div>
        </div>
      )}

    </div>
  );
}
