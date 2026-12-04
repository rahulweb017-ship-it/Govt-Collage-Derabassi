import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Megaphone, FileText, ExternalLink, Pin } from 'lucide-react';
import { useCms } from '../../context/CmsContext';

const defaultFeaturedNews = {
  id: 'featured-1',
  category: 'STATE-LEVEL ACADEMIC TRIUMPH',
  titleGurmukhi: 'ਸਰਕਾਰੀ ਕਾਲਜ ਡੇਰਾਬੱਸੀ ਦੀ ਟੀਮ ਨੇ ਰਾਜ ਪੱਧਰੀ ਭੂਗੋਲ ਕੁਇਜ਼ ਵਿੱਚ ਵੱਡੀ ਸਫਲਤਾ ਪ੍ਰਾਪਤ ਕੀਤੀ',
  title: 'GCDB Students Clinch Top Honours at State-Level Geography Quiz Competition',
  description:
    'Under the guidance and mentorship of Principal Smt. Vinita Rao, the student team of Government College Dera Bassi brought immense prestige to the institution by winning top state laurels, championship trophies, and certificates.',
  date: 'August 24, 2026',
  imageUrl: '/images/news/state-geography-quiz-win.png',
  link: '#recognition'
};

const categoryColors = {
  Admissions: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  Sports: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  'Community Outreach': 'bg-rose-500/20 text-rose-300 border-rose-500/30',
  Scholarships: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  Examinations: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
  'General Notices': 'bg-[#CAD182]/20 text-[#CAD182] border-[#CAD182]/30'
};

const fallbackImages = [
  '/images/slides/admission-open-banner.jpg',
  '/images/old_site/sport_20_1_.jpg',
  '/images/old_site/blood_20_1_.JPG'
];

