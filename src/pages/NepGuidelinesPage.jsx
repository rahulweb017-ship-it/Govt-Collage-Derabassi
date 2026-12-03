import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  GraduationCap,
  BookOpen,
  Layers,
  Award,
  CheckCircle2,
  Clock,
  Users,
  FileText,
  Download,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Compass,
  Briefcase,
  HeartPulse,
  Leaf,
  AlertCircle,
  Phone,
  Mail,
  ArrowRight,
  Table2,
  Languages
} from 'lucide-react';

const exitPathways = [
  {
    year: 'Year 1',
    semesters: 'Semesters I & II',
    awardEn: 'UG Certificate',
    awardPa: 'ਸਰਟੀਫਿਕੇਟ',
    requirement:
      'Complete a mandatory 4-credit (120 hours: 30 hrs/credit) Vocational Course / Internship / Apprenticeship (for B.C.A.: min. 8 weeks / 4 credits) before exit.',
    badge: 'Exit Option 1'
  },
  {
    year: 'Year 2',
    semesters: 'Semesters III & IV',
    awardEn: 'UG Diploma',
    awardPa: 'ਡਿਪਲੋਮਾ',
    requirement:
      'Complete a mandatory 4-credit (120 hours) Vocational Course / Internship / Apprenticeship / Capstone Project (for B.C.A.: min. 8 weeks / 4 credits) before exit.',
    badge: 'Exit Option 2'
  },
  {
    year: 'Year 3',
    semesters: 'Semesters V & VI',
    awardEn: 'UG Degree',
    awardPa: 'ਡਿਗਰੀ',
    requirement:
      'Awarded B.A. / B.Sc. / B.Com. / B.C.A. / B.B.A. degree in Major & Minor. Minor is awarded on completing at least 12 credits from a specific Minor in the first 3 years.',
    badge: '3-Year Degree'
  },
  {
    year: 'Year 4',
    semesters: 'Semesters VII & VIII',
    awardEn: 'UG Degree with Honours',
    awardPa: 'ਡਿਗਰੀ ਵਿਦ ਆਨਰਜ਼',
    requirement:
      'Awarded Honours degree in Major & Minor. Minor is awarded on completing at least 16 credits from a specific Minor across all 4 years.',
    badge: '4-Year Honours'
  }
];

const nepComponents = [
  {
    code: 'MAJ / CORE',
    title: 'Major / Core Subjects',
    credits: '4 Credits each',
    schedule: 'Semesters I – VIII',
    description:
      'Core disciplinary depth across 3 Majors (in B.A. & B.Sc. Multidisciplinary) or Single Major specialization (in B.Com., B.C.A., B.B.A.).'
  },
  {
    code: 'MIN / DSE',
    title: 'Minor / Discipline Specific Elective',
    credits: '4 Credits each',
    schedule: 'Semesters I – VIII',
    description:
      'Builds complementary expertise. Requires ≥12 credits in 3 years (or ≥16 credits in 4 years) for award of Minor.'
  },
  {
    code: 'PBI COMP',
    title: 'Punjabi Compulsory',
    credits: '4 Credits each',
    schedule: 'Sem I–VIII (B.C.A.: I–IV)',
    description:
      'Mandatory Punjabi study; students from outside Punjab without Punjabi in 10th/12th or wards of Defence personnel may opt for Punjabi (Basic Knowledge).'
  },
  {
    code: 'AEC',
    title: 'Ability Enhancement Course',
    credits: '2 Credits each',
    schedule: 'Sem I–IV (B.C.A.: I–II)',
    description:
      'English and Modern Indian Languages (Eng-1, Eng-2, Eng-3/MIL-1, Eng-4/MIL-2) focused on linguistic & communication proficiency.'
  },
  {
    code: 'SEC',
    title: 'Skill Enhancement Course',
    credits: '3 Credits (B.C.A.: 4/5/8)',
    schedule: 'Sem I–III (B.C.A.: I–VIII)',
    description:
      'Practical, hands-on, industry-relevant competencies designed to boost employability and workplace readiness.'
  },
  {
    code: 'IDC / MDC',
    title: 'Inter / Multi-Disciplinary Course',
    credits: '3 Credits each',
    schedule: 'Sem I, II & IV (B.C.A.: I, VII)',
    description:
      'Broadens academic perspective across allied domains beyond a student’s primary Major disciplines.'
  },
  {
    code: 'VAC',
    title: 'Value Added Course',
    credits: '2 Credits each',
    schedule: 'Semesters I – IV',
    description:
      'Common foundational courses across all UG programmes building ethical, health, environmental, and civic awareness.'
  },
  {
    code: 'IT / CS / INTRN',
    title: 'Internship / Field Work / Project',
    credits: '4 Credits (120 Hours)',
    schedule: 'Mandatory (Sem V / Exit)',
    description:
      'Summer Internship, Community Service, Field-Based Learning, Minor Project, or Vocational Course (30 hrs × 4 credits = 120 hrs; B.C.A.: 8 weeks).'
  }
];

const vacCourses = [
  {
    semester: 'Semester 1',
    semPa: 'ਸਮੈਸਟਰ 1',
    titleEn: 'Environment & Road Safety',
    titlePa: 'ਇਨਵਾਇਰਮੈਂਟ ਐਂਡ ਰੋਡ ਸੇਫ਼ਟੀ',
    credits: '2 Credits',
    icon: Leaf
  },
  {
    semester: 'Semester 2',
    semPa: 'ਸਮੈਸਟਰ 2',
    titleEn: 'Drug Abuse',
    titlePa: 'ਡਰੱਗ ਅਬਿਊਜ਼',
    credits: '2 Credits',
    icon: ShieldCheck
  },
  {
    semester: 'Semester 3',
    semPa: 'ਸਮੈਸਟਰ 3',
    titleEn: 'Yoga & Meditation',
    titlePa: 'ਯੋਗਾ ਐਂਡ ਮੈਡੀਟੇਸ਼ਨ',
    credits: '2 Credits',
    icon: Sparkles
  },
  {
    semester: 'Semester 4',
    semPa: 'ਸਮੈਸਟਰ 4',
    titleEn: 'Nutrition & Dietetics',
    titlePa: 'ਨਿਊਟ੍ਰੀਸ਼ਨ ਐਂਡ ਡਾਈਟੇਟਿਕਸ',
    credits: '2 Credits',
    icon: HeartPulse
  }
];

