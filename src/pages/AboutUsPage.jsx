import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  Award,
  Sparkles,
  Calendar,
  Landmark,
  Languages,
  BookOpen
} from 'lucide-react';

const historicalMilestones = [
  {
    badge: '1975',
    title: 'Inauguration & Vision',
    date: '15 January 1975',
    description:
      'Founded on 15 January 1975 through the dedicated efforts of then Finance Minister Shri Hans Raj Sharma, situated near the Chandigarh–Ambala National Highway.'
  },
  {
    badge: '126',
    title: 'Humble Beginnings',
    date: 'First Academic Session',
    description:
      'Started with just 126 students, operating modestly from a corner of a primary school—a small seed that held the vision of a great seat of learning.'
  },
  {
    badge: '1984',
    title: 'Permanent Campus',
    date: '7 February 1984',
    description:
      'Shifted to its present permanent campus on 7 February 1984, establishing a peaceful, green academic home rooted in values, relationships, and community spirit.'
  },
  {
    badge: '6 Blocks',
    title: 'Five Decades of Institutional Growth',
    date: '1984 – Present',
    description:
      'Evolved over five decades into a vibrant and progressive centre of higher education comprising six main academic blocks, modern laboratories, expanded sports grounds, and smart classrooms.'
  },
  {
    badge: 'NAAC B++',
    title: 'Accreditation & PM-USHA Recognition',
    date: 'Cycle 3 & State Distinction',
    description:
      'Accredited with Grade B++ by NAAC and selected among only 11 colleges in Punjab to receive the prestigious PM-USHA Grant—affirming five decades of collective dedication.'
  },
  {
    badge: '50 Years',
    title: 'Golden Jubilee — 50 Saal Bemisaal',
    date: '1975 – 2025+',
    description:
      'Proudly celebrating 50 glorious years of higher education ("50 Saal Bemisaal"), empowering generations of youth across Dera Bassi and surrounding regions.',
    highlighted: true
  }
];