const NewsAnnouncements = () => {
  const { notices } = useCms();

  const featuredWithImage =
    (notices || []).find((n) => n.isFeatured && n.imageUrl && n.imageUrl.includes('geography')) ||
    (notices || []).find((n) => n.isFeatured && n.imageUrl) ||
    defaultFeaturedNews;

  const secondaryStories = React.useMemo(() => {
    const others = (notices || []).filter((n) => n.id !== featuredWithImage.id);
    const withImages = others.filter((n) => n.imageUrl);
    const chosen = withImages.length >= 3 ? withImages.slice(0, 3) : others.slice(0, 3);

    return chosen.map((item, idx) => ({
      id: item.id,
      category: item.category || 'OFFICIAL UPDATE',
      categoryColor:
        categoryColors[item.category] || 'bg-amber-500/20 text-amber-300 border-amber-500/30',
      title: item.title,
      date: item.date,
      image: item.imageUrl || fallbackImages[idx % fallbackImages.length],
      href: item.attachmentUrl || item.link || '#admissions'
    }));
  }, [notices, featuredWithImage.id]);

  return (
    <section
      id="news"
      className="py-24 bg-[#0B1329] text-white relative overflow-hidden select-none border-y border-white/10"
    >
      {/* Subtle Background Glow Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#b1ba61]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 1. SECTION HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-8 mb-10 border-b border-white/10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 text-saffron-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 border border-white/15">
              <Megaphone size={13} className="text-saffron-400" />
              <span>Govt College Dera Bassi • Updates & Bulletins</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white font-sans">
              Latest News of Govt College
            </h2>
          </div>

          <Link
            to="/gallery/news"
            className="inline-flex items-center gap-2.5 text-sm font-bold text-white hover:text-saffron-400 transition-colors group self-start sm:self-end"
          >
            <span>View All Press Clippings</span>
            <div className="w-8 h-8 rounded-full bg-white text-[#0B1329] group-hover:bg-saffron-400 flex items-center justify-center transition-all duration-300 shadow-md">
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>
        </div>

        {/* 2. EDITORIAL GRID (Left: 6 Cols Featured Story | Right: 6 Cols 3-Item Stack) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Featured Lead News Story */}
          <div className="lg:col-span-6 group">
            <a href={featuredWithImage.attachmentUrl || featuredWithImage.link || '#recognition'} className="block">
              <div className="aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden relative bg-slate-900 border border-white/10 shadow-2xl">
                <img
                  src={featuredWithImage.imageUrl || '/images/news/state-geography-quiz-win.png'}
                  alt={featuredWithImage.title}
                  className="w-full h-full object-cover sm:object-contain bg-white transform scale-100 group-hover:scale-103 transition-transform duration-700 ease-out"
                />

                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-block bg-[#b1ba61] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg border border-white/20">
                    {featuredWithImage.category || 'FEATURED HIGHLIGHT'}
                  </span>
                </div>
              </div>

              <div className="mt-5">
                {featuredWithImage.titleGurmukhi && (
                  <p className="font-gurmukhi text-saffron-300 font-bold text-sm sm:text-base leading-snug mb-1.5">
                    {featuredWithImage.titleGurmukhi}
                  </p>
                )}

                <h3 className="text-xl sm:text-2xl font-bold text-white font-display leading-snug group-hover:text-saffron-300 transition-colors">
                  {featuredWithImage.title}
                </h3>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mt-3 line-clamp-3">
                  {featuredWithImage.description || featuredWithImage.excerpt}
                </p>

                <p className="text-xs text-saffron-400 font-semibold tracking-wide mt-3 flex items-center gap-1.5">
                  <span>Published on — {featuredWithImage.date}</span>
                </p>
              </div>
            </a>
          </div>

          {/* Right Column: 3 Horizontal Stacked News Cards */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            {secondaryStories.map((news) => (
              <a
                key={news.id}
                href={news.href}
                className="group flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 p-3.5 sm:p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-sm shadow-md hover:shadow-xl hover:-translate-y-1"
              >
                <div className="w-full sm:w-44 h-36 sm:h-28 rounded-xl overflow-hidden shrink-0 relative bg-slate-900 border border-white/10">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-108 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent sm:hidden" />
                </div>

                <div className="flex-1 min-w-0">
                  <span
                    className={`inline-block text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider border mb-1.5 ${news.categoryColor}`}
                  >
                    {news.category}
                  </span>

                  <h4 className="text-sm sm:text-base font-bold text-white font-display leading-snug line-clamp-2 group-hover:text-saffron-300 transition-colors">
                    {news.title}
                  </h4>

                  <p className="text-xs text-slate-400 font-medium mt-2">
                    Published on — <span className="text-slate-300 font-semibold">{news.date}</span>
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* 3. OFFICIAL CIRCULARS & NOTICE BOARD (LIVE FROM ADMIN PANEL) */}
        {notices && notices.length > 0 && (
          <div className="mt-14 pt-10 border-t border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CAD182] animate-pulse" />
                <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">
                  Official Circulars & Notice Board
                </h3>
              </div>
              <span className="text-xs text-slate-400">
                Showing {notices.length} Active Notification{notices.length > 1 ? 's' : ''}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {notices.slice(0, 6).map((item) => {
                const href = item.attachmentUrl || item.link || '#admissions';
                const isExternal = href.startsWith('http') || href.endsWith('.pdf');
                return (
                  <a
                    key={item.id}
                    href={href}
                    target={isExternal ? '_blank' : undefined}
                    rel="noreferrer"
                    className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#CAD182]/40 transition-all flex items-start justify-between gap-4 group"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#CAD182] bg-[#CAD182]/15 px-2.5 py-0.5 rounded-full">
                          {item.category || 'Notice'}
                        </span>
                        <span className="text-[11px] text-slate-400">{item.date}</span>
                        {item.isNew && (
                          <span className="bg-red-600 text-white text-[9px] font-black uppercase px-1.5 py-0.5 rounded">
                            New
                          </span>
                        )}
                        {item.isFeatured && (
                          <span className="text-[10px] font-bold text-amber-300 flex items-center gap-0.5">
                            <Pin size={10} /> Pinned
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-white group-hover:text-[#CAD182] transition-colors line-clamp-1">
                        {item.title}
                      </h4>
                      {item.description && (
                        <p className="text-xs text-slate-400 line-clamp-1">{item.description}</p>
                      )}
                    </div>

                    <div className="shrink-0 self-center">
                      {item.attachmentUrl ? (
                        <span className="inline-flex items-center gap-1 bg-[#CAD182] text-[#0C1D3F] text-[10px] font-black uppercase px-2.5 py-1.5 rounded-lg">
                          <FileText size={12} /> PDF
                        </span>
                      ) : (
                        <ExternalLink size={15} className="text-slate-400 group-hover:text-[#CAD182]" />
                      )}
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default NewsAnnouncements;
