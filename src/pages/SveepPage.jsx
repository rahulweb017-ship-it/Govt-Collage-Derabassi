import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Home, 
  Vote, 
  Sparkles, 
  Award, 
  Calendar, 
  CheckCircle2, 
  ArrowRight, 
  Users, 
  ShieldCheck, 
  Building2, 
  Phone, 
  Mail,
  ExternalLink,
  FileText,
  Target,
  Eye,
  Compass,
  Smartphone,
  Accessibility,
  CheckCircle,
  HelpCircle,
  X,
  Maximize2,
  Newspaper,
  UserCheck,
  GraduationCap
} from 'lucide-react';

const SveepPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const objectives = [
    {
      number: "01",
      title: "Universal Voter Registration",
      icon: UserCheck,
      color: "bg-blue-50 text-blue-700 border-blue-200",
      points: [
        "Ensure the registration of all eligible citizens, particularly 18–19-year-old first-time voters, women, third-gender persons, Persons with Disabilities (PwDs), and marginalized communities.",
        "Encourage the regular updating and correction of electoral rolls to maintain accurate and error-free voter lists."
      ]
    },
    {
      number: "02",
      title: "Increasing Voter Turnout",
      icon: Users,
      color: "bg-amber-50 text-amber-800 border-amber-200",
      points: [
        "Address issues such as voter apathy, youth disengagement, and gender gaps in electoral participation.",
        "Motivate registered voters to actively participate in elections and exercise their fundamental democratic right to vote."
      ]
    },
    {
      number: "03",
      title: "Promoting Informed and Ethical Voting",
      icon: ShieldCheck,
      color: "bg-emerald-50 text-emerald-800 border-emerald-200",
      points: [
        "Educate voters about the importance of making informed, independent, and responsible electoral choices.",
        "Discourage electoral malpractices and inducements such as vote-buying, distribution of liquor or material incentives, coercion, fear, and the divisive influence of money, caste, or religion."
      ]
    },
    {
      number: "04",
      title: "Demystifying the Electoral Process",
      icon: Smartphone,
      color: "bg-indigo-50 text-indigo-800 border-indigo-200",
      points: [
        "Create hands-on awareness about electoral technologies and digital platforms including Electronic Voting Machines (EVMs), Voter Verifiable Paper Audit Trail (VVPAT), cVIGIL, ECINET, SIR (2026 Punjab), and the Voter Helpline App.",
        "Educate citizens about polling-station locations, EPIC issuance, voter registration/correction procedures, and postal-ballot facilities."
      ]
    },
    {
      number: "05",
      title: "Ensuring Accessibility and Inclusion",
      icon: Accessibility,
      color: "bg-purple-50 text-purple-800 border-purple-200",
      points: [
        "Provide detailed information regarding accessible electoral facilities for Persons with Disabilities (PwDs), senior citizens, and other voters requiring assistance.",
        "Promote awareness about barrier-free facilities such as ramps, Braille-enabled EVMs, wheelchairs, and dedicated voter-assistance services at polling booths."
      ]
    }
  ];

  const collegeActivities = [
    {
      title: "Voter Registration Camps",
      subtitle: "On-the-Spot Form 6 Submission",
      desc: "Special camps organized in collaboration with the Higher Education Department and District Election Office, SAS Nagar. Facilitates instant online enrollment, document verification, and EPIC card processing for all students turning 18.",
      icon: FileText
    },
    {
      title: "Celebration of National Voters’ Day",
      subtitle: "Annual Observance on 25 January",
      desc: "Solemn celebration commemorating the foundation day of the Election Commission of India. Features the National Voter Pledge, badge ceremonies for newly enrolled student voters, essay and declamation contests, and cultural presentations.",
      icon: Calendar
    },
    {
      title: "Chunavi Pathshala (Electoral Literacy Club)",
      subtitle: "Experiential Civic Learning",
      desc: "Interactive peer-to-peer learning forums conducted in coordination with the Electoral Literacy Club (ELC). Students explore voting simulations, mock polling, EVM/VVPAT demonstrations, and ethical voting dialogues.",
      icon: GraduationCap
    }
  ];

  const galleryItems = [
    {
      src: "/images/sveep/sveep_image_3.jpeg",
      title: "SVEEP Voter Literacy Camp & Chunavi Pathshala in Session",
      caption: "Classroom awareness camp under the banner 'My Vote My Power' organized at Government College Dera Bassi with faculty leadership and eager student voters.",
      tag: "Campus Activity"
    },
    {
      src: "/images/sveep/sveep_image_2.jpeg",
      title: "Punjabi Jagran Press Coverage: Special Voter Camp",
      caption: "Newspaper clipping: 'ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਵੋਟ ਦੀ ਮਹੱਤਤਾ ਬਾਰੇ ਕੀਤਾ ਜਾਗਰੂਕ' — Chief Guest Smt. Prabhjot Kaur (Chairperson, District Planning Board Mohali), Principal Smt. Vinita Rao, SVEEP Convener Dr. Prabhjot, and Shri Sunil Kumar addressing students.",
      tag: "Press Report"
    }
  ];

  const leadershipTeam = [
    {
      name: "Smt. Vinita Rao",
      role: "Principal & Institutional Patron",
      affiliation: "Government College, Dera Bassi",
      note: "Presided over the SVEEP voter campaigns, guiding students on constitutional ethics and their vital role as young democratic decision-makers."
    },
    {
      name: "Smt. Prabhjot Kaur",
      role: "Chief Guest & Chairperson",
      affiliation: "District Planning Board, SAS Nagar (Mohali)",
      note: "Distinguished guest who addressed students on the transformative power of voting and welfare schemes available to registered youth upon reaching 18."
    },
    {
      name: "Shri Sunil Kumar",
      role: "Member, SVEEP Committee",
      affiliation: "Government College, Dera Bassi",
      note: "Guides students through online voter portal procedures, Form 6 verification, and Chunavi Pathshala sessions."
    },
    {
      name: "Dr. Navin",
      role: "Faculty & Stage Coordinator",
      affiliation: "Government College, Dera Bassi",
      note: "Coordinated proceedings for the special voter registration camps and interactive electoral literacy conclaves."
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
          <span className="text-slate-600 font-medium">Extra Curricular</span>
          <span>/</span>
          <span className="text-[#b1ba61] font-bold">SVEEP</span>
        </div>

        {/* HERO BANNER */}
        <section className="bg-gradient-to-br from-[#0C1D3F] via-[#152E55] to-[#2E3614] text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden border border-slate-700/40">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#b1ba61]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#CAD182]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="inline-flex items-center gap-2 bg-[#F7F8F0] text-[#5C6225] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider shadow-sm border border-[#D6DC9F]">
                  <Sparkles size={14} className="text-[#b1ba61]" />
                  <span>Extra Curricular Wing #02</span>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur text-white px-3.5 py-1.5 rounded-full text-xs font-semibold border border-white/20">
                  <Vote size={13} className="text-[#CAD182]" />
                  <span>ECI Flagship Initiative Since 2009</span>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-200 px-3.5 py-1.5 rounded-full text-xs font-bold border border-emerald-400/30">
                  <Award size={13} className="text-emerald-300" />
                  <span>Motto: No Voter to be Left Behind</span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                SVEEP — Systematic Voters’ Education
              </h1>
              <p className="font-gurmukhi text-lg sm:text-2xl text-amber-200/95 font-medium mt-2">
                ਸਵੀਪ — ਯੋਜਨਾਬੱਧ ਵੋਟਰ ਸਿੱਖਿਆ ਅਤੇ ਚੋਣ ਭਾਗੀਦਾਰੀ · "ਮੇਰੀ ਵੋਟ ਮੇਰੀ ਤਾਕਤ"
              </p>

              <p className="text-slate-200 text-sm sm:text-base max-w-3xl mt-4 leading-relaxed font-light">
                SVEEP (Systematic Voters’ Education and Electoral Participation) is the flagship programme of the Election Commission of India (ECI), launched in 2009 to promote voter education, spread electoral awareness, and encourage active participation in the democratic process of India.
              </p>

              {/* Quick Metrics */}
              <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-[#CAD182]">2009</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">Launched by ECI</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-white">100%</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">Eligible Youth Target</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-emerald-300">25 Jan</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">National Voters’ Day</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-amber-300">ELC</span>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-medium">Chunavi Pathshala</span>
                </div>
              </div>
            </div>

            {/* Right Card: Authentic Campus Photo */}
            <div className="lg:col-span-4 flex justify-center">
              <div 
                onClick={() => setSelectedImage(galleryItems[0])}
                className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20 group w-full max-w-sm aspect-[4/3] bg-slate-800 cursor-pointer"
              >
                <img 
                  src="/images/sveep/sveep_image_3.jpeg" 
                  alt="SVEEP Awareness Session at GCD" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C1D3F]/85 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-left bg-black/40 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/15">
                  <div className="text-xs font-bold text-[#CAD182] flex items-center gap-1.5">
                    <Vote size={12} />
                    <span>My Vote My Power — SVEEP Camp</span>
                  </div>
                  <div className="text-[11px] text-slate-200">Government College, Dera Bassi</div>
                </div>
                <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md p-1.5 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 size={14} />
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* VISION & MISSION */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-xs relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#5C6225]/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <Eye size={14} />
                <span>Our Vision</span>
              </div>
              <h2 className="text-2xl font-black text-[#0C1D3F]">
                Informed, Ethical & Active Democracy
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                To build an active, informed, and participatory democracy in India, where every eligible citizen is encouraged to register as a voter and cast an informed, ethical, and independent vote without fear, coercion, or inducement.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500 font-medium">
              <CheckCircle size={14} className="text-[#b1ba61]" />
              <span>Universal civic empowerment across every segment of society</span>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-xs relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#5C6225]/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <Compass size={14} />
                <span>Our Mission</span>
              </div>
              <h2 className="text-2xl font-black text-[#0C1D3F]">
                Targeted Outreach & Inclusive Participation
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                To reach every eligible citizen across diverse demographic and geographic groups through targeted voter-education initiatives, systematic interventions, and accessible electoral facilities, thereby promoting universal voter registration and maximum participation in every election.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500 font-medium">
              <CheckCircle size={14} className="text-[#b1ba61]" />
              <span>Accessible electoral infrastructure and barrier-free franchise</span>
            </div>
          </div>
        </section>

        {/* 5 CORE OBJECTIVES */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#5C6225]/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
              <Target size={14} />
              <span>Strategic Focus</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
              Five Core Objectives of SVEEP
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
              The national guidelines of SVEEP are built upon five foundational pillars designed to eliminate gaps between eligibility, registration, and active democratic voting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {objectives.map((obj, idx) => {
              const IconComp = obj.icon;
              return (
                <div 
                  key={idx} 
                  className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 hover:shadow-md flex flex-col justify-between ${
                    idx === 0 || idx === 3 ? 'md:col-span-1' : ''
                  } ${obj.color.split(' ')[0]} bg-opacity-40 border-slate-200`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-white shadow-xs border border-slate-200 flex items-center justify-center font-bold text-[#0C1D3F]">
                        <IconComp size={22} className="text-[#5C6225]" />
                      </div>
                      <span className="text-2xl font-black text-slate-300 tracking-wider">
                        {obj.number}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[#0C1D3F] mb-3">
                      {obj.title}
                    </h3>

                    <ul className="space-y-2.5">
                      {obj.points.map((pt, pIdx) => (
                        <li key={pIdx} className="text-xs sm:text-sm text-slate-600 leading-relaxed flex items-start gap-2">
                          <CheckCircle2 size={15} className="text-[#b1ba61] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-3 border-t border-slate-200/60 flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                    <span>Priority Pillar</span>
                    <span>•</span>
                    <span className="text-[#5C6225]">ECI Mandate</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SVEEP AT GOVERNMENT COLLEGE DERA BASSI */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#5C6225]/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
              <Building2 size={14} />
              <span>Campus Execution</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
              SVEEP at Government College Dera Bassi
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
              As a higher educational institution, Government College Dera Bassi primarily focuses on encouraging young voters, particularly college students and first-time voters, to actively participate in India’s electoral democracy.
            </p>
            <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
              The college seeks to create awareness among students about India's rich democratic traditions, constitutional values, and the importance of electoral participation through focused campus activities:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {collegeActivities.map((act, idx) => {
              const ActIcon = act.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl bg-[#FBFBFA] border border-slate-200 hover:border-[#b1ba61] hover:shadow-sm transition-all flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#5C6225]/10 text-[#5C6225] flex items-center justify-center font-bold mb-4">
                      <ActIcon size={22} />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#b1ba61] block mb-1">
                      {act.subtitle}
                    </span>
                    <h3 className="text-base font-bold text-[#0C1D3F] mb-2">
                      {act.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {act.desc}
                    </p>
                  </div>
                  <div className="mt-6 pt-3 border-t border-slate-200 flex items-center gap-1.5 text-xs font-semibold text-[#5C6225]">
                    <CheckCircle size={14} />
                    <span>Annual Flagship Feature</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-6 rounded-2xl bg-amber-50/60 border border-amber-200 text-xs sm:text-sm text-amber-900 leading-relaxed">
            <strong>Institutional Objective:</strong> Through these continuous initiatives, Government College Dera Bassi aims to develop informed, responsible, and active young citizens and strengthen the culture of electoral participation and democratic engagement among students.
          </div>
        </section>

        {/* AUTHENTIC MEDIA & PRESS COVERAGE */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#5C6225]/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                <Newspaper size={14} />
                <span>Archived Press & Photo Records</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
                Activities in the Media & On Campus
              </h2>
            </div>
            <span className="text-xs text-slate-500 font-medium">
              Click any image to enlarge
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
            {galleryItems.map((item, idx) => (
              <div 
                key={idx}
                onClick={() => setSelectedImage(item)}
                className="group bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300"
              >
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <img 
                    src={item.src} 
                    alt={item.title}
                    className="w-full h-full object-contain p-2 group-hover:scale-[1.02] transition-transform duration-500" 
                  />
                  <div className="absolute top-3 left-3 bg-[#0C1D3F]/85 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/20">
                    {item.tag}
                  </div>
                  <div className="absolute top-3 right-3 bg-black/60 text-white p-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 size={16} />
                  </div>
                </div>
                <div className="p-5 border-t border-slate-200 space-y-2">
                  <h3 className="font-bold text-sm sm:text-base text-[#0C1D3F] group-hover:text-[#5C6225] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FACULTY LEADERSHIP & SVEEP COMMITTEE */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xs space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[#5C6225] bg-[#5C6225]/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
              <Users size={14} />
              <span>Leadership & Committee</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
              SVEEP Faculty Committee & Dignitaries
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Dedicated institutional leadership guiding electoral literacy and student enrollment at Government College Dera Bassi:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
            {leadershipTeam.map((lead, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#b1ba61] transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-full bg-[#0C1D3F] text-white flex items-center justify-center font-black text-sm mb-3">
                    {lead.name.split(' ').slice(-1)[0][0]}
                  </div>
                  <h3 className="text-base font-bold text-[#0C1D3F]">
                    {lead.name}
                  </h3>
                  <span className="text-xs font-semibold text-[#5C6225] block mt-0.5">
                    {lead.role}
                  </span>
                  <span className="text-[11px] text-slate-500 block mb-3">
                    {lead.affiliation}
                  </span>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {lead.note}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] font-medium text-slate-500">
                  Official SVEEP Delegation
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* DIGITAL TOOLS & ACTION CENTER */}
        <section className="bg-gradient-to-br from-[#FAF9F5] to-[#F1F3E2] rounded-3xl p-8 sm:p-12 border border-[#D6DC9F] shadow-xs space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5C6225] bg-[#5C6225]/10 px-3 py-1 rounded-full">
                <Smartphone size={13} />
                <span>ECI Digital Electoral Platforms</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0C1D3F]">
                Register to Vote & Access Election Services Online
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Eligible students can complete voter registration (Form 6), check electoral roll status, apply for corrections (Form 8), or report irregularities via ECI's cutting-edge digital platforms:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-700">
                <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
                  <strong>cVIGIL App:</strong> Fast-track reporting of Model Code violations and election inducements within 100 minutes.
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
                  <strong>Voter Helpline App (VHA):</strong> Search electoral roll, download e-EPIC, and track Form 6 application status.
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
                  <strong>ECINET & SIR (Punjab):</strong> State election portal providing comprehensive constituency details.
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
                  <strong>Toll-Free Helpline 1950:</strong> 24x7 bilingual voter grievance and citizen assistance support.
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="text-center pb-2 border-b border-slate-100">
                <h3 className="font-black text-[#0C1D3F] text-lg">Are You 18 or Turning 18?</h3>
                <p className="text-xs text-slate-500 mt-1">Enroll online today as an Indian voter</p>
              </div>

              <div className="space-y-2.5">
                <a 
                  href="https://voters.eci.gov.in/" 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-[#0C1D3F] hover:bg-[#152E55] px-5 py-3.5 rounded-xl transition-colors shadow-sm"
                >
                  <span>Open ECI Voter Service Portal (voters.eci.gov.in)</span>
                  <ExternalLink size={14} />
                </a>

                <a 
                  href="https://voters.eci.gov.in/signup-form6" 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 text-xs font-bold text-[#0C1D3F] bg-[#CAD182] hover:bg-[#b1ba61] px-5 py-3 rounded-xl transition-colors shadow-sm"
                >
                  <span>Direct Link: Form 6 (New Voter)</span>
                  <ExternalLink size={14} />
                </a>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600">
                <span>College SVEEP Desk</span>
                <span className="font-bold text-[#5C6225]">Room #12, Admin Block</span>
              </div>
            </div>

          </div>
        </section>

        {/* BOTTOM NAV BETWEEN EXTRA CURRICULAR WINGS */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200">
          <Link 
            to="/extra-curricular/nss" 
            className="inline-flex items-center gap-2 text-xs font-bold text-[#0C1D3F] hover:text-[#5C6225] transition-colors"
          >
            <span>← Previous: 01. NSS — National Service Scheme</span>
          </Link>
          <Link 
            to="/extra-curricular/youth-club" 
            className="inline-flex items-center gap-2 text-xs font-bold text-[#0C1D3F] hover:text-[#5C6225] transition-colors"
          >
            <span>Next: 03. Youth Club →</span>
          </Link>
        </div>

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

export default SveepPage;