const baSubjectGroups = [
  {
    group: 'Group 1 (ਵਿਸ਼ਾ-ਜੁੱਟ : 1)',
    subjects: ['Punjabi Literature (ਪੰਜਾਬੀ ਸਾਹਿਤ)', 'Hindi Literature (ਹਿੰਦੀ ਸਾਹਿਤ)', 'English Literature (ਅੰਗਰੇਜ਼ੀ ਸਾਹਿਤ)', 'Political Science (ਰਾਜਨੀਤੀ ਵਿਗਿਆਨ)']
  },
  {
    group: 'Group 2 (ਵਿਸ਼ਾ-ਜੁੱਟ : 2)',
    subjects: ['Fine Arts (ਫਾਈਨ ਆਰਟਸ)', 'Economics (ਅਰਥ ਸ਼ਾਸਤਰ)', 'Sociology (ਸਮਾਜ ਸ਼ਾਸਤਰ)']
  },
  {
    group: 'Group 3 (ਵਿਸ਼ਾ-ਜੁੱਟ : 3)',
    subjects: ['Geography (ਭੂਗੋਲ)', 'Music Vocal (ਸੰਗੀਤ ਗਾਇਣ)', 'Computer Application (ਕੰਪਿਊਟਰ ਐਪਲੀਕੇਸ਼ਨ)']
  },
  {
    group: 'Group 4 (ਵਿਸ਼ਾ-ਜੁੱਟ : 4)',
    subjects: ['Public Administration (ਲੋਕ ਪ੍ਰਸ਼ਾਸਨ)', 'Home Science (ਹੋਮ ਸਾਇੰਸ)', 'Physical Education (ਸਰੀਰਕ ਸਿੱਖਿਆ)', 'History (ਇਤਿਹਾਸ)', 'Mathematics (ਗਣਿਤ)']
  }
];

