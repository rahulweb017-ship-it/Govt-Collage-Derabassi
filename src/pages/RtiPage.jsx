import React from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  FileText,
  Scale,
  Building2,
  Phone,
  Mail,
  Globe,
  Clock,
  ShieldCheck,
  ExternalLink,
  CheckCircle2,
  Users,
  ArrowRight,
  BookOpen
} from 'lucide-react';

const organizationParticulars = [
  { sr: '1.', title: 'Name of the organization', details: 'Government College, Dera Bassi' },
  {
    sr: '2.',
    title: 'Postal address of the organization',
    details:
      'Govt. College and Police Station Road, Bhagat Singh Nagar, Dera Bassi, Distt. S.A.S. Nagar (Mohali), Punjab – 140507'
  },
  {
    sr: '3.',
    title: 'Website',
    details: 'https://gcderabassi.ac.in/',
    href: 'https://gcderabassi.ac.in/'
  },
  {
    sr: '4.',
    title: 'E-mail',
    details: 'gcderabassi@gmail.com / principal.gcdb@punjab.gov.in',
    href: 'mailto:gcderabassi@gmail.com'
  },
  {
    sr: '5.',
    title: 'Phone Number',
    details: '01762-295167, 01762-292287, 01762-280093'
  },
  { sr: '6.', title: 'Affiliation', details: 'Punjabi University, Patiala' },
  { sr: '7.', title: 'The Principal', details: 'Smt. Vinita Rao' },
  { sr: '8.', title: 'AISHE Code & NAAC Grade', details: 'C-22140 · NAAC Accredited Grade B++ (UGC 2(f) & 12(B))' }
];

const rtiOfficers = [
  {
    sr: '1.',
    designation: 'Public Information Officer (PIO)',
    officer: 'The Principal (Smt. Vinita Rao)',
    office: 'Principal’s Office, Government College, Dera Bassi',
    contact: '01762-295167 • principal.gcdb@punjab.gov.in'
  },
  {
    sr: '2.',
    designation: 'College RTI & Administrative Desk',
    officer: 'Office Superintendent / Administrative Office',
    office: 'Administrative Block, Government College, Dera Bassi',
    contact: '01762-295167 • gcderabassi@gmail.com'
  },
  {
    sr: '3.',
    designation: 'First Appellate Authority (FAA)',
    officer: 'Director of Public Instruction (Colleges), Punjab',
    office: 'Department of Higher Education, Government of Punjab, S.A.S. Nagar (Mohali)',
    contact: 'State Higher Education Appellate Authority'
  }
];

const publicDisclosures = [
  { label: 'College History & Profile', to: '/about/history' },
  { label: 'Vision & Mission', to: '/about/vision-mission' },
  { label: 'Annual Duty Committees (2026–27)', to: '/academics/annual-duty' },
  { label: 'IQAC / NAAC B++ Accreditation', to: '/about/naac-report' },
  { label: 'RUSA / PM-USHA Grants & Expenditure', to: '/rusa-pm-usha' },
  { label: 'AISHE Institutional Data (C-22140)', to: '/aishe' },
  { label: 'Admission Rules & Prospectus', to: '/students/admission-rules' },
  { label: 'Anti-Ragging & Sexual Harassment Cell', to: '/students/anti-ragging' }
];