const AboutUsPage = () => {
  const [langMode, setLangMode] = useState('bilingual'); // 'bilingual' | 'english' | 'punjabi'

  return (
    <div className="min-h-screen bg-[#FAF9F5] pt-8 sm:pt-12 pb-24 font-sans text-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* BREADCRUMB */}
        <nav className="flex items-center space-x-2 text-xs text-slate-500 -mb-6">
          <Link to="/" className="hover:text-[#5C6225] flex items-center gap-1 font-medium">
            <Home size={13} />
            <span>Home</span>
          </Link>
          <ChevronRight size={13} className="text-slate-400" />
          <span className="text-slate-600 font-medium">About Us</span>
          <ChevronRight size={13} className="text-slate-400" />
          <span className="text-[#5C6225] font-bold">College History</span>
        </nav>

        {/* HERO BANNER — PURE TEXT, DIGNIFIED HISTORICAL HEADER */}
        <section
          id="hero-banner"
          className="bg-gradient-to-br from-[#0C1D3F] via-[#152E55] to-[#233219] text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden border-b-4 border-[#CAD182]"
        >
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#CAD182]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#CAD182]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider shadow-xs">
                <Sparkles size={13} />
                <span>50 Saal Bemisaal • Golden Jubilee</span>
              </div>
              <div className="inline-flex items-center gap-1.5 bg-white/10 text-white px-3.5 py-1 rounded-full text-xs font-semibold border border-white/20">
                <Calendar size={13} className="text-[#CAD182]" />
                <span>Est. 15 January 1975</span>
              </div>
              <div className="inline-flex items-center gap-1.5 bg-white/10 text-white px-3.5 py-1 rounded-full text-xs font-semibold border border-white/20">
                <Award size={13} className="text-[#CAD182]" />
                <span>NAAC Grade B++ • UGC 2(f) &amp; 12(B)</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-display">
              College History &amp; Heritage
            </h1>

            <p className="font-gurmukhi text-lg sm:text-2xl text-[#E5C07B] font-semibold">
              ਸੁਫ਼ਨਿਆਂ ਨੂੰ ਪਛਾਣ ਦੇਣ ਵਾਲੇ ਪੰਜਾਹ ਸਾਲ • ਸਰਕਾਰੀ ਕਾਲਜ, ਡੇਰਾ ਬੱਸੀ
            </p>

            <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-3xl">
              Government College, Dera Bassi — affiliated to Punjabi University, Patiala and recognized by the University Grants Commission (UGC) under Sections 2(f) and 12(B) — has been a pillar of accessible, value-based higher education since 1975.
            </p>

            {/* Historical Quick Metrics */}
            <div className="pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { value: '1975', label: 'Year Founded' },
                { value: '126', label: 'First Batch Students' },
                { value: '1984', label: 'Permanent Campus' },
                { value: '50+ Yrs', label: 'Glorious Legacy' }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-3.5">
                  <span className="block text-xl sm:text-2xl font-black text-[#CAD182]">
                    {stat.value}
                  </span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OFFICIAL HISTORICAL NARRATIVE (PROSPECTUS 2026–27) */}
        <section className="bg-white rounded-3xl p-7 sm:p-11 border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider border border-[#D6DC9F]">
                <BookOpen size={14} />
                <span>Five Decades of Legacy • Prospectus 2026–27</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
                Fifty Years of Giving Identity to Dreams
              </h2>
            </div>

            {/* Bilingual Toggle */}
            <div className="inline-flex items-center gap-1 bg-[#FAF9F5] p-1 rounded-xl border border-slate-200 self-start">
              <span className="inline-flex items-center px-2 text-slate-500">
                <Languages size={14} className="text-[#5C6225]" />
              </span>
              {[
                { id: 'bilingual', label: 'Bilingual' },
                { id: 'english', label: 'English' },
                { id: 'punjabi', label: 'ਪੰਜਾਬੀ' }
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setLangMode(m.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    langMode === m.id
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
            {(langMode === 'bilingual' || langMode === 'english') && (
              <div
                className={`bg-slate-50 rounded-2xl p-6 sm:p-7 border border-slate-200 space-y-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed ${
                  langMode === 'english' ? 'lg:col-span-2' : ''
                }`}
              >
                <p>
                  Fifty years ago, Government College, Dera Bassi began as a modest dream—a humble endeavour initiated with a small group of students in a corner of a primary school. Situated a short distance from the Chandigarh–Ambala National Highway, the foundation stone of this institution was laid on <strong>15 January 1975</strong> through the tireless efforts of then Finance Minister <strong>Shri Hans Raj Sharma</strong>. Beginning with just <strong>126 students</strong>, that small seed carried within it the promise of growing into a mighty tree.
                </p>
                <p>
                  Through dedication, perseverance, and the support of the community, that dream gradually transformed into a strong and inspiring reality. On <strong>7 February 1984</strong>, the college moved into its present peaceful permanent campus. Surrounded by natural greenery and a serene academic atmosphere, the institution built not merely buildings, but enduring bonds of values, culture, and shared purpose—becoming a vibrant and compassionate academic family.
                </p>
                <p>
                  Today, we look back with pride at five glorious decades of heritage. That small spark has blossomed into an energetic and progressive centre of higher learning with six main blocks, modern laboratories, extensive sports facilities, and smart classrooms. While much has evolved with time, the soul of the college—its commitment to collective growth and social welfare—remains steadfast.
                </p>
                <p>
                  Adding another milestone to this legacy, the college earned <strong>Grade B++ from NAAC</strong> and became one of only <strong>eleven colleges in Punjab</strong> to receive the prestigious <strong>PM-USHA Grant</strong>—a testament to the strong foundation built by every stakeholder over the last fifty years.
                </p>
              </div>
            )}

            {(langMode === 'bilingual' || langMode === 'punjabi') && (
              <div
                className={`bg-[#FAF9F5] rounded-2xl p-6 sm:p-7 border border-[#D6DC9F]/80 space-y-4 font-gurmukhi text-[15px] text-slate-800 leading-[1.9] ${
                  langMode === 'punjabi' ? 'lg:col-span-2' : ''
                }`}
              >
                <p>
                  ਪੰਜਾਹ ਸਾਲ ਪਹਿਲਾਂ ਸਰਕਾਰੀ ਕਾਲਜ, ਡੇਰਾ ਬੱਸੀ, ਸਿਰਫ਼ ਇੱਕ ਸੁਫ਼ਨਾ ਸੀ – ਕੁਝ ਗਿਣਤੀ ਦੇ ਵਿਦਿਆਰਥੀ ਅਤੇ ਇੱਕ ਪ੍ਰਾਇਮਰੀ ਸਕੂਲ ਦੇ ਕੋਨੇ ਤੋਂ ਸ਼ੁਰੂ ਹੋਇਆ ਇਕ ਨਿਮਾਣਾ ਯਤਨ। ਚੰਡੀਗੜ੍ਹ–ਅੰਬਾਲਾ ਰਾਸ਼ਟਰੀ ਮਾਰਗ ਤੋਂ ਕੁਝ ਹੀ ਦੂਰੀ ’ਤੇ ਸਥਿਤ ਇਸ ਸੰਸਥਾ ਦੀ ਨੀਂਹ <strong>15 ਜਨਵਰੀ 1975</strong> ਨੂੰ ਖਜ਼ਾਨਾ ਮੰਤਰੀ <strong>ਸ੍ਰੀ ਹੰਸ ਰਾਜ ਸ਼ਰਮਾ</strong> ਦੇ ਯਤਨਾਂ ਨਾਲ ਰੱਖੀ ਗਈ। ਕੇਵਲ <strong>126 ਵਿਦਿਆਰਥੀਆਂ</strong> ਨਾਲ ਆਰੰਭ ਹੋਈ ਇਹ ਯਾਤਰਾ ਉਸ ਵੇਲੇ ਸਿਰਫ਼ ਇੱਕ ਛੋਟੀ ਸ਼ੁਰੂਆਤ ਹੀ ਸੀ।
                </p>
                <p>
                  ਉਸ ਨਿਮਾਣੇ ਬੀਜ ਵਿੱਚ ਇੱਕ ਵਿਸ਼ਾਲ ਰੁੱਖ ਬਣਨ ਦੀ ਸੰਭਾਵਨਾ ਲੁਕੀ ਹੋਈ ਸੀ। ਸਮਰਪਣ, ਮਿਹਨਤ ਅਤੇ ਸਮਾਜ ਦੇ ਸਹਿਯੋਗ ਨੇ ਇਸ ਸੁਪਨੇ ਨੂੰ ਹੌਲੀ-ਹੌਲੀ ਇੱਕ ਮਜ਼ਬੂਤ ਅਤੇ ਪ੍ਰੇਰਣਾਦਾਇਕ ਹਕੀਕਤ ਵਿੱਚ ਬਦਲ ਦਿੱਤਾ। <strong>7 ਫ਼ਰਵਰੀ 1984</strong> ਨੂੰ ਇਸ ਕਾਲਜ ਨੂੰ ਆਪਣੇ ਮੌਜੂਦਾ ਸ਼ਾਂਤਮਈ ਕੈਂਪਸ ਵਿੱਚ ਸਥਾਈ ਠਿਕਾਣਾ ਮਿਲਿਆ। ਇੱਥੇ ਸਿਰਫ਼ ਕਲਾਸਰੂਮ ਨਹੀਂ ਬਣੇ, ਬਲਕਿ ਇੱਕ ਸਜੀਵ ਅਤੇ ਸੰਵੇਦਨਸ਼ੀਲ ਅਕਾਦਮਿਕ ਪਰਿਵਾਰ ਦਾ ਨਿਰਮਾਣ ਹੋਇਆ।
                </p>
                <p>
                  ਅੱਜ ਅਸੀਂ ਮਾਣ ਨਾਲ ਆਪਣੇ ਪੰਜ ਦਹਾਕਿਆਂ ਦੇ ਸ਼ਾਨਦਾਰ ਵਿਰਸੇ ਵੱਲ ਨਿਗਾਹ ਮਾਰਦੇ ਹਾਂ। ਉਹ ਛੋਟੀ ਜਿਹੀ ਚਿਣਗ ਅੱਜ ਇੱਕ ਊਰਜਾਵਾਨ ਅਤੇ ਪ੍ਰਗਤੀਸ਼ੀਲ ਸਿੱਖਿਆ ਕੇਂਦਰ ਦਾ ਰੂਪ ਧਾਰ ਚੁੱਕੀ ਹੈ, ਜਿਸ ਵਿੱਚ ਛੇ ਮੁੱਖ ਬਲਾਕ, ਆਧੁਨਿਕ ਪ੍ਰਯੋਗਸ਼ਾਲਾਵਾਂ, ਵਿਸਤ੍ਰਿਤ ਖੇਡ ਸਹੂਲਤਾਂ ਅਤੇ ਅਤਿ-ਆਧੁਨਿਕ ਸਮਾਰਟ ਕਲਾਸਰੂਮ ਸ਼ਾਮਲ ਹਨ।
                </p>
                <p>
                  ਹਾਲ ਹੀ ਵਿੱਚ ਕਾਲਜ ਨੇ ਨੈਕ ਵੱਲੋਂ <strong>ਬੀ++ ਗ੍ਰੇਡ</strong> ਪ੍ਰਾਪਤ ਕਰਨ ਦੇ ਨਾਲ ਪੰਜਾਬ ਦੇ ਸਿਰਫ਼ <strong>ਗਿਆਰਾਂ ਕਾਲਜਾਂ</strong> ਵਿੱਚ ਸ਼ਾਮਲ ਹੁੰਦਿਆਂ <strong>ਪੀ.ਐਮ.–ਊਸ਼ਾ ਗ੍ਰਾਂਟ</strong> ਹਾਸਲ ਕਰਕੇ ਇੱਕ ਹੋਰ ਮਹੱਤਵਪੂਰਨ ਉਪਲਬਧੀ ਦਰਜ ਕੀਤੀ ਹੈ।
                </p>
              </div>
            )}
          </div>
        </section>

        {/* CHRONOLOGICAL HISTORICAL MILESTONES */}
        <section id="college-history" className="bg-white rounded-3xl p-7 sm:p-11 border border-slate-200 shadow-sm space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider border border-[#D6DC9F] mb-3">
              <Landmark size={14} />
              <span>Historical Timeline</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F] tracking-tight">
              Key Milestones in College History
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
              Official historical milestones of Government College, Dera Bassi from its founding in 1975 to its Golden Jubilee:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {historicalMilestones.map((item, idx) => (
              <div
                key={idx}
                className={`rounded-2xl p-6 border transition-all flex flex-col justify-between ${
                  item.highlighted
                    ? 'bg-[#0C1D3F] text-white border-[#CAD182]/50 shadow-md'
                    : 'bg-[#FAF9F5] text-slate-800 border-slate-200 hover:border-[#b1ba61] hover:shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`px-3.5 py-1.5 rounded-xl font-black text-sm ${
                        item.highlighted
                          ? 'bg-[#CAD182] text-[#0C1D3F]'
                          : 'bg-[#0C1D3F] text-[#CAD182]'
                      }`}
                    >
                      {item.badge}
                    </span>
                    <span
                      className={`text-[11px] font-bold ${
                        item.highlighted ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {item.date}
                    </span>
                  </div>
                  <h3
                    className={`text-lg font-black mb-2 leading-snug ${
                      item.highlighted ? 'text-white' : 'text-[#0C1D3F]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      item.highlighted ? 'text-slate-200' : 'text-slate-600'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutUsPage;