const programmesData = {
  ba: {
    id: 'ba',
    shortName: 'B.A. / B.A. (Hons)',
    titleEn: 'B.A. / B.A. (Honours) — Multidisciplinary UG Programme',
    titlePa: 'ਬੀ.ਏ. / ਬੀ.ਏ. (ਆਨਰਜ਼) — ਮਲਟੀ-ਡਿਸੀਪਲਿਨਰੀ ਯੂਜੀ ਪ੍ਰੋਗਰਾਮ',
    stream: 'Social Sciences / Languages / Performing Arts / CSM',
    seats: '500 Seats (Regular) • +50 Seats in B.A. (Aesthetic & Beauty Therapy — HEIS)',
    duration: '4 Years (8 Semesters)',
    eligibility: [
      '10+2 or equivalent examination passed from a recognized board/institution.',
      'Students holding PSEB Senior Secondary (10+2) pass certificates under the Hunar Sikhya School Programme are also eligible.'
    ],
    nepRules: [
      'Choose 1 subject from each of the 4 Subject Groups (total 4 subjects): 3 Majors + 1 Minor according to student preference.',
      'Semester I students study 9 subjects: 3 Majors, 1 Minor, Punjabi Compulsory (or Basic Knowledge), AEC, VAC, IDC/MDC, and SEC.',
      'Major, Minor & Punjabi Compulsory carry 4 credits each; IDC/MDC & SEC carry 3 credits each; AEC & VAC carry 2 credits each.',
      'AEC & VAC run in Semesters I–IV; SEC runs in Semesters I–III; IDC/MDC runs in Semesters I, II & IV.',
      'Mandatory Internship / Community Service / Field-Based Learning / Minor Project / Vocational Course of 4 credits (30 hrs × 4 = 120 hours).'
    ],
    columns: ['Semester', 'MAJ-A (4)', 'MAJ-B (4)', 'MAJ-C (4)', 'MIN (4)', 'IDC/MDC (3)', 'AEC (2)', 'SEC (3)', 'VAC (2)', 'Pbi. Comp** (4)', 'Total'],
    rows: [
      { sem: 'I', cells: ['MAJ-A-1', 'MAJ-B-1', 'MAJ-C-1', 'Min-1', 'IDC/MDC-1', 'Eng-1', 'SEC-1', 'VAC-1', 'PBI-1'], total: '30' },
      { sem: 'II', cells: ['MAJ-A-2', 'MAJ-B-2', 'MAJ-C-2', 'Min-2', 'IDC/MDC-2', 'Eng-2', 'SEC-2', 'VAC-2', 'PBI-2'], total: '30' },
      { milestone: 'Exit after 1st Year: Complete Vocational Course / Internship / Apprenticeship of 4 credits (30 hours × 4 = 120 hours) for award of UG CERTIFICATE COURSE.' },
      { sem: 'III', cells: ['MAJ-A-3', 'MAJ-B-3', 'MAJ-C-3', 'Min-3', '—', 'Eng-3 / MIL-1', 'SEC-3', 'VAC-3', 'PBI-3'], total: '27' },
      { sem: 'IV', cells: ['MAJ-A-4', 'MAJ-B-4', 'MAJ-C-4', 'Min-4', 'IDC/MDC-3', 'Eng-4 / MIL-2', '—', 'VAC-4', 'PBI-4'], total: '27' },
      { milestone: 'Exit after 2nd Year: Complete Vocational Course / Internship / Apprenticeship of 4 credits (30 hours × 4 = 120 hours) for award of UG DIPLOMA COURSE.' },
      { sem: 'V', cells: ['MAJ-A-5', 'MAJ-B-5', 'MAJ-C-5', 'Min-5', '—', '—', 'IT/CS*', '—', 'PBI-5'], total: '20+4*' },
      { sem: 'VI', cells: ['MAJ-A-6, MAJ-A-7', 'MAJ-B-6', 'MAJ-C-6', 'Min-6', '—', '—', '—', '—', 'PBI-6'], total: '24' },
      { milestone: 'After 3 Years: Awarded B.A. Degree in Major and Minor (Minor awarded if candidate completes at least 12 credits from a specific Minor in the first three years).' },
      { sem: 'VII', cells: ['MAJ-A-8', 'MAJ-B-7, MAJ-B-8', 'MAJ-C-7', 'Min-7', '—', '—', '—', '—', 'PBI-7'], total: '24' },
      { sem: 'VIII', cells: ['MAJ-A-9', 'MAJ-B-9', 'MAJ-C-8, MAJ-C-9', 'Min-8', '—', '—', '—', '—', 'PBI-8'], total: '24' },
      { milestone: 'After 4 Years: Awarded B.A. (Honours) Degree with Major and Minor (Minor awarded if candidate completes at least 16 credits from a specific Minor in the first four years).' }
    ],
    showBaGroups: true
  },
  bsc: {
    id: 'bsc',
    shortName: 'B.Sc. / B.Sc. (Hons)',
    titleEn: 'B.Sc. / B.Sc. (Honours) — Multidisciplinary UG Programme',
    titlePa: 'ਬੀ.ਐੱਸ.ਸੀ. / ਬੀ.ਐੱਸ.ਸੀ. (ਆਨਰਜ਼) — ਮਲਟੀ-ਡਿਸੀਪਲਿਨਰੀ ਯੂਜੀ ਪ੍ਰੋਗਰਾਮ',
    stream: 'Life Sciences / Physical Sciences / Computer Sciences',
    seats: '30 Seats (Regular)',
    duration: '4 Years (8 Semesters)',
    eligibility: [
      'Candidate must have passed 10+2 examination with Science subjects from a recognized board/institution.'
    ],
    availableSubjects: [
      { title: 'Physical Sciences (ਫਿਜ਼ੀਕਲ ਸਾਇੰਸਜ਼)', items: ['Physics (ਫਿਜ਼ਿਕਸ)', 'Chemistry (ਕੈਮਿਸਟਰੀ)', 'Mathematics (ਮੈਥ)'] },
      { title: 'Computer Science (ਕੰਪਿਊਟਰ ਸਾਇੰਸ)', items: ['Computer Science (ਕੰਪਿਊਟਰ ਸਾਇੰਸ)', 'Information Technology (ਇਨਫਾਰਮੇਸ਼ਨ ਟੈਕਨਾਲੋਜੀ)'] }
    ],
    nepRules: [
      'Students choose 3 Major subjects and 1 Minor subject along with Punjabi Compulsory (4 credits each).',
      'AEC & VAC carry 2 credits each and are taught in the first 4 semesters (Sem I–IV).',
      'SEC carries 3 credits (taught in Semesters I–III) and IDC/MDC carries 3 credits (taught in Semesters I, II & IV).',
      'Mandatory Internship / Community Service / Field-Based Learning / Minor Project / Vocational Course (30 hrs × 4 credits = 120 hours) for every student.'
    ],
    columns: ['Semester', 'MAJ-A (4)', 'MAJ-B (4)', 'MAJ-C (4)', 'MIN (4)', 'IDC/MDC (3)', 'AEC (2)', 'SEC (3)', 'VAC (2)', 'Pbi. Comp** (4)', 'Total'],
    rows: [
      { sem: 'I', cells: ['MAJ-A-1', 'MAJ-B-1', 'MAJ-C-1', 'Min-1', 'IDC/MDC-1', 'Eng-1', 'SEC-1', 'VAC-1', 'PBI-1'], total: '30' },
      { sem: 'II', cells: ['MAJ-A-2', 'MAJ-B-2', 'MAJ-C-2', 'Min-2', 'IDC/MDC-2', 'Eng-2', 'SEC-2', 'VAC-2', 'PBI-2'], total: '30' },
      { milestone: 'Exit after 1st Year: Complete Vocational Course / Internship / Apprenticeship of 4 credits (30 hours × 4 = 120 hours) for award of UG CERTIFICATE COURSE.' },
      { sem: 'III', cells: ['MAJ-A-3', 'MAJ-B-3', 'MAJ-C-3', 'Min-3', '—', 'Eng-3 / MIL-1', 'SEC-3', 'VAC-3', 'PBI-3'], total: '27' },
      { sem: 'IV', cells: ['MAJ-A-4', 'MAJ-B-4', 'MAJ-C-4', 'Min-4', 'IDC/MDC-3', 'Eng-4 / MIL-2', '—', 'VAC-4', 'PBI-4'], total: '27' },
      { milestone: 'Exit after 2nd Year: Complete Vocational Course / Internship / Apprenticeship of 4 credits (30 hours × 4 = 120 hours) for award of UG DIPLOMA COURSE.' },
      { sem: 'V', cells: ['MAJ-A-5', 'MAJ-B-5', 'MAJ-C-5', 'Min-5', '—', '—', 'IT/CS*', '—', 'PBI-5'], total: '20+4*' },
      { sem: 'VI', cells: ['MAJ-A-6, MAJ-A-7', 'MAJ-B-6', 'MAJ-C-6', 'Min-6', '—', '—', '—', '—', 'PBI-6'], total: '24' },
      { milestone: 'After 3 Years: Awarded B.Sc. Degree in Major and Minor (Minor awarded if candidate completes at least 12 credits from a specific Minor in the first three years).' },
      { sem: 'VII', cells: ['MAJ-A-8', 'MAJ-B-7, MAJ-B-8', 'MAJ-C-7', 'Min-7', '—', '—', '—', '—', 'PBI-7'], total: '24' },
      { sem: 'VIII', cells: ['MAJ-A-9', 'MAJ-B-9', 'MAJ-C-8, MAJ-C-9', 'Min-8', '—', '—', '—', '—', 'PBI-8'], total: '24' },
      { milestone: 'After 4 Years: Awarded B.Sc. (Honours) Degree with Major and Minor (Minor awarded if candidate completes at least 16 credits from a specific Minor in the first four years).' }
    ]
  },
  bcom: {
    id: 'bcom',
    shortName: 'B.Com. / B.Com. (Hons)',
    titleEn: 'B.Com. / B.Com. (Honours) — Single Major UG Programme',
    titlePa: 'ਬੀ.ਕਾਮ / ਬੀ.ਕਾਮ (ਆਨਰਜ਼) — ਸਿੰਗਲ ਮੇਜਰ ਯੂਜੀ ਪ੍ਰੋਗਰਾਮ',
    stream: 'Commerce & Management (Regular + Self-Financing HEIS)',
    seats: '60 Seats (Regular) + 60 Seats (Self-Financing HEIS)',
    duration: '4 Years (8 Semesters)',
    eligibility: [
      'Commerce Group: Minimum 40% aggregate marks in 10+2 from a recognized board.',
      'Arts Group: Passed 10+2 with at least 45% marks including any two of Mathematics, Economics, or Management.',
      'Any Other Stream: Minimum 50% aggregate marks in 10+2. Admission is strictly based on merit.'
    ],
    nepRules: [
      'Two Major papers in each of Semesters I–IV and four Major papers in each of Semesters V–VIII.',
      'One Minor paper and Punjabi Compulsory taught across all 8 semesters (4 credits each).',
      'AEC & VAC (2 credits each) in Semesters I–IV; SEC (3 credits) in Semesters I–III; IDC/MDC (3 credits) in Semesters I, II & IV.',
      'Mandatory Summer Internship / Community Service / Field-Based Learning / Minor Project / Vocational Course (30 hrs × 4 credits = 120 hours).'
    ],
    columns: ['Semester', 'MAJ (4 each)', 'MIN (4)', 'IDC/MDC (3)', 'AEC (2)', 'SEC (3)', 'VAC (2)', 'Pbi. Comp** (4)', 'Total'],
    rows: [
      { sem: 'I', cells: ['MAJ-1, MAJ-2', 'MIN-1', 'IDC/MDC-1', 'Eng-1', 'SEC-1', 'VAC-1', 'PBI-1'], total: '26' },
      { sem: 'II', cells: ['MAJ-3, MAJ-4', 'MIN-2', 'IDC/MDC-2', 'Eng-2', 'SEC-2', 'VAC-2', 'PBI-2'], total: '26' },
      { milestone: 'Exit after 1st Year: Complete Vocational Course / Internship / Apprenticeship of 4 credits (30 hours × 4 = 120 hours) for award of UG CERTIFICATE COURSE.' },
      { sem: 'III', cells: ['MAJ-5, MAJ-6', 'MIN-3', '—', 'Eng-3 / MIL-1', 'SEC-3', 'VAC-3', 'PBI-3'], total: '23' },
      { sem: 'IV', cells: ['MAJ-7, MAJ-8', 'MIN-4', 'IDC/MDC-3', 'Eng-4 / MIL-2', '—', 'VAC-4', 'PBI-4'], total: '23' },
      { milestone: 'Exit after 2nd Year: Complete Vocational Course / Internship / Apprenticeship of 4 credits (30 hours × 4 = 120 hours) for award of UG DIPLOMA COURSE.' },
      { sem: 'V', cells: ['MAJ-9, MAJ-10, MAJ-11, MAJ-12', 'MIN-5', '—', '—', 'IT/CS*', '—', 'PBI-5'], total: '24+4*' },
      { sem: 'VI', cells: ['MAJ-13, MAJ-14, MAJ-15, MAJ-16', 'MIN-6', '—', '—', '—', '—', 'PBI-6'], total: '24' },
      { milestone: 'After 3 Years: Awarded B.Com. Degree in specific Major and Minor (Minor awarded if candidate completes at least 12 credits from a specific Minor in the first three years).' },
      { sem: 'VII', cells: ['MAJ-17, MAJ-18, MAJ-19, MAJ-20', 'MIN-7', '—', '—', '—', '—', 'PBI-7'], total: '24' },
      { sem: 'VIII', cells: ['MAJ-21, MAJ-22, MAJ-23, MAJ-24', 'MIN-8', '—', '—', '—', '—', 'PBI-8'], total: '24' },
      { milestone: 'After 4 Years: Awarded B.Com. (Honours) Degree with specific Major and Minor (Minor awarded if candidate completes at least 16 credits from a specific Minor in the first four years).' }
    ]
  },
  bca: {
    id: 'bca',
    shortName: 'B.C.A. / B.C.A. (Hons)',
    titleEn: 'B.C.A. / B.C.A. (Honours) — Single Major UG Programme (AICTE Model)',
    titlePa: 'ਬੀ.ਸੀ.ਏ. / ਬੀ.ਸੀ.ਏ. (ਆਨਰਜ਼) — ਏ.ਆਈ.ਸੀ.ਟੀ.ਈ. ਮਾਡਲ ਪਾਠਕ੍ਰਮ',
    stream: 'Computer Applications (Self-Financing — HEIS)',
    seats: '57 Seats (Self-Financing HEIS)',
    duration: '4 Years (8 Semesters)',
    eligibility: [
      'Students who have passed 10+2 examination from a recognized board are eligible for admission.'
    ],
    nepRules: [
      'Structured as per the AICTE Model Curriculum under Punjabi University, Patiala.',
      'Core Courses (4 credits): 2 papers in Sem I; 3 papers each in Sem II, III & IV; 1 paper each in Sem V, VI & VII.',
      'Discipline Specific Electives (DSE — 4 credits): 1 each in Sem III–IV; 3 each in Sem V–VI; 2 in Sem VII; 3 in Sem VIII.',
      'Multi-Disciplinary Electives (MDE — 3 credits) in Sem I & VII; VAC (2 cr) & Punjabi Compulsory (4 cr) in Sem I–IV; AEC (2 cr) in Sem I–II.',
      'Mandatory 8-week Summer Internship / Capstone Project (4 credits) for all students.'
    ],
    columns: ['Semester', 'CORE (4)', 'DSE (4)', 'MDE (3)', 'AEC (2)', 'SEC (4/5/8)', 'VAC (2)', 'Pbi. Comp** (4)', 'Total'],
    rows: [
      { sem: 'I', cells: ['Core-1, Core-2', '—', 'MDE-1', 'Eng-1', 'SEC-1 (5)', 'VAC-1', 'PBI-1'], total: '24' },
      { sem: 'II', cells: ['Core-3, Core-4, Core-5', '—', '—', 'Eng-2', 'SEC-2 (5)', 'VAC-2', 'PBI-2'], total: '25' },
      { milestone: 'Exit after 1st Year: Awarded UG Certificate in Computer Applications on completing 04 additional credits (min. 08 weeks Vocational Course / Internship / Apprenticeship / Community Engagement after Sem II).' },
      { sem: 'III', cells: ['Core-6, Core-7, Core-8', 'DSE-1', '—', '—', 'SEC-3 (5)', 'VAC-3', 'PBI-3'], total: '27' },
      { sem: 'IV', cells: ['Core-9, Core-10, Core-11', 'DSE-2', '—', '—', 'SEC-4 (5)', 'VAC-4', 'PBI-4'], total: '27' },
      { milestone: 'Exit after 2nd Year: Awarded UG Diploma in Computer Applications on completing 04 additional credits (min. 08 weeks Internship / Vocational / Capstone Project after Sem IV).' },
      { sem: 'V', cells: ['Core-12', 'DSE-3, DSE-4, DSE-5', '—', '—', 'SEC-5 (5), Intrn/CP*', '—', '—'], total: '21+4*' },
      { sem: 'VI', cells: ['Core-13', 'DSE-6, DSE-7, DSE-8', '—', '—', 'SEC-6 (4)', '—', '—'], total: '20' },
      { milestone: 'After 3 Years: Candidate is awarded a degree of Bachelor in Computer Applications (B.C.A.).' },
      { sem: 'VII', cells: ['Core-14', 'DSE-9, DSE-10', 'MDE-2', '—', 'SEC-7 (5)', '—', '—'], total: '21' },
      { sem: 'VIII', cells: ['—', 'DSE-11, DSE-12, DSE-13', '—', '—', 'SEC-8 (8)', '—', '—'], total: '20' },
      { milestone: 'After 4 Years: Candidate is awarded a degree of Bachelor in Computer Applications (Honours).' }
    ]
  },
  bba: {
    id: 'bba',
    shortName: 'B.B.A. / B.B.A. (Hons)',
    titleEn: 'B.B.A. / B.B.A. (Honours) — Business Process Re-engineering & Management',
    titlePa: 'ਬੀ.ਬੀ.ਏ. / ਬੀ.ਬੀ.ਏ. (ਆਨਰਜ਼) — ਬਿਜ਼ਨਸ ਪ੍ਰੋਸੈਸ ਰੀਇੰਜੀਨੀਅਰਿੰਗ ਐਂਡ ਮੈਨੇਜਮੈਂਟ',
    stream: 'Management & Business Re-engineering (Self-Financing — HEIS)',
    seats: '50 Seats (Self-Financing HEIS)',
    duration: '4 Years (8 Semesters)',
    eligibility: [
      'Students who have passed 10+2 examination from a recognized board are eligible.',
      'Minimum 50% marks in 10+2 for General category candidates and minimum 45% marks for SC/ST category candidates.'
    ],
    nepRules: [
      'Full 4-Year (8-Semester) NEP 2020 undergraduate management programme affiliated to Punjabi University, Patiala under HEIS.',
      'Follows the complete Multiple Entry–Multiple Exit structure: Year 1 UG Certificate, Year 2 UG Diploma, Year 3 B.B.A. Degree, and Year 4 B.B.A. (Honours) Degree.',
      'Integrates core management fundamentals, business process re-engineering, Value Added Courses (VAC), Skill Enhancement Courses (SEC), and mandatory industry internship / project exposure.'
    ],
    columns: ['Academic Year', 'Semesters', 'NEP 2020 Award / Qualification', 'Key Requirement'],
    rows: [
      { sem: 'Year 1', cells: ['Semesters I & II', 'UG Certificate', 'Pass Year 1 + mandatory 4-credit Vocational / Internship exit module'] },
      { sem: 'Year 2', cells: ['Semesters III & IV', 'UG Diploma', 'Pass Year 2 + mandatory 4-credit Vocational / Internship exit module'] },
      { sem: 'Year 3', cells: ['Semesters V & VI', 'B.B.A. Degree', 'Successful completion of 3 years as per Punjabi University curriculum'] },
      { sem: 'Year 4', cells: ['Semesters VII & VIII', 'B.B.A. (Honours) Degree', 'Successful completion of 4 years (8 semesters) with Honours specialization'] }
    ]
  }
};