export default function RtiPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-800 font-sans selection:bg-[#CAD182]/30 selection:text-[#0C1D3F]">
      {/* 1. HERO BANNER (SINGLE-COLOR SOLID WHITE HEADING) */}
      <section className="relative bg-[#0C1D3F] text-white pt-10 sm:pt-14 pb-14 sm:pb-16 overflow-hidden border-b-4 border-[#CAD182]">
        <div className="absolute inset-0 bg-phulkari-pattern opacity-10 pointer-events-none" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 font-medium">
            <Link to="/" className="flex items-center gap-1 hover:text-[#CAD182] transition-colors">
              <Home size={15} />
              <span>Home</span>
            </Link>
            <ChevronRight size={14} className="text-slate-400" />
            <span className="text-[#CAD182] font-semibold">RTI</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <span className="inline-flex items-center gap-1.5 bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
              <Scale size={13} />
              <span>Statutory Declaration • Section 4(1)(b)</span>
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white/10 text-white px-3.5 py-1 rounded-full text-xs font-semibold border border-white/20">
              <ShieldCheck size={13} className="text-[#CAD182]" />
              <span>Right to Information Act, 2005</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-display">
            Right to Information (RTI)
          </h1>

          <p className="font-gurmukhi text-lg sm:text-2xl text-[#E5C07B] font-semibold">
            ਸੂਚਨਾ ਦਾ ਅਧਿਕਾਰ (RTI) ਐਕਟ, 2005 • ਸਰਕਾਰੀ ਕਾਲਜ, ਡੇਰਾ ਬੱਸੀ
          </p>

          <p className="text-slate-200 text-sm sm:text-base max-w-3xl leading-relaxed">
            Statutory declaration and proactive public disclosures under Section 4(1)(b) of the Right to Information (RTI) Act, 2005 for Government College, Dera Bassi, District S.A.S. Nagar (Mohali), Punjab.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        {/* 2. STATUTORY DECLARATION & PARTICULARS OF THE ORGANIZATION TABLE */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1.5 border-b border-slate-200 pb-5">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
              Government College, Dera Bassi
            </h2>
            <p className="text-sm sm:text-base font-bold text-[#0C1D3F] underline decoration-[#CAD182] decoration-2 underline-offset-4">
              Statutory Declaration under Section 4 (1) (b) Right to Information (RTI) Act, 2005
            </p>
            <p className="text-xs sm:text-sm font-bold text-slate-600 pt-2">
              The particulars of the organization
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0C1D3F] text-white">
                  <th className="py-3.5 px-4 font-black w-20">Sr. No.</th>
                  <th className="py-3.5 px-4 font-black w-1/3">Title</th>
                  <th className="py-3.5 px-4 font-black">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {organizationParticulars.map((row, idx) => (
                  <tr
                    key={row.sr}
                    className={idx % 2 === 0 ? 'bg-[#FAF9F5]/80' : 'bg-white'}
                  >
                    <td className="py-3.5 px-4 font-bold text-slate-600">{row.sr}</td>
                    <td className="py-3.5 px-4 font-bold text-[#0C1D3F]">{row.title}</td>
                    <td className="py-3.5 px-4 text-slate-700 font-medium">
                      {row.href ? (
                        <a
                          href={row.href}
                          target={row.href.startsWith('http') ? '_blank' : undefined}
                          rel={row.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-[#0C1D3F] font-bold underline decoration-[#CAD182] decoration-2 underline-offset-2 hover:text-[#5C6225]"
                        >
                          {row.details}
                        </a>
                      ) : (
                        row.details
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Statutory Declaration Narrative */}
          <div className="pt-4 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <h3 className="text-lg sm:text-xl font-black text-[#0C1D3F]">
              Statutory Declaration under the RTI Act, 2005
            </h3>
            <p>
              Section 4 (1) (b) of the Right to Information (RTI) Act, 2005 covers the statutory declaration of{' '}
              <strong className="text-[#0C1D3F]">Government College, Dera Bassi</strong>.
            </p>
            <p className="text-sm">
              <strong>Website:</strong>{' '}
              <a
                href="https://gcderabassi.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0C1D3F] font-bold underline decoration-[#CAD182] decoration-2 underline-offset-2 hover:text-[#5C6225]"
              >
                https://gcderabassi.ac.in/
              </a>
            </p>
            <p>
              Government College, Dera Bassi (established in 1975) is a public government higher education institution administered by the Department of Higher Education, Government of Punjab, and affiliated to <strong>Punjabi University, Patiala</strong>. It is recognized by the University Grants Commission (UGC) under Sections 2(f) &amp; 12(B) and accredited with <strong>Grade B++ by NAAC</strong>. All institutional records, academic regulations, committee duties, scholarships, and financial grants (RUSA / PM-USHA) are maintained transparently in accordance with Government of Punjab norms and the RTI Act, 2005.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-slate-200 flex items-start gap-3">
                <Clock size={18} className="text-[#5C6225] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-black uppercase tracking-wider text-[#0C1D3F]">
                    Working Hours
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    Monday to Saturday: 9:00 AM – 4:00 PM (Closed on Sundays and gazetted holidays declared by the Government of Punjab).
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-slate-200 flex items-start gap-3">
                <FileText size={18} className="text-[#5C6225] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-black uppercase tracking-wider text-[#0C1D3F]">
                    Statutory Response Timeline
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    Applications under the RTI Act, 2005 are processed within 30 days of receipt in accordance with Punjab RTI Rules.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. DESIGNATED RTI AUTHORITIES TABLE */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-2">
              <Users size={14} />
              <span>Designated Officers</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
              Public Information Officer &amp; Appellate Authority
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0C1D3F] text-white">
                  <th className="py-3.5 px-4 font-black w-16">Sr.</th>
                  <th className="py-3.5 px-4 font-black">Designation under RTI Act</th>
                  <th className="py-3.5 px-4 font-black">Officer / Authority</th>
                  <th className="py-3.5 px-4 font-black">Office &amp; Contact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {rtiOfficers.map((item, idx) => (
                  <tr
                    key={item.sr}
                    className={idx % 2 === 0 ? 'bg-[#FAF9F5]/80' : 'bg-white'}
                  >
                    <td className="py-3.5 px-4 font-bold text-slate-600">{item.sr}</td>
                    <td className="py-3.5 px-4 font-black text-[#0C1D3F]">{item.designation}</td>
                    <td className="py-3.5 px-4 font-semibold text-slate-800">{item.officer}</td>
                    <td className="py-3.5 px-4 text-slate-600">
                      <div className="font-medium text-slate-700">{item.office}</div>
                      <div className="text-xs text-[#5C6225] font-semibold mt-0.5">{item.contact}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. HOW TO APPLY & OFFICIAL PUNJAB RTI PORTALS */}
        <section className="bg-[#0C1D3F] text-white rounded-3xl p-7 sm:p-10 shadow-xl space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1.5 rounded-full">
                <BookOpen size={13} />
                <span>Citizen Guidelines</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                How to Submit an RTI Request
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[#CAD182] shrink-0 mt-0.5" />
                  <span>
                    Submit a written request in English, Punjabi, or Hindi addressed to the <strong>Public Information Officer (PIO), Government College, Dera Bassi</strong>, specifying the exact information sought.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[#CAD182] shrink-0 mt-0.5" />
                  <span>
                    Attach the prescribed statutory fee (₹10 via Indian Postal Order / Demand Draft / Court Fee Stamp / Treasury Challan as per Punjab RTI Rules; exempted for BPL applicants with valid proof).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[#CAD182] shrink-0 mt-0.5" />
                  <span>
                    Citizens may also file RTI requests and first appeals online through the official <strong>Government of Punjab RTI Online Portal</strong>.
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <a
                href="https://rtionline.punjab.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] font-black text-xs sm:text-sm transition-colors shadow-md"
              >
                <span>Punjab RTI Online Portal (rtionline.punjab.gov.in)</span>
                <ExternalLink size={16} className="shrink-0" />
              </a>
              <a
                href="https://infocommpunjab.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 transition-colors"
              >
                <span>State Information Commission, Punjab</span>
                <ExternalLink size={16} className="text-[#CAD182] shrink-0" />
              </a>
            </div>
          </div>
        </section>

        {/* 5. PROACTIVE PUBLIC DISCLOSURES LINKS */}
        <section className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full border border-[#D6DC9F] mb-2">
              <Building2 size={14} />
              <span>Proactive Disclosures</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#0C1D3F] tracking-tight">
              Public Institutional Information Available Online
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {publicDisclosures.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center justify-between p-4 rounded-2xl bg-[#FAF9F5] border border-slate-200 hover:border-[#b1ba61] hover:bg-white text-xs sm:text-sm font-bold text-[#0C1D3F] transition-all group"
              >
                <span>{item.label}</span>
                <ArrowRight size={14} className="text-[#5C6225] shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
