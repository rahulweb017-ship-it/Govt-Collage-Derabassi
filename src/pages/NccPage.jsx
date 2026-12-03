import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Home, 
  Shield, 
  Sparkles, 
  Award, 
  Target, 
  Users, 
  CheckCircle2, 
  ChevronRight, 
  Maximize2, 
  X, 
  Compass, 
  Medal, 
  Flag, 
  Crosshair, 
  FileText, 
  Activity, 
  HeartHandshake, 
  GraduationCap, 
  Phone, 
  Mail, 
  ExternalLink,
  Flame,
  Calendar,
  Building2
} from 'lucide-react';

const NccPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    {
      src: '/images/ncc/ncc_activity_6.jpeg',
      title: 'Weapon Training & Firing Range Practice',
      caption: 'Cadets undergoing live .22 rifle shooting and marksmanship drills under the strict guidance of Army instructors at the combined annual military training camp.',
      tag: 'Military Training'
    },
    {
      src: '/images/ncc/ncc_activity_5.jpeg',
      title: 'Disaster Management & CPR Lifesaving Drill',
      caption: 'Collaborative School & College Safety Program by National Disaster Response Force (NDRF Bathinda) and 26 Punjab BN NCC demonstrating emergency medical first aid and rescue techniques.',
      tag: 'Disaster Management'
    },
    {
      src: '/images/ncc/ncc_activity_4.jpeg',
      title: 'Physical Fitness Test & Posture Inspection',
      caption: 'Annual candidate physical assessment and marching alignment drill conducted on the college sports field for the fresh induction batch.',
      tag: 'Selection Drill'
    },
    {
      src: '/images/ncc/ncc_activity_1.jpeg',
      title: 'NCC Written Entrance Examination',
      caption: 'Eligible student applicants appearing for the written test in the college examination hall, invigilated by senior NCC cadets.',
      tag: 'Written Test'
    },
    {
      src: '/images/ncc/ncc_activity_3.jpeg',
      title: 'Army Officers & PI Staff Selection Briefing',
      caption: 'Military Officers and Permanent Instructional (PI) Staff from 26 Punjab Battalion NCC Mohali conducting personal interviews and counseling in the college library.',
      tag: 'Army Briefing'
    },
    {
      src: '/images/ncc/ncc_activity_2.jpeg',
      title: 'Social Awareness Street Play (Nukkad Natak)',
      caption: 'Cadets and theatre artists staging impactful social awareness street plays on national integrity and civic responsibilities on the college lawns.',
      tag: 'Social Service'
    }
  ];

  const coreAims = [
    {
      number: '01',
      title: 'Character & Leadership Development',
      punjabi: 'ਚਰਿੱਤਰ ਨਿਰਮਾਣ ਅਤੇ ਲੀਡਰਸ਼ਿਪ',
      desc: 'To develop character, comradeship, discipline, a secular outlook, the spirit of adventure, sportsmanship, and ideals of selfless service among young citizens.'
    },
    {
      number: '02',
      title: 'Disciplined & Motivated Human Resource',
      punjabi: 'ਸੰਗਠਿਤ ਅਤੇ ਪ੍ਰੇਰਿਤ ਮਾਨਵ ਸਰੋਤ',
      desc: 'To create a trained pool of organized, dedicated youth capable of providing dynamic leadership in all walks of life, always prepared for the service of the nation.'
    },
    {
      number: '03',
      title: 'Armed Forces Motivation & Career Environment',
      punjabi: 'ਹਥਿਆਰਬੰਦ ਸੈਨਾਵਾਂ ਲਈ ਪ੍ਰੇਰਣਾਦਾਇਕ ਮਾਹੌਲ',
      desc: 'To provide a suitable training environment that motivates young men and women to choose rewarding careers in the Indian Armed Forces (Army, Navy, and Air Force).'
    },
    {
      number: '04',
      title: 'Holistic Physical & Mental Growth',
      punjabi: 'ਸਰੀਰਕ ਅਤੇ ਮਾਨਸਿਕ ਵਿਕਾਸ',
      desc: 'To channelize youthful vigor into positive constructive avenues through regular physical training, drill, obstacle courses, and mental conditioning.'
    }
  ];

  const selectionSteps = [
    {
      step: 'Step 01',
      title: 'Written Examination',
      punjabi: 'ਲਿਖਤੀ ਪ੍ਰੀਖਿਆ',
      desc: 'Assesses general awareness, current affairs, military knowledge, and aptitude for discipline.',
      icon: FileText
    },
    {
      step: 'Step 02',
      title: 'Physical Fitness Test',
      punjabi: 'ਫਿਜ਼ੀਕਲ ਫਿੱਟਨੈਸ ਟੈਸਟ',
      desc: 'Rigorous stamina running, push-ups, sit-ups, height verification, and posture alignment by Army instructors.',
      icon: Activity
    },
    {
      step: 'Step 03',
      title: 'Personal Interview',
      punjabi: 'ਇੰਟਰਵਿਊ ਅਤੇ ਚੋਣ',
      desc: 'Conducted jointly by the College NCC Officer (ANO) and Army PI Staff from 26 Punjab Battalion NCC.',
      icon: Users
    }
  ];

  const campExposures = [
    {
      name: 'Annual Training Camp (ATC)',
      desc: 'Compulsory 10-day military camp focusing on drill, weapon training, firing, and guard of honour.'
    },
    {
      name: 'Adventure & Trekking Camps',
      desc: 'Mountaineering, high-altitude trekking, rock climbing, and survival training across scenic national terrains.'
    },
    {
      name: 'Army Attachment Camp (AAC)',
      desc: 'Cadets stay with regular Indian Army units to observe operational live firing, combat vehicles, and unit culture.'
    },
    {
      name: 'Republic Day Camp (RDC)',
      desc: 'The pinnacle of NCC cadet training in New Delhi, leading to the Kartavya Path parade and Prime Minister’s Rally.'
    },
    {
      name: 'Yuva Aapda Mitra Scheme',
      desc: 'Specialized disaster relief, flood rescue, fire safety, and emergency CPR training in coordination with NDRF.'
    },
    {
      name: 'Youth Exchange Programme (YEP)',
      desc: 'Cadets represent India as cultural youth ambassadors in partner nations worldwide.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-8 sm:pt-12 pb-24 font-sans text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* BREADCRUMB */}
        <div className="flex items-center space-x-2 text-xs text-slate-500 -mb-6">
          <Link to="/" className="hover:text-[#b1ba61] flex items-center gap-1 font-medium transition-colors">
            <Home size={13} />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="text-slate-600 font-medium">Cadet Wing</span>
          <span>/</span>
          <span className="text-[#b1ba61] font-bold">National Cadet Corps (NCC)</span>
        </div>

        {/* HERO BANNER */}
        <section className="bg-gradient-to-br from-[#0C1D3F] via-[#1A2E50] to-[#2E3614] text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden border border-slate-700/40">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#b1ba61]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#CAD182]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="inline-flex items-center gap-2 bg-[#F7F8F0] text-[#5C6225] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider shadow-sm border border-[#D6DC9F]">
                  <Sparkles size={14} className="text-[#b1ba61]" />
                  <span>26 Punjab Battalion NCC, Mohali</span>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur text-white px-3.5 py-1.5 rounded-full text-xs font-semibold border border-white/20">
                  <Shield size={13} className="text-[#CAD182]" />
                  <span>Ministry of Defence, Govt. of India</span>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-200 px-3.5 py-1.5 rounded-full text-xs font-bold border border-emerald-400/30">
                  <Flag size={13} className="text-emerald-300" />
                  <span>Motto: Unity and Discipline (ਏਕਤਾ ਅਤੇ ਅਨੁਸ਼ਾਸਨ)</span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                National Cadet Corps (NCC)
              </h1>
              <p className="font-gurmukhi text-lg sm:text-2xl text-amber-200/95 font-medium mt-2">
                ਰਾਸ਼ਟਰੀ ਕੈਡਿਟ ਕੋਰ · ਸਰਕਾਰੀ ਕਾਲਜ ਡੇਰਾਬੱਸੀ (ਸੈਸ਼ਨ 2025-26)
              </p>

              <p className="text-slate-200 text-sm sm:text-base max-w-3xl mt-4 leading-relaxed font-light">
                ਰਾਸ਼ਟਰੀ ਕੈਡਿਟ ਕੋਰ (NCC) ਇੱਕ ਪ੍ਰਮੁੱਖ ਨੌਜਵਾਨ ਸੰਗਠਨ ਹੈ ਜੋ ਸਿੱਧੇ ਤੌਰ 'ਤੇ ਰੱਖਿਆ ਮੰਤਰਾਲੇ ਦੇ ਅਧੀਨ ਅਤੇ ਰਾਸ਼ਟਰੀ ਪੱਧਰ 'ਤੇ ਕੰਮ ਕਰਦਾ ਹੈ। ਨੌਜਵਾਨ ਲੜਕੇ-ਲੜਕੀਆਂ ਨੂੰ ਬਿਹਤਰ ਨਾਗਰਿਕ ਅਤੇ ਦੇਸ਼ ਦੇ ਭਵਿੱਖ ਦੇ ਲੀਡਰ ਬਣਾਉਣ ਲਈ ਸਿਖਲਾਈ ਦੇਣਾ ਇਸਦਾ ਮੁੱਖ ਮਕਸਦ ਹੈ।
              </p>

              {/* Quick Key Metrics */}
              <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-[#CAD182]">160</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">Sanctioned Cadets</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-white">~53</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">Annual Enrollment</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-emerald-300">26 Punjab BN</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">Battalion Headquarters</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-amber-300">Army Wing</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">Session 2025-26</span>
                </div>
              </div>
            </div>

            {/* Right Card: High-Impact Cadet Action */}
            <div className="lg:col-span-4 flex justify-center">
              <div 
                onClick={() => setSelectedImage(galleryImages[0])}
                className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20 group w-full max-w-sm aspect-[4/3] bg-slate-800 cursor-pointer"
              >
                <img 
                  src="/images/ncc/ncc_activity_6.jpeg" 
                  alt="NCC Rifle Firing Training" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C1D3F]/85 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-left bg-black/40 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/15">
                  <div className="text-xs font-bold text-[#CAD182] flex items-center gap-1.5">
                    <Crosshair size={12} />
                    <span>Weapon Training & Firing Drill</span>
                  </div>
                  <div className="text-[11px] text-slate-200">26 Punjab Battalion NCC Camp</div>
                </div>
                <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md p-1.5 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 size={14} />
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* GENESIS & HISTORICAL FOUNDATION */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#5C6225]/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
              <Building2 size={14} />
              <span>Historical Genesis</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
              Origin & Evolution of NCC (ਐੱਨ.ਸੀ.ਸੀ. ਦੀ ਸਥਾਪਨਾ)
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
              NCC ਦੀ ਸ਼ੁਰੂਆਤ 'ਯੂਨੀਵਰਸਿਟੀ ਕੋਰ' (UC) ਤੋਂ ਹੋਈ ਸੀ, ਜਿਸਦੀ ਸਥਾਪਨਾ ਭਾਰਤੀ ਰੱਖਿਆ ਐਕਟ, 1917 ਦੇ ਅਧੀਨ ਫੌਜ ਵਿੱਚ ਕਮੀ ਨੂੰ ਪੂਰਾ ਕਰਨ ਦੇ ਉਦੇਸ਼ ਨਾਲ ਕੀਤੀ ਗਈ ਸੀ। 1920 ਵਿੱਚ, ਜਦੋਂ ਭਾਰਤੀ ਖੇਤਰੀ ਐਕਟ ਪਾਸ ਕੀਤਾ ਗਿਆ, ਤਾਂ ਯੂਨੀਵਰਸਿਟੀ ਕੋਰ ਦੀ ਜਗ੍ਹਾ 'ਯੂਨੀਵਰਸਿਟੀ ਟ੍ਰੇਨਿੰਗ ਕੋਰ' (UTC) ਨੇ ਲੈ ਲਈ।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-bold text-[#5C6225] block uppercase tracking-wider">1917 — 1920</span>
              <h3 className="font-bold text-[#0C1D3F] text-base mt-1">University Corps (UC)</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Formed under Indian Defence Act 1917; later reconstituted as University Training Corps (UTC) in 1920.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-bold text-[#5C6225] block uppercase tracking-wider">1942 — 1946</span>
              <h3 className="font-bold text-[#0C1D3F] text-base mt-1">UOTC & Kunzru Committee</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Renamed University Officers Training Corps. Pt. H.N. Kunzru Committee (1946) laid blueprint for national youth corps.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-bold text-[#5C6225] block uppercase tracking-wider">15 July 1948</span>
              <h3 className="font-bold text-[#0C1D3F] text-base mt-1">Statutory Birth of NCC</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Established under the National Cadet Corps Act (No. XXXI of 1948) passed by the Indian Parliament.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-bold text-[#5C6225] block uppercase tracking-wider">1949 — 1952</span>
              <h3 className="font-bold text-[#0C1D3F] text-base mt-1">Girls, Air & Naval Wings</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Girls Division added in 1949 for equal opportunity; Air Wing instituted in 1950, and Naval Wing in 1952.
              </p>
            </div>
          </div>
        </section>

        {/* NCC AT GOVERNMENT COLLEGE DERA BASSI */}
        <section className="bg-gradient-to-br from-[#FAF9F5] to-[#F1F4DE] rounded-3xl p-8 sm:p-12 border border-[#D6DC9F] shadow-xs space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[#5C6225] bg-white px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-2xs border border-[#D6DC9F] mb-2">
              <Flag size={14} className="text-[#b1ba61]" />
              <span>Campus Unit Profile</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
              NCC Army Wing at Government College Dera Bassi
            </h2>
            <p className="text-slate-700 text-sm sm:text-base mt-2 leading-relaxed">
              ਕਾਲਜ ਵਿੱਚ ਸੈਸ਼ਨ <strong>2025-26</strong> ਤੋਂ ਐੱਨ.ਸੀ.ਸੀ. ਦੀ ਸਫ਼ਲ ਸ਼ੁਰੂਆਤ ਕੀਤੀ ਗਈ ਹੈ। ਕਾਲਜ ਵਿਚਲੀ ਐੱਨ.ਸੀ.ਸੀ. ਕੰਪਨੀ (ਆਰਮੀ ਵਿੰਗ) <strong>'26 ਪੰਜਾਬ ਬਟਾਲੀਅਨ ਐੱਨ.ਸੀ.ਸੀ., ਮੋਹਾਲੀ'</strong> ਦੇ ਅਧੀਨ ਕੰਮ ਕਰ ਰਹੀ ਹੈ।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#0C1D3F] text-white flex items-center justify-center font-bold">
                160
              </div>
              <h3 className="font-bold text-base text-[#0C1D3F]">Sanctioned Company Strength</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                ਕੁੱਲ 160 ਕੈਡਿਟਾਂ ਦੀ ਮਨਜ਼ੂਰੀ ਪ੍ਰਾਪਤ ਕੰਪਨੀ, providing a structured military training ground across three consecutive years of graduation.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#5C6225] text-white flex items-center justify-center font-bold">
                53
              </div>
              <h3 className="font-bold text-base text-[#0C1D3F]">Annual Fresh Enrollment</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                ਹਰ ਨਵੇਂ ਸੈਸ਼ਨ ਦੌਰਾਨ ਲੱਗਭੱਗ 53 ਨਵੇਂ ਕੈਡਿਟ ਭਰਤੀ ਕੀਤੇ ਜਾਂਦੇ ਹਨ through a merit-based 3-tier recruitment protocol.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#b1ba61] text-[#0C1D3F] flex items-center justify-center font-bold">
                <Shield size={20} />
              </div>
              <h3 className="font-bold text-base text-[#0C1D3F]">26 Punjab Battalion Attachment</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Regular inspection, training sessions, weapons handling, and certification administered directly by Army officers and PI staff.
              </p>
            </div>
          </div>
        </section>

        {/* 3-TIER SELECTION PROCESS */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#5C6225]/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
              <Target size={14} />
              <span>Enrollment Protocol</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
              Three-Tier Transparent Selection Process (ਚੋਣ ਪ੍ਰਕਿਰਿਆ)
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              ਨਿਯਮਾਂ ਅਧਾਰਿਤ ਚੋਣ ਪ੍ਰਕਿਰਿਆ ਰਾਹੀਂ ਹਰ ਸਾਲ ਕੰਪਨੀ ਵਿਚ ਨਵੇਂ ਕੈਡਿਟਾਂ ਦੀ ਚੋਣ ਕੀਤੀ ਜਾਂਦੀ ਹੈ:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {selectionSteps.map((s, idx) => {
              const SIcon = s.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between hover:border-[#b1ba61] transition-all">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-white shadow-2xs border border-slate-200 flex items-center justify-center text-[#0C1D3F]">
                        <SIcon size={22} className="text-[#5C6225]" />
                      </div>
                      <span className="text-xs font-black uppercase tracking-wider text-slate-400">
                        {s.step}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-[#0C1D3F]">
                      {s.title}
                    </h3>
                    <span className="font-gurmukhi text-xs text-[#5C6225] font-semibold block mt-0.5 mb-2">
                      {s.punjabi}
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {s.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-slate-200 flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                    <CheckCircle2 size={13} className="text-[#b1ba61]" />
                    <span>Mandatory Qualifying Stage</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* AIMS & OBJECTIVES */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#5C6225]/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
              <Award size={14} />
              <span>Core Mandate</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
              Aims & Objectives of NCC (ਐੱਨ.ਸੀ.ਸੀ ਦਾ ਉਦੇਸ਼)
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Fostering ideals of selfless service, secular ethos, and fearless leadership:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {coreAims.map((aim, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-4">
                <span className="w-10 h-10 rounded-xl bg-white text-[#5C6225] font-black text-sm flex items-center justify-center shrink-0 border border-slate-200 shadow-2xs">
                  {aim.number}
                </span>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-[#0C1D3F]">
                    {aim.title}
                  </h3>
                  <span className="font-gurmukhi text-xs text-[#5C6225] font-semibold block">
                    {aim.punjabi}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                    {aim.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* AUTHENTIC PHOTO GALLERY */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#5C6225]/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                <Flag size={14} />
                <span>On-Campus & Camp Archives</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
                NCC Activities & Cadet Life Gallery
              </h2>
            </div>
            <span className="text-xs text-slate-500 font-medium">
              Click any photo to enlarge
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
            {galleryImages.map((img, idx) => (
              <div 
                key={idx}
                onClick={() => setSelectedImage(img)}
                className="group bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <img 
                    src={img.src} 
                    alt={img.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#0C1D3F]/85 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/20">
                    {img.tag}
                  </div>
                  <div className="absolute top-3 right-3 bg-black/60 text-white p-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 size={16} />
                  </div>
                </div>

                <div className="p-5 border-t border-slate-200 space-y-1.5">
                  <h3 className="font-bold text-sm text-[#0C1D3F] group-hover:text-[#5C6225] transition-colors">
                    {img.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {img.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BENEFITS & CAREER OPPORTUNITIES */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#5C6225]/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
              <Medal size={14} />
              <span>Career Advantages</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
              Benefits of Joining NCC (ਐੱਨ.ਸੀ.ਸੀ ਦੇ ਲਾਭ)
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Cadets gain an undeniable competitive edge in defense services, government recruitment, and personality maturity:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Defence & Government Job Preferences',
                punjabi: 'ਸਰਕਾਰੀ ਨੌਕਰੀਆਂ ਅਤੇ ਸੈਨਾ ਵਿੱਚ ਤਰਜੀਹ',
                desc: 'Special bonus marks and reserved vacancies in Indian Armed Forces (IMA, OTA, NDA, Air Force Academy, Naval Academy), CAPF, and Punjab Police for NCC ‘B’ and ‘C’ certificate holders.'
              },
              {
                title: 'Exemplary Leadership & Teamwork',
                punjabi: 'ਅਗਵਾਈ ਅਤੇ ਟੀਮ ਵਰਕ ਦੀ ਕਾਬਲੀਅਤ',
                desc: 'Comprehensive practical exposure in commanding squads, managing crisis drills, organizing college events, and working cohesively in multi-cultural teams.'
              },
              {
                title: 'Unshakable Self-Confidence & Discipline',
                punjabi: 'ਆਤਮ-ਵਿਸ਼ਵਾਸ ਅਤੇ ਅਨੁਸ਼ਾਸਨ ਵਿਚ ਵਾਧਾ',
                desc: 'Military protocol, parade bearing, time management, and mental resilience cultivate lifelong moral conviction and poised bearing.'
              },
              {
                title: 'National & Adventure Camp Exposure',
                punjabi: 'ਕੌਮੀ ਪੱਧਰ ਦੇ ਸਿਖਲਾਈ ਕੈਂਪ',
                desc: 'Opportunities to participate in prestigious camps across the country including ATC, Adventure Trekking, Army Attachment, Republic Day Camp (RDC), and Yuva Aapda Mitra.'
              },
              {
                title: 'Social Service & Disaster Response',
                punjabi: 'ਸਮਾਜ ਭਲਾਈ ਅਤੇ ਆਪਦਾ ਪ੍ਰਬੰਧਨ',
                desc: 'Active training in disaster management, blood donation, environmental drives, anti-drug rallies, and community health missions.'
              },
              {
                title: 'Arms Training & Military Drill Experience',
                punjabi: 'ਆਰਮੀ ਤਰਜ ਦੀ ਸਿਖਲਾਈ',
                desc: 'Live experience in weapon handling, obstacle crossing, map reading, field craft, and military etiquette directly from the Indian Army.'
              }
            ].map((ben, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#b1ba61] transition-all">
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-[#5C6225] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-sm text-[#0C1D3F]">{ben.title}</h3>
                    <span className="font-gurmukhi text-xs text-[#5C6225] font-semibold block mt-0.5 mb-1.5">
                      {ben.punjabi}
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed">{ben.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Camp Exposure Grid */}
          <div className="pt-6 border-t border-slate-200">
            <h3 className="text-base font-bold text-[#0C1D3F] mb-4">Prominent NCC Camp Opportunities:</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {campExposures.map((camp, cIdx) => (
                <div key={cIdx} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h4 className="text-xs font-bold text-[#0C1D3F]">{camp.name}</h4>
                  <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">{camp.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* NODAL CONTACT & HELP DESK */}
        <section className="bg-[#FAF9F5] rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5C6225] bg-[#5C6225]/10 px-3 py-1 rounded-full mb-3">
                <Building2 size={13} />
                <span>NCC Office</span>
              </div>
              <h3 className="text-xl font-black text-[#0C1D3F]">Join the NCC Cadet Corps</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Eligible 1st-year students of B.A., B.Com, B.Sc., and BCA can apply for enrollment during the opening cycle of each academic session.
              </p>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center gap-3">
                <Shield size={16} className="text-[#5C6225] shrink-0" />
                <span><strong>Affiliated Unit:</strong> 26 Punjab Battalion NCC, Mohali</span>
              </div>
              <div className="flex items-center gap-3">
                <Users size={16} className="text-[#5C6225] shrink-0" />
                <span><strong>Wing:</strong> Senior Division (Army Wing)</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-[#5C6225] shrink-0" />
                <span><strong>Email:</strong> gcderabassi@gmail.com</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-3 justify-center">
              <Link 
                to="/students/admission-rules" 
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-[#0C1D3F] hover:bg-[#152E55] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>View Admission Guidelines</span>
                <ChevronRight size={14} />
              </Link>
              <Link 
                to="/extra-curricular/nss" 
                className="inline-flex items-center justify-center gap-2 text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b1ba61] px-5 py-3 rounded-xl transition-colors shadow-xs"
              >
                <span>Explore NSS Wing</span>
                <ChevronRight size={14} />
              </Link>
            </div>

          </div>
        </section>

      </div>

      {/* LIGHTBOX MODAL */}
      {selectedImage && (
        <div 
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative animate-in fade-in zoom-in-95 duration-200"
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 hover:bg-black/75 text-white transition-colors"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
            <div className="bg-slate-900 max-h-[75vh] flex items-center justify-center p-4">
              <img 
                src={selectedImage.src} 
                alt={selectedImage.title} 
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-lg"
              />
            </div>
            <div className="p-6 bg-white space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5C6225] bg-[#5C6225]/10 px-3 py-1 rounded-full uppercase tracking-wider">
                {selectedImage.tag}
              </div>
              <h3 className="text-lg font-bold text-[#0C1D3F]">
                {selectedImage.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {selectedImage.caption}
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default NccPage;