const essentialRules = [
  {
    titleEn: 'Subject Change Policy (B.A. Semester I)',
    titlePa: 'ਵਿਸ਼ਾ ਬਦਲਣ ਸਬੰਧੀ ਨਿਯਮ',
    detail:
      'B.A. Semester I students may change subjects within 15 days of commencement of classes as per Prospectus subject groups with Principal approval. Major subjects cannot be changed in subsequent semesters.'
  },
  {
    titleEn: 'Punjabi Compulsory Exemption Rule',
    titlePa: 'ਪੰਜਾਬੀ ਲਾਜ਼ਮੀ (ਮੁੱਢਲਾ ਗਿਆਨ) ਵਿਸ਼ੇਸ਼ ਨਿਯਮ',
    detail:
      'Students who passed Class 10th and 12th from outside Punjab without Punjabi Compulsory, or children of Defence personnel, may opt for Punjabi Compulsory (Basic Knowledge / ਮੁੱਢਲਾ ਗਿਆਨ).'
  },
  {
    titleEn: 'Minimum Enrolment Requirement',
    titlePa: 'ਘੱਟੋ-ਘੱਟ ਵਿਦਿਆਰਥੀ ਗਿਣਤੀ',
    detail:
      'During an academic session, any class or elective subject will be started only if a minimum of 10 students are admitted to it.'
  },
  {
    titleEn: 'Semester Promotion & 75% Attendance',
    titlePa: 'ਪ੍ਰਮੋਸ਼ਨ ਅਤੇ 75% ਹਾਜ਼ਰੀ ਨਿਯਮ',
    detail:
      'Admission to Semesters III and V requires clearing at least 50% papers of previous semesters. Minimum 75% attendance in every subject and at least 2 assignments per subject per semester are mandatory.'
  }
];

export default function NepGuidelinesPage() {
  const [activeCourse, setActiveCourse] = useState('ba');
  const [overviewLang, setOverviewLang] = useState('bilingual'); // 'bilingual' | 'punjabi' | 'english'

  const currentCourse = programmesData[activeCourse];

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-800 font-sans selection:bg-[#CAD182]/30 selection:text-[#0C1D3F]">
      {/* 1. HERO BANNER */}
      <section className="relative bg-[#0C1D3F] text-white pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden border-b-4 border-[#CAD182]">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#CAD182]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-phulkari-pattern opacity-10 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 mb-6 sm:mb-8 font-medium">
            <Link to="/" className="flex items-center gap-1 hover:text-[#CAD182] transition-colors">
              <Home size={15} />
              <span>Home</span>
            </Link>
            <ChevronRight size={14} className="text-slate-400" />
            <span className="text-slate-300">Academics</span>
            <ChevronRight size={14} className="text-slate-400" />
            <span className="text-[#CAD182] font-semibold">NEP Guidelines</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                  <GraduationCap size={14} />
                  <span>National Education Policy 2020</span>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/10 text-white px-3.5 py-1 rounded-full text-xs font-semibold border border-white/20">
                  <BookOpen size={13} className="text-[#CAD182]" />
                  <span>Prospectus 2026–27 • Punjabi University, Patiala</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-display">
                NEP 2020 Guidelines &amp; Credit Framework
              </h1>

              <p className="font-gurmukhi text-lg sm:text-2xl text-[#E5C07B] font-semibold">
                ਰਾਸ਼ਟਰੀ ਸਿੱਖਿਆ ਨੀਤੀ (ਐੱਨ.ਈ.ਪੀ. 2020) ਦਿਸ਼ਾ-ਨਿਰਦੇਸ਼ • ਅਕਾਦਮਿਕ ਪ੍ਰੋਗਰਾਮ (ਸੈਸ਼ਨ 2026–27)
              </p>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                Official NEP 2020 curriculum guidelines, 4-Year / 8-Semester Multiple Entry–Multiple Exit pathways, mandatory Value Added Courses (VAC), and complete semester-wise credit tables for all Undergraduate programmes at Government College, Dera Bassi.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#course-credit-structures"
                  className="inline-flex items-center gap-2 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all"
                >
                  <Table2 size={16} />
                  <span>Course-Wise NEP Credit Tables</span>
                </a>
                <a
                  href="/images/prospectus/Prospectus-GCDB-2026-27.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl border border-white/25 backdrop-blur-xs transition-all"
                >
                  <Download size={15} className="text-[#CAD182]" />
                  <span>Prospectus 2026–27 (PDF)</span>
                </a>
              </div>
            </div>

            {/* Right Quick Summary Card */}
            <div className="lg:col-span-4">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 space-y-4 shadow-2xl">
                <div className="text-xs font-black uppercase tracking-wider text-[#CAD182] flex items-center gap-2">
                  <Sparkles size={14} />
                  <span>NEP 2020 At a Glance</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: '4 Yrs', label: '8-Semester UG Honours' },
                    { value: '4 Exits', label: 'Cert • Dip • Deg • Hons' },
                    { value: '120 Hrs', label: 'Mandatory 4-Cr Internship' },
                    { value: '4 VACs', label: 'Sem I–IV Common Courses' }
                  ].map((stat, idx) => (
                    <div
                      key={idx}
                      className="bg-white/5 border border-white/10 rounded-2xl p-3.5 text-center"
                    >
                      <div className="text-xl sm:text-2xl font-black text-[#CAD182]">{stat.value}</div>
                      <div className="text-[11px] text-slate-200 font-medium mt-0.5 leading-snug">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-white/15 text-xs text-slate-200 flex items-center justify-between">
                  <span>NEP In-Charges:</span>
                  <span className="font-bold text-white">Shri Avtar Singh &amp; Smt. Sushma</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-16">
        {/* 2. OFFICIAL NEP 2020 OVERVIEW FROM PROSPECTUS 2026-27 (PDF PAGE 7 / PRINTED PAGE 5) */}
        <section className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F]">
                <Compass size={14} />
                <span>Prospectus 2026–27 • Academic Framework</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
                NEP 2020 Multidisciplinary Academic Vision
              </h2>
            </div>

            {/* Language View Switcher */}
            <div className="inline-flex items-center gap-1 bg-[#FAF9F5] p-1 rounded-xl border border-slate-200 self-start">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 px-2">
                <Languages size={13} className="text-[#5C6225]" />
              </span>
              {[
                { id: 'bilingual', label: 'Bilingual' },
                { id: 'punjabi', label: 'ਪੰਜਾਬੀ' },
                { id: 'english', label: 'English' }
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setOverviewLang(m.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    overviewLang === m.id
                      ? 'bg-[#0C1D3F] text-white shadow-2xs'
                      : 'text-slate-600 hover:text-[#0C1D3F]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {(overviewLang === 'bilingual' || overviewLang === 'punjabi') && (
              <div
                className={`bg-[#FAF9F5] rounded-2xl p-6 border border-[#D6DC9F]/80 space-y-3.5 ${
                  overviewLang === 'punjabi' ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="font-gurmukhi text-lg font-bold text-[#0C1D3F]">
                  ਅਕਾਦਮਿਕ ਪ੍ਰੋਗਰਾਮ — ਐੱਨ.ਈ.ਪੀ. 2020 ਅਨੁਕੂਲ ਸਿੱਖਿਆ
                </div>
                <p className="font-gurmukhi text-[15px] text-slate-800 leading-[1.9]">
                  ਸਰਕਾਰੀ ਕਾਲਜ ਡੇਰਾ ਬੱਸੀ ਵਿੱਚ ਪੜ੍ਹਾਏ ਜਾ ਰਹੇ ਅਕਾਦਮਿਕ ਪ੍ਰੋਗਰਾਮ ਨਵੀਂ ਸਿੱਖਿਆ ਨੀਤੀ (ਐੱਨ.ਈ.ਪੀ. 2020) ਦੇ ਅਨੁਕੂਲ ਹਨ। ਇਹ ਪ੍ਰੋਗਰਾਮ ਵਿਦਿਆਰਥੀ-ਕੇਂਦਰਿਤ ਦ੍ਰਿਸ਼ਟੀਕੋਣ ’ਤੇ ਆਧਾਰਿਤ ਹਨ, ਜਿਨ੍ਹਾਂ ਦਾ ਉਦੇਸ਼ ਸਿਰਫ਼ ਪਾਠਕ੍ਰਮਕ ਗਿਆਨ ਤੋਂ ਇਲਾਵਾ ਵਿਅਕਤੀਗਤ ਵਿਕਾਸ, ਰੋਜ਼ਗਾਰ ਯੋਗਤਾ ਅਤੇ ਸਮਾਜਿਕ ਜ਼ਿੰਮੇਵਾਰੀ ਦੀ ਭਾਵਨਾ ਨੂੰ ਵੀ ਮਜ਼ਬੂਤ ਕਰਨਾ ਹੈ।
                </p>
                <p className="font-gurmukhi text-[15px] text-slate-800 leading-[1.9]">
                  ਮਲਟੀ-ਡਿਸੀਪਲਿਨਰੀ ਅੱਪ੍ਰੋਚ ਰਾਹੀਂ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਆਪਣੀ ਰੁਚੀ ਅਤੇ ਕਰੀਅਰ ਟੀਚਿਆਂ ਅਨੁਸਾਰ ਵਿਸ਼ਿਆਂ ਦੀ ਚੋਣ ਕਰਨ ਦੀ ਆਜ਼ਾਦੀ ਮਿਲਦੀ ਹੈ। ਮੇਜਰ ਅਤੇ ਮਾਈਨਰ ਵਿਸ਼ਿਆਂ ਦੀ ਲਚਕੀਲੀ ਚੋਣ ਦੇ ਨਾਲ-ਨਾਲ ਏਬਿਲਟੀ ਇਨਹਾਂਸਮੈਂਟ, ਸਕਿੱਲ ਇਨਹਾਂਸਮੈਂਟ, ਵੈਲਿਊ ਐਡਡ ਅਤੇ ਇੰਟਰ/ਮਲਟੀ ਡਿਸੀਪਲਿਨਰੀ ਕੋਰਸਾਂ ਦਾ ਸਮਾਵੇਸ਼ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਪ੍ਰਯੋਗਾਤਮਕ ਸਿੱਖਿਆ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ।
                </p>
                <p className="font-gurmukhi text-[15px] text-slate-800 leading-[1.9]">
                  ਇਹ ਪ੍ਰੋਗਰਾਮ ਕਰੈਡਿਟ-ਅਧਾਰਿਤ ਪ੍ਰਣਾਲੀ ਦੇ ਤਹਿਤ ਚਲਾਏ ਜਾਂਦੇ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਇੰਟਰਨਸ਼ਿਪ, ਫੀਲਡ ਵਰਕ, ਪ੍ਰੋਜੈਕਟ ਅਤੇ ਕਮਿਊਨਿਟੀ ਸਰਵਿਸ ਵਰਗੀਆਂ ਗਤੀਵਿਧੀਆਂ ਨੂੰ ਵੀ ਮਹੱਤਵਪੂਰਨ ਸਥਾਨ ਦਿੱਤਾ ਗਿਆ ਹੈ। ਇਸ ਤਰ੍ਹਾਂ, ਕਾਲਜ ਦਾ ਉਦੇਸ਼ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਸਿਰਫ਼ ਡਿਗਰੀ ਪ੍ਰਾਪਤ ਕਰਵਾਉਣਾ ਨਹੀਂ, ਸਗੋਂ ਉਨ੍ਹਾਂ ਨੂੰ ਭਵਿੱਖ ਦੀਆਂ ਚੁਣੌਤੀਆਂ ਲਈ ਤਿਆਰ ਕਰਨਾ ਹੈ।
                </p>
              </div>
            )}

            {(overviewLang === 'bilingual' || overviewLang === 'english') && (
              <div
                className={`bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-3.5 ${
                  overviewLang === 'english' ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="text-lg font-black text-[#0C1D3F]">
                  Student-Centric, Credit-Based &amp; Experiential Learning
                </div>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  All academic programmes at Government College, Dera Bassi are aligned with the <strong>National Education Policy (NEP) 2020</strong>. Built on a student-centric philosophy, these programmes go beyond classroom theory to cultivate holistic personality development, career employability, and civic responsibility across Arts, Science, Commerce, Computer Applications, and Management.
                </p>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  Through a <strong>Multidisciplinary Approach</strong>, students enjoy flexible choice of <strong>Major and Minor</strong> subjects tailored to their aptitude and career goals, enriched by <strong>Ability Enhancement (AEC)</strong>, <strong>Skill Enhancement (SEC)</strong>, <strong>Value Added (VAC)</strong>, and <strong>Inter/Multi-Disciplinary (IDC/MDC)</strong> courses.
                </p>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  Delivered under a transparent <strong>Credit-Based System</strong>, every UG programme integrates mandatory practical exposure including <strong>Internships, Field-Based Learning, Minor/Capstone Projects, Vocational Courses, and Community Service</strong>—preparing graduates not just for degrees, but for future real-world challenges.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* 3. MULTIPLE ENTRY & MULTIPLE EXIT 4-YEAR PATHWAY */}
        <section className="space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
              <Layers size={14} />
              <span>4-Year / 8-Semester Flexible Structure</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
              Multiple Entry &amp; Multiple Exit Pathways
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Applicable across all NEP 2020 Undergraduate programmes — B.A., B.Sc., B.Com., B.C.A., and B.B.A.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {exitPathways.map((step, idx) => (
              <div
                key={idx}
                className={`rounded-3xl p-6 border flex flex-col justify-between transition-all ${
                  idx === 3
                    ? 'bg-[#0C1D3F] text-white border-[#CAD182]/50 shadow-lg'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-md'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full ${
                        idx === 3
                          ? 'bg-[#CAD182] text-[#0C1D3F]'
                          : 'bg-[#F7F8F0] text-[#5C6225] border border-[#D6DC9F]'
                      }`}
                    >
                      {step.badge}
                    </span>
                    <span className={`text-xs font-bold ${idx === 3 ? 'text-slate-300' : 'text-slate-400'}`}>
                      {step.semesters}
                    </span>
                  </div>

                  <div>
                    <div className={`text-xs font-extrabold uppercase tracking-wider ${idx === 3 ? 'text-[#CAD182]' : 'text-[#5C6225]'}`}>
                      {step.year}
                    </div>
                    <h3 className={`text-xl font-black mt-0.5 ${idx === 3 ? 'text-white' : 'text-[#0C1D3F]'}`}>
                      {step.awardEn}
                    </h3>
                    <div className={`font-gurmukhi text-base font-bold mt-0.5 ${idx === 3 ? 'text-[#E5C07B]' : 'text-[#5C6225]'}`}>
                      {step.awardPa}
                    </div>
                  </div>

                  <p className={`text-xs sm:text-[13px] leading-relaxed ${idx === 3 ? 'text-slate-200' : 'text-slate-600'}`}>
                    {step.requirement}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. MANDATORY VALUE ADDED COURSES (VAC) UNDER NEP 2020 */}
        <section className="bg-[#0C1D3F] text-white rounded-3xl p-7 sm:p-11 shadow-xl relative overflow-hidden border border-slate-700/40">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#CAD182]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#CAD182] bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15">
                  <Award size={14} />
                  <span>Common UG Courses • Semesters I to IV</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  Mandatory Value Added Courses (VAC) under NEP 2020
                </h2>
                <p className="font-gurmukhi text-base sm:text-lg text-[#E5C07B] font-semibold">
                  ‘ਐੱਨ.ਈ.ਪੀ. 2020’ ਅੰਡਰ ਗਰੈਜੂਏਟ ਪੱਧਰ ਲਈ ‘ਵੈਲਿਊ ਐਡਡ ਕੋਰਸ’
                </p>
              </div>
              <span className="text-xs font-bold text-[#0C1D3F] bg-[#CAD182] px-4 py-2 rounded-xl self-start lg:self-auto">
                2 Credits Each • Taught in Semesters I–IV
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {vacCourses.map((vac, idx) => {
                const Icon = vac.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white/5 hover:bg-white/10 border border-white/15 rounded-2xl p-5 transition-all space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-[#CAD182] text-[#0C1D3F] flex items-center justify-center shadow-sm">
                        <Icon size={20} />
                      </div>
                      <span className="text-[11px] font-black uppercase tracking-wider text-[#CAD182] bg-white/10 px-2.5 py-1 rounded-full">
                        {vac.semester}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-base font-black text-white leading-snug">{vac.titleEn}</h3>
                      <div className="font-gurmukhi text-sm font-semibold text-[#E5C07B] mt-1">
                        {vac.titlePa}
                      </div>
                    </div>
                    <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-300 font-semibold">
                      <span className="font-gurmukhi">{vac.semPa}</span>
                      <span>{vac.credits}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. 8 CORE NEP 2020 COURSE COMPONENTS */}
        <section className="space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
              <BookOpen size={14} />
              <span>Curriculum Building Blocks</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
              NEP 2020 Course Categories &amp; Credit Weights
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Understanding the abbreviations used across Punjabi University, Patiala semester-wise NEP credit tables.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {nepComponents.map((comp, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-black text-[#0C1D3F] bg-[#CAD182] px-2.5 py-1 rounded-lg">
                      {comp.code}
                    </span>
                    <span className="text-[11px] font-bold text-[#5C6225]">{comp.credits}</span>
                  </div>
                  <h3 className="text-base font-black text-[#0C1D3F] leading-snug">{comp.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{comp.description}</p>
                </div>
                <div className="pt-2.5 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
                  <Clock size={12} className="text-[#5C6225]" />
                  <span>{comp.schedule}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. INTERACTIVE COURSE-WISE NEP 2020 GUIDELINES & SEMESTER CREDIT TABLES */}
        <section id="course-credit-structures" className="scroll-mt-40 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
                <Table2 size={14} />
                <span>Course-Wise NEP Structure • Prospectus Pages 7–14</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0C1D3F] tracking-tight">
                Programme-Wise NEP 2020 Guidelines &amp; Credit Tables
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2">
                Select any Undergraduate programme below to view its NEP 2020 eligibility, subject rules, and full 8-semester credit distribution table directly from Prospectus 2026–27.
              </p>
            </div>
          </div>

          {/* Course Selector Tabs */}
          <div className="flex flex-wrap items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-2xs">
            {Object.values(programmesData).map((prog) => (
              <button
                key={prog.id}
                type="button"
                onClick={() => setActiveCourse(prog.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                  activeCourse === prog.id
                    ? 'bg-[#0C1D3F] text-[#CAD182] shadow-sm'
                    : 'text-slate-700 hover:bg-[#FAF9F5] hover:text-[#0C1D3F]'
                }`}
              >
                {prog.shortName}
              </button>
            ))}
          </div>

          {/* Active Programme Details Card */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Programme Header Strip */}
            <div className="bg-[#0C1D3F] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <span className="inline-block text-[11px] font-black uppercase tracking-wider bg-[#CAD182] text-[#0C1D3F] px-3 py-1 rounded-full">
                  {currentCourse.stream}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white leading-snug">
                  {currentCourse.titleEn}
                </h3>
                <p className="font-gurmukhi text-base sm:text-lg text-[#E5C07B] font-semibold">
                  {currentCourse.titlePa}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <div className="bg-white/10 border border-white/20 rounded-xl px-4 py-2.5">
                  <div className="text-[10px] uppercase tracking-wider text-slate-300 font-bold">Duration</div>
                  <div className="text-xs sm:text-sm font-black text-white">{currentCourse.duration}</div>
                </div>
                <div className="bg-white/10 border border-white/20 rounded-xl px-4 py-2.5">
                  <div className="text-[10px] uppercase tracking-wider text-slate-300 font-bold">Intake</div>
                  <div className="text-xs sm:text-sm font-black text-[#CAD182]">{currentCourse.seats}</div>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              {/* Eligibility & Key NEP Rules */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 bg-[#FAF9F5] rounded-2xl p-5 border border-[#D6DC9F]/80 space-y-3">
                  <h4 className="text-sm font-black uppercase tracking-wider text-[#0C1D3F] flex items-center gap-2">
                    <GraduationCap size={16} className="text-[#5C6225]" />
                    <span>Eligibility (ਯੋਗਤਾ)</span>
                  </h4>
                  <ul className="space-y-2">
                    {currentCourse.eligibility.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                        <CheckCircle2 size={14} className="text-[#5C6225] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {currentCourse.availableSubjects && (
                    <div className="pt-3 border-t border-[#D6DC9F]/70 space-y-2.5">
                      <div className="text-xs font-black uppercase tracking-wider text-[#0C1D3F]">
                        Subjects Offered in College
                      </div>
                      {currentCourse.availableSubjects.map((grp, gIdx) => (
                        <div key={gIdx} className="text-xs text-slate-700">
                          <span className="font-bold text-[#5C6225]">{grp.title}: </span>
                          <span>{grp.items.join(' · ')}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-7 bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3">
                  <h4 className="text-sm font-black uppercase tracking-wider text-[#0C1D3F] flex items-center gap-2">
                    <Briefcase size={16} className="text-[#5C6225]" />
                    <span>NEP 2020 Structure &amp; Important Notes (ਜ਼ਰੂਰੀ ਨੋਟ)</span>
                  </h4>
                  <ul className="space-y-2">
                    {currentCourse.nepRules.map((rule, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                        <CheckCircle2 size={14} className="text-[#5C6225] shrink-0 mt-0.5" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* B.A. Subject Groups (4 Groups -> Pick 1 from each) */}
              {currentCourse.showBaGroups && (
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="text-base font-black text-[#0C1D3F]">
                      B.A. Subject Groups (Select 1 Subject from Each Group → 3 Majors + 1 Minor)
                    </h4>
                    <span className="font-gurmukhi text-xs font-bold text-[#5C6225]">
                      ਕਾਲਜ ਵਿੱਚ ਉਪਲਬਧ ਵਿਸ਼ਾ-ਜੁੱਟ
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {baSubjectGroups.map((g, gIdx) => (
                      <div
                        key={gIdx}
                        className="bg-[#FAF9F5] rounded-2xl p-4 border border-slate-200 space-y-2"
                      >
                        <div className="text-xs font-black text-[#0C1D3F] bg-[#CAD182]/40 px-2.5 py-1 rounded-lg inline-block">
                          {g.group}
                        </div>
                        <ul className="space-y-1.5 pt-1">
                          {g.subjects.map((sub, sIdx) => (
                            <li key={sIdx} className="text-xs text-slate-700 font-medium flex items-start gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#5C6225] shrink-0 mt-1.5" />
                              <span>{sub}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Semester-Wise NEP Credit Matrix Table */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h4 className="text-base sm:text-lg font-black text-[#0C1D3F]">
                    Semester-Wise NEP 2020 Credit Structure ({currentCourse.shortName})
                  </h4>
                  <span className="text-xs font-semibold text-slate-500">
                    Scroll horizontally on small screens to view all columns →
                  </span>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-2xs">
                  <table className="w-full text-left border-collapse min-w-[760px]">
                    <thead>
                      <tr className="bg-[#0C1D3F] text-white">
                        {currentCourse.columns.map((col, cIdx) => (
                          <th
                            key={cIdx}
                            className="px-3.5 py-3 text-[11px] font-black uppercase tracking-wider border-r border-white/10 last:border-r-0 whitespace-nowrap"
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-xs">
                      {currentCourse.rows.map((row, rIdx) =>
                        row.milestone ? (
                          <tr key={rIdx} className="bg-[#F7F8F0]">
                            <td
                              colSpan={currentCourse.columns.length}
                              className="px-4 py-3 text-xs font-bold text-[#3D4117] border-y border-[#D6DC9F]"
                            >
                              <div className="flex items-start gap-2">
                                <Award size={14} className="text-[#5C6225] shrink-0 mt-0.5" />
                                <span>{row.milestone}</span>
                              </div>
                            </td>
                          </tr>
                        ) : (
                          <tr
                            key={rIdx}
                            className="bg-white hover:bg-slate-50/80 transition-colors"
                          >
                            <td className="px-3.5 py-3 font-black text-[#0C1D3F] bg-slate-50/70 border-r border-slate-200 whitespace-nowrap">
                              {row.sem}
                            </td>
                            {row.cells.map((cell, cellIdx) => (
                              <td
                                key={cellIdx}
                                className="px-3.5 py-3 text-slate-700 font-medium border-r border-slate-100 last:border-r-0"
                              >
                                {cell}
                              </td>
                            ))}
                            {row.total && (
                              <td className="px-3.5 py-3 font-black text-[#0C1D3F] bg-[#FAF9F5] whitespace-nowrap">
                                {row.total}
                              </td>
                            )}
                          </tr>
                        )
                      )}
                    </tbody>
                  </table>
                </div>
                <p className="text-[11px] text-slate-500">
                  *IT/CS or Intrn/CP indicates mandatory 4-credit Internship / Community Service / Capstone Project (120 hours / 8 weeks). **Pbi. Comp denotes Punjabi Compulsory (or Punjabi Compulsory Basic Knowledge where applicable).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. ESSENTIAL NEP ACADEMIC RULES & POLICIES */}
        <section className="space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-3">
              <AlertCircle size={14} />
              <span>Important Prospectus Regulations</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
              Key Academic Rules Under NEP 2020
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {essentialRules.map((rule, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-2"
              >
                <div className="font-gurmukhi text-sm font-bold text-[#5C6225]">{rule.titlePa}</div>
                <h3 className="text-base sm:text-lg font-black text-[#0C1D3F]">{rule.titleEn}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{rule.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 8. OFFICIAL NEP 2020 NODAL DESK & USEFUL LINKS */}
        <section className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] border border-[#D6DC9F] px-3.5 py-1 rounded-full">
                <Users size={13} />
                <span>NEP 2020 Help Desk • Prospectus Page 43</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#0C1D3F]">
                NEP 2020 Nodal Officers &amp; Academic Guidance
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                For guidance regarding Major/Minor combinations, credit transfers, Value Added Courses (VAC), or Multiple Entry–Exit options under Punjabi University, Patiala norms, contact the college NEP 2020 Desk:
              </p>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#D6DC9F]/80">
                <div className="text-[11px] font-black uppercase tracking-wider text-[#5C6225]">
                  NEP 2020 In-Charges (ਐਨ.ਈ.ਪੀ. ਇੰਚਾਰਜ)
                </div>
                <div className="text-sm font-black text-[#0C1D3F] mt-1">
                  Shri Avtar Singh <span className="font-medium text-slate-600">(Department of Punjabi)</span>
                </div>
                <div className="text-sm font-black text-[#0C1D3F] mt-0.5">
                  Smt. Sushma <span className="font-medium text-slate-600">(Department of Mathematics)</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-slate-700 px-1">
                <span className="inline-flex items-center gap-1.5">
                  <Phone size={14} className="text-[#5C6225]" />
                  <strong>01762-295167</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail size={14} className="text-[#5C6225]" />
                  <strong>gcderabassi@gmail.com</strong>
                </span>
              </div>
            </div>

            <div className="lg:col-span-3 flex flex-col gap-3">
              <a
                href="/images/prospectus/Prospectus-GCDB-2026-27.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-[#0C1D3F] hover:bg-[#162B5B] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <FileText size={14} className="text-[#CAD182]" />
                <span>Download Prospectus 2026–27</span>
              </a>
              <a
                href="https://punjabiuniversity.ac.in/indexSyllabi.aspx"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b5bd65] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>Punjabi University Syllabi</span>
                <ExternalLink size={13} />
              </a>
              <Link
                to="/academics/courses-offered"
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-[#0C1D3F] bg-slate-100 hover:bg-slate-200 px-5 py-3 rounded-xl transition-colors"
              >
                <span>View All Courses Offered</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
