import React, { useState } from 'react';
import {
  Trophy,
  Sparkles,
  Calendar,
  MapPin,
  Award,
  Theater,
  Music,
  Users,
  Languages,
  Star,
  CheckCircle2,
  FileText,
  Flame,
  Sun,
  Flower2,
  Mic2,
  Medal,
  Ribbon
} from 'lucide-react';

const festivalHighlights = [
  {
    rank: '1st Place',
    level: 'Punjab State Level',
    title: 'Inter-Varsity Youth Festival',
    detail: 'Mime Team • GNDU Amritsar • 20 Universities',
    accent: 'text-[#CAD182]'
  },
  {
    rank: 'Gold Medal',
    level: 'University Level (6 Zones)',
    title: 'Inter-Zonal Youth & Folk Festival',
    detail: '1st Place Trophy in Mime • Punjabi University, Patiala',
    accent: 'text-amber-300'
  },
  {
    rank: '6 Awards',
    level: 'Ropar–Fatehgarh Zone',
    title: 'Zonal Youth & Folk Festival',
    detail: '1st Mime & Short Film • 2nd Guddian Patole • 3rd in 3 Events',
    accent: 'text-emerald-300'
  },
  {
    rank: '2nd Prize',
    level: 'District Drama Competition',
    title: 'Play "Chitta Punjab"',
    detail: 'Mohali • ₹2,000 Cash Award to Student Director',
    accent: 'text-sky-300'
  }
];

const mimeChampions = [
  { pa: 'ਕਰਮਜੀਤ ਸਿੰਘ', en: 'Karamjit Singh' },
  { pa: 'ਅਜੇ', en: 'Ajay' },
  { pa: 'ਗੁੱਡੀ ਕੁਮਾਰੀ', en: 'Guddi Kumari' },
  { pa: 'ਪ੍ਰਭਾਤ ਯਾਦਵ', en: 'Prabhat Yadav' },
  { pa: 'ਚੇਤਨਾ', en: 'Chetna' },
  { pa: 'ਆਸਥਾ', en: 'Aastha' },
  { pa: 'ਸ਼ਾਲੂ', en: 'Shalu' }
];

const culturalReports = [
  {
    id: 'talent-hunt',
    number: '01',
    category: 'youth-festival',
    categoryLabel: 'Youth Festival Preparation',
    titlePa: 'ਪ੍ਰਤਿਭਾ ਖੋਜ ਮੁਕਾਬਲਾ',
    titleEn: 'Talent Hunt Competition (Pratibha Khoj)',
    datePa: '30 ਅਗਸਤ 2025 (ਸ਼ਨੀਵਾਰ)',
    dateEn: '30 August 2025 (Saturday)',
    venue: 'Government College, Dera Bassi',
    badge: 'Selection & Auditions',
    icon: Sparkles,
    highlightsEn: [
      'Organized by the College Cultural Committee to scout and prepare student talent for the Zonal Youth & Folk Festival.',
      'Performances across Music, Poetry Recitation, Speech, Skit, Monologue, and Folk Dance.',
      'Students were also briefed on newly updated Punjabi University Youth & Folk Festival competition rules.'
    ],
    textPa:
      "ਕਾਲਜ ਵਿਖੇ ਮਿਤੀ 30 ਅਗਸਤ 2025 ਦਿਨ ਸ਼ਨੀਵਾਰ ਨੂੰ 'ਪ੍ਰਤਿਭਾ ਖੋਜ ਮੁਕਾਬਲਾ' ਕਰਵਾਇਆ ਗਿਆ। ਕਾਲਜ ਦੀ ਸਭਿਆਚਾਰਕ ਕਮੇਟੀ ਵੱਲੋਂ ਕਰਵਾਏ ਗਏ ਇਸ ਪ੍ਰੋਗਰਾਮ ਦਾ ਉਦੇਸ਼ 'ਖ਼ੇਤਰੀ ਯੁਵਕ ਅਤੇ ਲੋਕ ਮੇਲੇ' ਦੀਆਂ ਤਿਆਰੀਆਂ ਵਜੋਂ ਸਾਹਿਤ-ਕਲਾ ਦੀਆਂ ਵਿਭਿੰਨ ਵੰਨਗੀਆਂ ਲਈ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਚੋਣ ਕਰਨਾ ਸੀ। ਪ੍ਰੋਗਰਾਮ ਦੌਰਾਨ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਸੰਗੀਤਕ, ਕਵਿਤਾ ਉਚਾਰਣ, ਭਾਸ਼ਣ, ਸਕਿੱਟ, ਮੋਨੋਲੌਗ, ਲੋਕ ਨਾਚ ਆਦਿ ਵੰਨਗੀਆਂ ਵਿਚ ਆਪਣੀਆਂ ਪੇਸ਼ਕਾਰੀਆਂ ਦਿੱਤੀਆਂ। ਇਸਦੇ ਨਾਲ ਹੀ ਯੁਵਕ ਅਤੇ ਲੋਕ ਮੇਲੇ ਦੇ ਵਿਭਿੰਨ ਮੁਕਾਬਲਿਆਂ ਦੇ ਕੁੱਝ ਨਵੇਂ ਬਦਲੇ ਹੋਏ ਨਿਯਮਾਂ ਬਾਰੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਜਾਣਕਾਰੀ ਦਿੱਤੀ ਗਈ।"
  },
  {
    id: 'zonal-festival',
    number: '02',
    category: 'youth-festival',
    categoryLabel: 'Zonal Youth Festival',
    titlePa: 'ਖ਼ੇਤਰੀ ਯੁਵਕ ਅਤੇ ਲੋਕ ਮੇਲਾ',
    titleEn: 'Zonal Youth & Folk Festival 2025 (Ropar–Fatehgarh Zone)',
    datePa: '30 ਅਕਤੂਬਰ – 02 ਨਵੰਬਰ 2025',
    dateEn: '30 October – 02 November 2025',
    venue: 'Doaba Degree College, Ghataur (Punjabi University, Patiala)',
    badge: '1st • 2nd • 3rd Prizes',
    featured: true,
    icon: Trophy,
    awards: [
      { pos: '1st Place', items: 'Mime (ਮਾਈਮ) & Short Film (ਲਘੂ ਫਿਲਮ)' },
      { pos: '2nd Place', items: 'Guddian Patole (ਗੁੱਡੀਆਂ ਪਟੋਲੇ)' },
      { pos: '3rd Place', items: 'Nukkad Natak (ਨੁੱਕੜ ਨਾਟਕ), Cartooning (ਕਾਰਟੂਨਿੰਗ) & Peerhi Weaving (ਪੀੜ੍ਹੀ ਬੁਣਨਾ)' }
    ],
    highlightsEn: [
      'Students competed across music, literary arts, folk arts, fine arts, and theatre at Punjabi University Patiala’s Ropar–Fatehgarh Zonal Youth & Folk Festival.',
      'Clinched 1st place in Mime & Short Film, 2nd in Guddian Patole, and 3rd in Nukkad Natak, Cartooning & Peerhi Weaving.'
    ],
    textPa:
      'ਪੰਜਾਬੀ ਯੂਨੀਵਰਸਿਟੀ ਪਟਿਆਲਾ ਦਾ ਰੋਪੜ-ਫਤਹਿਗੜ੍ਹ ਖੇਤਰ ਦਾ ਖੇਤਰੀ ਯੁਵਕ ਅਤੇ ਲੋਕ ਮੇਲਾ 2025 ਮਿਤੀ 30 ਅਕਤੂਬਰ 2025 ਤੋਂ 02 ਨੰਵਬਰ ਤੱਕ ਦੁਆਬਾ ਡਿਗਰੀ ਕਾਲਜ ਘਟੌਰ ਵਿਖੇ ਹੋਇਆ । ਇਸ ਖੇਤਰੀ ਯੁਵਕ ਅਤੇ ਲੋਕ ਮੇਲੇ ਵਿੱਚ ਕਾਲਜ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਸੰਗੀਤਕ , ਸਾਹਿਤਕ , ਲੋਕ ਕਲਾਵਾਂ, ਕੋਮਲ ਕਲਾਵਾਂ ਅਤੇ ਰੰਗਮੰਚ ਦੀਆਂ ਭਿੰਨ-ਭਿੰਨ ਵੰਨਗੀਆਂ ਦੇ ਮੁਕਾਬਲਿਆਂ ਵਿੱਚ ਹਿੱਸਾ ਲਿਆ । ਇਹਨਾਂ ਵਿੱਚੋਂ ਮਾਈਮ ਅਤੇ ਲਘੂ ਫਿਲਮ ਵਿੱਚ ਪਹਿਲਾ ਸਥਾਨ,ਗੁੱਡੀਆਂ ਪਟੋਲੇ ਵਿੱਚ ਦੂਜਾ ਸਥਾਨ ਅਤੇ ਨੁੱਕੜ ਨਾਟਕ, ਕਾਰਟੂਨਿੰਗ ਤੇ ਪੀੜ੍ਹੀ ਬੁਣਨਾ ਵਿੱਚ ਤੀਜਾ ਸਥਾਨ ਹਾਸਲ ਕੀਤਾ ।'
  },
  {
    id: 'inter-zonal-festival',
    number: '03',
    category: 'youth-festival',
    categoryLabel: 'Inter-Zonal Youth Festival',
    titlePa: 'ਅੰਤਰ ਖ਼ੇਤਰੀ ਯੁਵਕ ਅਤੇ ਲੋਕ ਮੇਲਾ',
    titleEn: 'Inter-Zonal Youth & Folk Festival 2025 — Gold Medal & 1st Trophy',
    datePa: '20 ਨਵੰਬਰ – 23 ਨਵੰਬਰ 2025',
    dateEn: '20 – 23 November 2025',
    venue: 'Punjabi University, Patiala Campus (All 6 Zones)',
    badge: '1st Trophy • Gold Medal',
    featured: true,
    icon: Medal,
    highlightsEn: [
      'GCD’s Mime Team won the 1st Place Trophy and Gold Medals at the University-level Inter-Zonal Youth & Folk Festival competing against all 6 zones of Punjabi University, Patiala.',
      'Winning Team: Karamjit Singh, Ajay, Guddi Kumari, Prabhat Yadav, Chetna, Aastha, and Shalu.'
    ],
    textPa:
      'ਸਰਕਾਰੀ ਕਾਲਜ ਡੇਰਾ ਬੱਸੀ ਦੀ ਮਾਈਮ ਟੀਮ ਨੇ ਮਿਤੀ 20 ਨਵੰਬਰ 2025 ਤੋਂ 23 ਨਵੰਬਰ 2025 ਤੱਕ ਪੰਜਾਬੀ ਯੂਨੀਵਰਸਿਟੀ ਪਟਿਆਲਾ ਕੈਂਪਸ ਵਿਖੇ ਹੋਏ ਅੰਤਰ ਖੇਤਰੀ ਯੁਵਕ ਅਤੇ ਲੋਕ ਮੇਲੇ ਦੇ ਮੁਕਾਬਲੇ ਵਿੱਚ ਪਹਿਲੇ ਸਥਾਨ ਵਾਲੀ ਟਰਾਫੀ ਜਿੱਤ ਕੇ ਕਾਲਜ ਦਾ ਨਾਮ ਰੌਸ਼ਨ ਕੀਤਾ। ਮਾਈਮ ਵਿਚ ਸੋਨ ਤਮਗੇ ਪ੍ਰਾਪਤ ਕਰਨ ਵਾਲੇ ਇਹਨਾਂ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਆਪਣੀ ਸਖ਼ਤ ਮਿਹਨਤ, ਲਗਨ ਅਤੇ ਲਗਾਤਾਰ ਅਭਿਆਸ ਨਾਲ ਇਹ ਪ੍ਰਾਪਤੀ ਹਾਸਲ ਕੀਤੀ ਹੈ। ਪੰਜਾਬੀ ਯੂਨੀਵਰਸਿਟੀ ਪਟਿਆਲਾ ਨਾਲ ਸਬੰਧਿਤ ਸਾਰੇ ਕਾਲਜਾਂ ਦੇ ਕੁੱਲ ਛੇ ਖੇਤਰਾਂ ਦੇ ਯੂਨੀਵਰਸਿਟੀ ਪੱਧਰ ਉੱਪਰ ਹੋਏ ਮੁਕਾਬਲੇ ਵਿਚ ਪਹਿਲਾ ਸਥਾਨ ਹਾਸਲ ਕਰਨਾ ਸਰਕਾਰੀ ਕਾਲਜ ਅਤੇ ਇਲਾਕੇ ਲਈ ਬਹੁਤ ਮਾਣ ਵਾਲੀ ਗੱਲ ਹੈ। ਜੇਤੂ ਰਹਿਣ ਵਾਲੀ ਇਸ ਮਾਈਮ ਟੀਮ ਵਿਚ ਵਿਦਿਆਰਥੀ ਕਰਮਜੀਤ ਸਿੰਘ, ਅਜੇ, ਗੁੱਡੀ ਕੁਮਾਰੀ, ਪ੍ਰਭਾਤ ਯਾਦਵ, ਚੇਤਨਾ, ਆਸਥਾ ਅਤੇ ਸ਼ਾਲੂ ਸ਼ਾਮਲ ਸਨ।'
  },
  {
    id: 'state-intervarsity',
    number: '04',
    category: 'youth-festival',
    categoryLabel: 'State Inter-Varsity Youth Festival',
    titlePa: 'ਪੰਜਾਬ ਰਾਜ ਅੰਤਰ-ਵਰਸਿਟੀ ਯੁਵਕ ਮੇਲਾ',
    titleEn: 'Punjab State Inter-Varsity Youth Festival (Session 2025–26)',
    datePa: '30 ਨਵੰਬਰ – 02 ਦਸੰਬਰ 2025',
    dateEn: '30 November – 02 December 2025',
    venue: 'Guru Nanak Dev University (GNDU), Amritsar',
    badge: 'State 1st • 20 Universities',
    featured: true,
    icon: Award,
    highlightsEn: [
      'Organized by the Department of Youth Services, Punjab at GNDU, Amritsar with 20 universities from across Punjab participating.',
      'Representing Punjabi University, Patiala, Government College Dera Bassi’s Mime Team clinched 1st Place at the State Level.'
    ],
    textPa:
      "ਯੁਵਕ ਸੇਵਾਵਾਂ ਵਿਭਾਗ ਪੰਜਾਬ ਵੱਲੋਂ ਮਿਤੀ 30 ਨਵੰਬਰ 2025 ਤੋਂ 02 ਦਸੰਬਰ 2025 ਤੱਕ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਯੂਨੀਵਰਸਿਟੀ ਅੰਮ੍ਰਿਤਸਰ ਵਿਖੇ ਕਰਵਾਏ ਗਏ 'ਪੰਜਾਬ ਰਾਜ ਅੰਤਰ-ਵਰਸਿਟੀ ਯੁਵਕ ਮੇਲਾ (ਸੈਸ਼ਨ 2025-26)' ਵਿਚ ਸਰਕਾਰੀ ਕਾਲਜ ਡੇਰਾ ਬੱਸੀ ਦੀ ਮਾਈਮ ਟੀਮ ਨੇ ਪੰਜਾਬੀ ਯੂਨੀਵਰਸਿਟੀ ਪਟਿਆਲਾ ਵੱਲੋਂ ਭਾਗ ਲਿਆ ਅਤੇ ਪਹਿਲਾ ਸਥਾਨ ਹਾਸਲ ਕੀਤਾ। ਪੰਜਾਬ ਰਾਜ ਅੰਤਰ-ਵਰਸਿਟੀ ਯੁਵਕ ਮੇਲੇ ਵਿਚ ਸੂਬੇ ਦੀਆਂ ਕੁੱਲ 20 ਯੂਨੀਵਰਸਿਟੀਆਂ ਨੇ ਭਾਗ ਲਿਆ ਜਿਹਨਾਂ ਵਿਚੋਂ ਸਰਕਾਰੀ ਕਾਲਜ ਡੇਰਾ ਬੱਸੀ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਮਾਈਮ ਟੀਮ ਨੇ ਪਹਿਲਾ ਸਥਾਨ ਹਾਸਲ ਕਰਕੇ ਸਰਕਾਰੀ ਕਾਲਜ ਡੇਰਾ ਬੱਸੀ, ਪੰਜਾਬੀ ਯੂਨੀਵਰਸਿਟੀ ਪਟਿਆਲਾ ਅਤੇ ਇਲਾਕੇ ਦਾ ਨਾਮ ਰੌਸ਼ਨ ਕੀਤਾ ਹੈ।"
  },
  {
    id: 'district-drama',
    number: '05',
    category: 'theatre-outreach',
    categoryLabel: 'Theatre & Outreach',
    titlePa: 'ਜਿਲ੍ਹਾ ਪੱਧਰੀ ਡਰਾਮਾ ਮੁਕਾਬਲਾ',
    titleEn: 'District-Level Drama Competition — 2nd Place ("Chitta Punjab")',
    datePa: '29 ਸਤੰਬਰ 2025',
    dateEn: '29 September 2025',
    venue: 'Khalsa College (Amritsar) of Tech. & Business Studies, Phase 3A, Mohali',
    badge: '2nd Prize + ₹2,000 Award',
    icon: Theater,
    highlightsEn: [
      'Organized by Youth Services, Punjab on HIV/AIDS and Anti-Drug Awareness themes.',
      'GCD staged the play "Chitta Punjab", directed by student Prabhat Yadav (who also received a ₹2,000 cash prize), winning 2nd Place.',
      'Cast: Akwant Kaur, Karamjit Singh, Chetna, Ajay, Annu, Guddi, Dimple, and Ritika Sharma.'
    ],
    textPa:
      'ਸਰਕਾਰੀ ਕਾਲਜ ਡੇਰਾ ਬੱਸੀ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਯੁਵਕ ਸੇਵਾਵਾਂ, ਪੰਜਾਬ ਵੱਲੋਂ ਕਰਵਾਏ ਗਏ ਜਿਲ੍ਹਾ ਪੱਧਰੀ ਡਰਾਮਾ ਮੁਕਾਬਲੇ ਵਿੱਚ ਦੂਜਾ ਸਥਾਨ ਹਾਸਲ ਕੀਤਾ। ਖਾਲਸਾ ਕਾਲਜ (ਅੰਮ੍ਰਿਤਸਰ) ਆਫ ਟੈਕਨਾਲੋਜੀ ਐਂਡ ਬਿਜ਼ਨਸ ਸਟੱਡੀਜ਼, ਫੇਜ਼-3 ਏ ਮੋਹਾਲੀ ਵਿਖੇ ਮਿਤੀ 29-9-2025 ਨੂੰ ਐੱਚ.ਆਈ.ਵੀ.ਏਡਜ਼ ਅਤੇ ਨਸ਼ਿਆਂ ਵਿਰੁੱਧ ਜਾਗਰੂਕਤਾ ਵਿਸ਼ਿਆਂ ਉਪੱਰ ਕਰਵਾਏ ਗਏ ਜਿਲ੍ਹਾ ਪੱਧਰੀ ਡਰਾਮਾ ਮੁਕਾਬਲੇ ਵਿੱਚ ਕਾਲਜ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਵੱਲੋਂ ਨਾਟਕ ਪੇਸ਼ ਕੀਤਾ ਗਿਆ। ਕਾਲਜ ਦੇ ਵਿਦਿਆਰਥੀ ਪਰਭਾਤ ਯਾਦਵ ਵੱਲੋਂ ਨਿਰਦੇਸ਼ਿਤ ਕੀਤੇ ਗਏ ਨਾਟਕ ਚਿੱਟਾ ਪੰਜਾਬ ਵਿੱਚ ਅਕਵੰਤ ਕੌਰ, ਕਰਮਜੀਤ ਸਿੰਘ, ਚੇਤਨਾ, ਅਜੇ, ਅਨੂੰ, ਗੁੱਡੀ, ਡਿੰਪਲ ਅਤੇ ਰਿਤਿਕਾ ਸ਼ਰਮਾ ਨੇ ਅਦਾਕਾਰੀ ਕੀਤੀ। ਇਸ ਮੁਕਾਬਲੇ ਵਿੱਚ ਕਾਲਜ ਦੀ ਟੀਮ ਨੇ ਦੂਜਾ ਸਥਾਨ ਹਾਸਲ ਕੀਤਾ। ਇਸਦੇ ਨਾਲ ਹੀ ਨਾਟਕ ਦੇ ਨਿਰਦੇਸ਼ਕ ਵਿਦਿਆਰਥੀ ਨੂੰ ਦੋ ਹਜਾਰ ਰੁਪਏ ਦੀ ਇਨਾਮੀ ਰਾਸ਼ੀ ਵੀ ਭੇਂਟ ਕੀਤੀ ਗਈ।'
  },
  {
    id: 'chitta-punjab-nukkad',
    number: '06',
    category: 'theatre-outreach',
    categoryLabel: 'Theatre & Outreach',
    titlePa: "ਨੁੱਕੜ ਨਾਟਕ 'ਚਿੱਟਾ ਪੰਜਾਬ' ਦੀ ਪੇਸ਼ਕਾਰੀ",
    titleEn: 'Street Play "Chitta Punjab" — Industry Foundation Day Outreach',
    datePa: '15 ਫ਼ਰਵਰੀ 2026 (ਐਤਵਾਰ)',
    dateEn: '15 February 2026 (Sunday)',
    venue: 'Saurav Chemicals Limited (Foundation Day)',
    badge: 'Anti-Drug Street Play',
    icon: Mic2,
    highlightsEn: [
      'Students staged an impactful performance of the anti-drug street play "Chitta Punjab" at Saurav Chemicals Limited’s Foundation Day.',
      'Cast: Lovepreet Singh, Kittu, Akwant Kaur, Manjot Kaur, Ajay, Annu, Prabhat, Amit, Aastha, Taranpreet Kaur, and Simran Kaur.',
      'Strengthened constructive academia–industry community engagement.'
    ],
    textPa:
      "ਸਰਕਾਰੀ ਕਾਲਜ ਡੇਰਾ ਬੱਸੀ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਵੱਲੋਂ ਮਿਤੀ 15 ਫ਼ਰਵਰੀ 2026 ਦਿਨ ਐਤਵਾਰ ਨੂੰ 'ਚਿੱਟਾ ਪੰਜਾਬ' ਨਾਮ ਦੇ ਨੁੱਕੜ ਨਾਟਕ ਦੀ ਪੇਸ਼ਕਾਰੀ ਕੀਤੀ ਗਈ। ਇਹ ਨੁੱਕੜ ਨਾਟਕ 'ਸੌਰਵ ਕੈਮੀਕਲ ਲਿਮਟਡ' ਵਿਖੇ ਕੰਪਨੀ ਦੇ ਸਥਾਪਨਾ ਦਿਵਸ ਮੌਕੇ ਪੇਸ਼ ਕੀਤਾ ਗਿਆ। ਨਸ਼ਿਆਂ ਦੇ ਕਾਰਨਾਂ ਅਤੇ ਸਿੱਟਿਆਂ ਨੂੰ ਭਾਵਪੂਰਤ ਢੰਗ ਨਾਲ ਪੇਸ਼ ਕਰਦੇ ਨਾਟਕ 'ਚਿੱਟਾ ਪੰਜਾਬ' ਨੂੰ ਦਰਸ਼ਕਾਂ ਵੱਲੋਂ ਭਰਪੂਰ ਹੁੰਗਾਰਾ ਮਿਲਿਆ ਅਤੇ ਪਸੰਦ ਕੀਤਾ ਗਿਆ। ਇਸ ਨਾਟਕ ਵਿਚ ਲਵਪ੍ਰੀਤ ਸਿੰਘ, ਕਿੱਟੂ, ਅਕਵੰਤ ਕੌਰ, ਮਨਜੋਤ ਕੌਰ, ਅਜੇ, ਅਨੂੰ, ਪ੍ਰਭਾਤ, ਅਮਿਤ, ਆਸਥਾ, ਤਰਨਪ੍ਰੀਤ ਕੌਰ, ਸਿਮਰਨ ਕੌਰ ਨੇ ਅਦਾਕਾਰੀ ਕੀਤੀ। ਅਜਿਹੀਆਂ ਗਤੀਵਿਧੀਆਂ ਵਿੱਦਿਅਕ ਅਦਾਰਿਆਂ ਅਤੇ ਉਦਯੋਗਿਕ ਇਕਾਈਆਂ ਵਿਚ ਸਾਂਝ ਨੂੰ ਗੂੜ੍ਹਾ ਕਰਨ ਦਾ ਕੰਮ ਕਰਦੀਆਂ ਹਨ ਅਤੇ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਉਸਾਰੂ ਸਾਬਤ ਹੁੰਦੀਆਂ ਹਨ।"
  },
  {
    id: 'mohali-carnival',
    number: '07',
    category: 'theatre-outreach',
    categoryLabel: 'Theatre & Outreach',
    titlePa: "'ਮੋਹਾਲੀ ਕਾਰਨੀਵਲ 2026'",
    titleEn: 'Mohali Carnival 2026 — Punjab Sakhi Shakti Mela',
    datePa: '01–10 ਜਨਵਰੀ 2026 (ਪੇਸ਼ਕਾਰੀ: 06 ਫਰਵਰੀ 2026)',
    dateEn: '01–10 January 2026 (Student Showcase: 06 February 2026)',
    venue: 'SARAS Mela Ground, Sector 88, Mohali',
    badge: 'Women Empowerment Theme',
    icon: Music,
    highlightsEn: [
      'Under the "Punjab Sakhi Shakti Mela" theme, students highlighted women’s rights and challenged regressive societal attitudes.',
      'Performers: Kulveer Singh (Song), Prabhat Yadav (Stand-up Comedy, Mono Acting), Bhumika (Chhikku Making), Chetna (Mimicry, Mono Acting), Lovepreet Singh (Skit, Mono Acting), and Akwant Kaur (Skit, Poetry Recitation).'
    ],
    textPa:
      "ਸਰਕਾਰੀ ਕਾਲਜ ਡੇਰਾ ਬੱਸੀ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਨੇ 'ਮੋਹਾਲੀ ਕਾਰਨੀਵਲ 2026' ਵਿਚ ਵੱਖ ਵੱਖ ਕਲਾ ਵੰਨਗੀਆਂ ਦੀਆਂ ਪੇਸ਼ਕਾਰੀਆਂ ਦਿੱਤੀਆਂ। ਮੋਹਾਲੀ ਦੇ ਸਾਰਸ ਮੇਲਾ ਗਰਾਊਂਡ ਸੈਕਟਰ 88 ਵਿਚ 01 ਜਨਵਰੀ ਤੋਂ 10 ਜਨਵਰੀ 2026 ਤੱਕ ਕਰਵਾਏ ਗਏ ਮੋਹਾਲੀ ਕਾਰਨੀਵਲ 2026 ਵਿਚ ਕਾਲਜ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਮਿਤੀ 06 ਫਰਵਰੀ 2026 ਨੂੰ ਗੀਤ/ਗ਼ਜ਼ਲ, ਮੋਨੋ ਐਕਟਿੰਗ, ਸਕਿੱਟ, ਛਿੱਕੂ ਬਣਾਉਣਾ, ਸਟੈਂਡ ਅਪ ਕਮੇਡੀ, ਮਿਮਿਕਰੀ, ਕਵਿਤਾ ਉਚਾਰਣ ਆਦਿ ਦੀਆਂ ਪੇਸ਼ਕਾਰੀਆਂ ਦਿੱਤੀਆਂ। 'ਪੰਜਾਬ ਸਖੀ ਸ਼ਕਤੀ ਮੇਲਾ' ਦੀ ਥੀਮ ਅਧੀਨ ਕਰਵਾਏ ਗਏ ਇਸ ਮੋਹਾਲੀ ਕਾਰਨੀਵਲ ਵਿੱਚ ਕਾਲਜ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਆਪਣੀਆਂ ਪੇਸ਼ਕਾਰੀਆਂ ਵਿੱਚ ਔਰਤ ਅਧਿਕਾਰਾਂ ਦੀ ਗੱਲ ਕੀਤੀ ਅਤੇ ਔਰਤਾਂ ਪ੍ਰਤੀ ਸਮਾਜ ਦੇ ਨਜ਼ਰੀਏ ਉੱਪਰ ਚੋਟ ਕੀਤੀ। ਇਸ ਮੋਹਾਲੀ ਕਾਰਨੀਵਲ ਵਿੱਚ ਕਾਲਜ ਦੇ ਵਿਦਿਆਰਥੀ ਕੁਲਵੀਰ ਸਿੰਘ (ਗੀਤ) ਪ੍ਰਭਾਤ ਯਾਦਵ (ਸਟੈਂਡ ਅਪ ਕਮੇਡੀ, ਮੋਨੋ ਐਕਟਿੰਗ) ਭੂਮਿਕਾ (ਛਿੱਕੂ ਬਣਾਉਣਾ) ਚੇਤਨਾ (ਮਿਮਿਕਰੀ, ਮੋਨੋ ਐਕਟਿੰਗ) ਲਵਪ੍ਰੀਤ ਸਿੰਘ (ਸਕਿੱਟ, ਮੋਨੋ ਐਕਟਿੰਗ) ਅਕਵੰਤ ਕੌਰ (ਸਕਿੱਟ, ਕਵਿਤਾ ਉਚਾਰਣ) ਨੇ ਆਪਣੀਆਂ ਪੇਸ਼ਕਾਰੀਆਂ ਦਿੱਤੀਆਂ।"
  },
  {
    id: 'teej-festival',
    number: '08',
    category: 'campus-festivals',
    categoryLabel: 'Campus Cultural Festival',
    titlePa: 'ਤੀਜ ਦਾ ਤਿਉਹਾਰ',
    titleEn: 'Teej Festival (Teeyan) Celebration',
    datePa: '08 ਅਗਸਤ 2025',
    dateEn: '08 August 2025',
    venue: 'Government College, Dera Bassi Campus',
    badge: 'Punjabi Heritage',
    icon: Flower2,
    highlightsEn: [
      'Competitions in Mehndi, Best Gabhru & Mutiyar, Kikli, and Turban Tying alongside traditional swings (Peengh) and folk songs by the Music Department.',
      'Mehndi Winners: 1st Mehak (B.Com II), 2nd Sarabjit Kaur (B.A. III), 3rd Bisratdeep Kaur (B.A. I).',
      'Best Gabhru: Akashdeep Singh (B.A. II) • Best Mutiyar: Akwant Kaur (B.A. III) • Turban Tying: Manpreet Singh (B.A. III).'
    ],
    textPa:
      'ਸਰਕਾਰੀ ਕਾਲਜ ਡੇਰਾ ਬੱਸੀ ਵਿਖੇ ਮਿਤੀ 08-08-2025 ਨੂੰ ਸਭਿਆਚਾਰਕ ਰੰਗਾਂ ਨਾਲ ਰੰਗਿਆ ਤੀਆਂ ਦਾ ਤਿਉਹਾਰ ਮਨਾਇਆ ਗਿਆ। ਕਾਲਜ ਵਿੱਚ ਪ੍ਰੋਗਰਾਮ ਦੌਰਾਨ ਵੱਖ-ਵੱਖ ਮੁਕਾਬਲੇ ਕਰਵਾਏ ਗਏ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਮਹਿੰਦੀ, ਸਰਵੋਤਮ ਗਭੱਰੂ ਤੇ ਮੁਟਿਆਰ, ਕਿਕੱਲੀ ਅਤੇ ਦਸਤਾਰ ਬਨਣ ਦੇ ਮੁਕਾਬਲੇ ਕਰਵਾਏ ਗਏ। ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਇਨ੍ਹਾਂ ਮੁਕਾਬਲਿਆਂ ਵਿੱਚ ਵੱਧ ਚੜ੍ਹ ਕੇ ਹਿੱਸਾ ਲਿਆ ਜਿਸ ਵਿੱਚ ਮਹਿੰਦੀ ਲਗਾਉਣ ਦੇ ਮੁਕਾਬਲੇ ਵਿੱਚ ਮਹਿਕ ਬੀ.ਕਾਮ ਭਾਗ ਦੂਜਾ ਨੇ ਪਹਿਲਾ ਸਥਾਨ ਅਤੇ ਬੀ.ਏ. ਭਾਗ ਤੀਜਾ ਦੀ ਸਰਵਜੀਤ ਕੌਰ ਨੇ ਦੂਜਾ ਸਥਾਨ ਅਤੇ ਬਿਸਰਤਦੀਪ ਕੌਰ ਬੀ.ਏ. ਭਾਗ ਪਹਿਲਾ ਨੇ ਤੀਜਾ ਸਥਾਨ ਹਾਸਲ ਕੀਤਾ।  ਸਰਵੋਤਮ ਗੱਭਰੂ ਅਕਾਸ਼ਦੀਪ ਸਿੰਘ ਬੀ.ਏ. ਭਾਗ ਦੂਜਾ ਅਤੇ ਮੁਟਿਆਰ ਦਾ ਖਿਤਾਬ ਅਕਵੰਤ ਕੌਰ ਬੀ.ਏ. ਭਾਗ ਤੀਜਾ ਨੇ ਹਾਸਲ ਕੀਤਾ। ਦਸਤਾਰ ਬੰਨਣ ਦੇ ਮੁਕਾਬਲੇ ਵਿੱਚੋਂ  ਮਨਪ੍ਰੀਤ ਸਿੰਘ ਬੀ.ਏ. ਭਾਗ ਤੀਜਾ ਸਥਾਨ ਹਾਸਲ ਕੀਤਾ। ਵਿਦਿਆਰਥੀਆਂ ਵੱਲੋਂ ਕਾਲਜ ਵਿੱਚ ਪੀਂਘ ਵੀ ਪਾਈ ਗਈ ਅਤੇ ਸੰਗੀਤ ਵਿਭਾਗ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਵੱਲੋਂ ਸਭਿਆਚਾਰਕ ਗੀਤ ਗਾ ਕੇ ਪ੍ਰੋਗਰਾਮ ਦੀ ਸ਼ਾਨ ਵਧਾਈ ਗਈ। ਪ੍ਰੋਗਰਾਮ ਦੇ ਅੰਤ ਵਿਚ ਜੇਤੂ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਇਨਾਮ ਵੰਡੇ ਗਏ।'
  },
  {
    id: 'lohri-festival',
    number: '09',
    category: 'campus-festivals',
    categoryLabel: 'Campus Cultural Festival',
    titlePa: 'ਲੋਹੜੀ ਦਾ ਤਿਉਹਾਰ',
    titleEn: 'Lohri Festival Celebration',
    datePa: '13 ਜਨਵਰੀ 2026',
    dateEn: '13 January 2026',
    venue: 'College Courtyard, Government College, Dera Bassi',
    badge: 'Traditional Bonfire',
    icon: Flame,
    highlightsEn: [
      'Traditional Lohri bonfire lit in the college courtyard by the Principal and faculty with distribution of peanuts and rewari.',
      'Traditional Punjabi folk & Lohri songs performed by Kulveer Singh and Jashanpreet Singh (B.A. III).'
    ],
    textPa:
      'ਸਰਕਾਰੀ ਕਾਲਜ ਡੇਰਾ ਬੱਸੀ ਵਿਖੇ ਮਿਤੀ 13 ਜਨਵਰੀ 2026 ਨੂੰ ਲੋਹੜੀ ਦਾ ਤਿਉਹਾਰ ਬੜੇ ਚਾਵਾਂ ਅਤੇ ਖੁਸ਼ੀਆਂ ਨਾਲ ਮਨਾਇਆ ਗਿਆ। ਕਾਲਜ ਦੇ ਵਿਹੜੇ ਵਿਚ ਪ੍ਰੰਪਰਾਗਤ ਢੰਗ ਨਾਲ ਲੋਹੜੀ ਬਾਲ਼ ਕੇ ਲੋਹੜੀ ਦੇ ਗੀਤ ਗਾਏ ਗਏ ਅਤੇ ਮੂੰਗਫ਼ਲੀ-ਰਿਓੜੀਆਂ ਵੰਡੀਆਂ ਗਈਆਂ। ਪ੍ਰਿੰਸੀਪਲ ਜੀ ਨੇ ਵਿਦਿਆਰਥੀਆਂ ਅਤੇ ਸਮੂਹ ਕਾਲਜ ਸਟਾਫ਼ ਨੂੰ ਲੋਹੜੀ ਦੇ ਤਿਉਹਾਰ ਦੀ ਮੁਬਾਰਕਬਾਦ ਦਿੱਤੀ ਅਤੇ ਕਾਲਜ ਸਟਾਫ਼ ਦੇ ਨਾਲ ਮਿਲ ਕੇ ਲੋਹੜੀ ਬਾਲਣ ਦੀ ਰਸਮ ਅਦਾ ਕੀਤੀ। ਬੀ.ਏ. ਭਾਗ ਤੀਜਾ ਦੇ ਕੁਲਵੀਰ ਸਿੰਘ ਅਤੇ ਜਸ਼ਨਪ੍ਰੀਤ ਸਿੰਘ ਵਿਦਿਆਰਥੀਆਂ ਵੱਲੋਂ ਲੋਹੜੀ ਦੇ ਮੌਕੇ ਤੇ ਸਭਿਆਚਾਰਕ ਗੀਤ ਵੀ ਗਾਏ ਗਏ।'
  },
  {
    id: 'basant-panchami',
    number: '10',
    category: 'campus-festivals',
    categoryLabel: 'Campus Cultural Festival',
    titlePa: 'ਬਸੰਤ ਪੰਚਮੀ ਦਾ ਤਿਉਹਾਰ',
    titleEn: 'Basant Panchami & Saraswati Puja Celebration',
    datePa: '23 ਜਨਵਰੀ 2026 (ਸ਼ੁੱਕਰਵਾਰ)',
    dateEn: '23 January 2026 (Friday)',
    venue: 'Government College, Dera Bassi Campus',
    badge: 'Saraswati Vandana',
    icon: Sun,
    highlightsEn: [
      'Lamp lighting and Saraswati Puja led by Principal Smt. Gitanjali Kalra and staff members dressed in traditional yellow attire.',
      'Saraswati Vandana performed by Music students Kulveer Singh, Rohit Kumar, Bhumika, Jasleen Kaur, followed by faculty member Shri Harminder Singh.',
      'Staff shared traditional sweet yellow rice and halwa celebrating harmony and learning.'
    ],
    textPa:
      'ਮਿਤੀ 23 ਜਨਵਰੀ 2026 ਦਿਨ ਸ਼ੁੱਕਰਵਾਰ ਨੂੰ ਸਰਕਾਰੀ ਕਾਲਜ ਡੇਰਾ ਬੱਸੀ ਵਿਖੇ ਬਸੰਤ ਪੰਚਮੀ ਦਾ ਤਿਉਹਾਰ ਸ਼ਰਧਾ ਅਤੇ ਚਾਅ ਨਾਲ ਮਨਾਇਆ ਗਿਆ। ਬਸੰਤ ਪੰਚਮੀ ਦੇ ਇਸ ਤਿਉਹਾਰ ਮੌਕੇ ਸਰਸਵਤੀ ਪੂਜਾ ਕੀਤੀ ਗਈ। ਪ੍ਰਿੰਸੀਪਲ ਗਿਤਾਂਜਲੀ ਕਾਲੜਾ ਅਤੇ ਬਾਕੀ ਸਟਾਫ਼ ਮੈਂਬਰਾਂ ਨੇ ਜਯੋਤੀ ਜਗਾ ਕੇ ਸਰਸਵਤੀ ਜੀ ਦੀ ਪੂਜਾ ਕੀਤੀ। ਕਾਲਜ ਦੇ ਸੰਗੀਤ ਵਿਸ਼ੇ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਕੁਲਵੀਰ ਸਿੰਘ, ਰੋਹਿਤ ਕੁਮਾਰ, ਭੂਮਿਕਾ, ਜਸਲੀਨ ਕੌਰ ਨੇ ਸਰਸਵਤੀ ਵੰਦਨਾ ਦਾ ਗਾਇਨ ਕੀਤਾ। ਇਸ ਤੋਂ ਬਾਅਦ ਕਾਲਜ ਸਟਾਫ਼ ਮੈਂਬਰ ਸ੍ਰੀ ਹਰਮਿੰਦਰ ਸਿੰਘ ਜੀ ਨੇ ਵੀ ਸਰਸਵਤੀ ਵੰਦਨਾ ਦਾ ਗਾਇਨ ਕੀਤਾ। ਕਾਲਜ ਵਿਚ ਇਸ ਤਿਉਹਾਰ ਦੇ ਮੱਦੇਨਜ਼ਰ ਸਟਾਫ਼ ਮੈਂਬਰ ਪੀਲੇ ਰੰਗ ਦੇ ਕਪੜੇ ਪਹਿਨ ਕੇ ਆਏ ਸਨ। ਕਾਲਜ ਸਟਾਫ਼ ਰੀਤ ਅਨੁਸਾਰ ਪੀਲੇ ਰੰਗ ਦੇ ਮਿੱਠੇ ਚੌਲ, ਹਲਵਾ ਆਦਿ ਬਣਾ ਕੇ ਨਾਲ ਲਿਆਏ ਸਨ ਜੋ ਸਭ ਨੇ ਰਲ-ਮਿਲ ਕੇ ਖਾਧੇ। ਪ੍ਰਿੰਸੀਪਲ ਸ੍ਰੀਮਤੀ ਗਿਤਾਂਜਲੀ ਕਾਲੜਾ ਜੀ ਨੇ ਸਭ ਨੂੰ ਬਸੰਤ ਪੰਚਮੀ ਦੇ ਤਿਉਹਾਰ ਦੀ ਮੁਬਾਰਕਬਾਦ ਦਿੱਤੀ ਅਤੇ ਸਭ ਦਾ ਜੀਵਨ ਖੁਸ਼ੀਆਂ ਅਤੇ ਖੇੜੇ ਨਾਲ ਭਰ ਜਾਣ ਦੀ ਕਾਮਨਾ ਕੀਤੀ।'
  }
];

const competitionDisciplines = [
  {
    category: 'Folk Dances of Punjab',
    items: ['Bhangra (Men’s Folk Dance)', 'Giddha (Women’s Folk Dance)', 'Sammi & Luddi', 'Traditional Malwai Giddha']
  },
  {
    category: 'Music & Singing Events',
    items: ['Classical Vocal Solo', 'Punjabi Folk Song (Geet)', 'Gazal & Sufiana Kalam', 'Kavishri & Vaar Singing', 'Folk Instrument Orchestra']
  },
  {
    category: 'Theatre & Stage Acts',
    items: ['One-Act Play (Naatak)', 'Social Skits & Nukkad Natak', 'Silent Mime & Short Film', 'Traditional Bhand Performance', 'Mono Acting & Histrionics']
  },
  {
    category: 'Literary Contests',
    items: ['Inter-College Debate', 'Elocution / Declamation', 'Poetical Symposium (Kavi Darbar)', 'General Knowledge & Heritage Quiz']
  },
  {
    category: 'Visual & Fine Arts',
    items: ['On-the-Spot Painting', 'Collage & Poster Making', 'Clay Modeling & Sculpture', 'Photography & Cartooning', 'Rangoli Designing']
  },
  {
    category: 'Punjabi Heritage Crafts',
    items: ['Phulkari / Bagh Embroidery', 'Pakhi & Chhikku Making', 'Peerhi & Rassa Weaving', 'Eennu & Guddian Patole Making', 'Paranda, Crochet & Knitting']
  }
];

const culturalCommitteeMembers = [
  { name: 'Shri Ravinder Singh', role: 'Convener — Cultural Activities Committee', pa: 'ਸ੍ਰੀ ਰਵਿੰਦਰ ਸਿੰਘ (ਕਨਵੀਨਰ)' },
  { name: 'Smt. Bominder Kaur', role: 'Co-Convener — Giddha', pa: 'ਸ੍ਰੀਮਤੀ ਬੋਮਿੰਦਰ ਕੌਰ (ਕੋ-ਕਨਵੀਨਰ – ਗਿੱਧਾ)' },
  { name: 'Shri Baljinder Singh', role: 'Member — Music', pa: 'ਸ੍ਰੀ ਬਲਜਿੰਦਰ ਸਿੰਘ – ਸੰਗੀਤ' },
  { name: 'Smt. Amrinder Kaur', role: 'Member — Theatre', pa: 'ਸ੍ਰੀਮਤੀ ਅਮਰਿੰਦਰ ਕੌਰ – ਥੀਏਟਰ' },
  { name: 'Miss Kiranpreet Kaur', role: 'Member — Fine Arts', pa: 'ਮਿਸ ਕਿਰਨਪ੍ਰੀਤ ਕੌਰ – ਫਾਈਨ ਆਰਟਸ' }
];

export default function YouthFestivalSection() {
  const [activeCategory, setActiveCategory] = useState('all'); // 'all' | 'youth-festival' | 'theatre-outreach' | 'campus-festivals'
  const [langMode, setLangMode] = useState('bilingual'); // 'bilingual' | 'punjabi' | 'english'

  const filteredReports = culturalReports.filter((item) =>
    activeCategory === 'all' ? true : item.category === activeCategory
  );

  return (
    <section
      id="youth-festival"
      className="scroll-mt-40 space-y-10 pt-4"
      aria-labelledby="youth-festival-heading"
    >
      {/* SECTION INTRO BANNER — YOUTH FESTIVAL UNDER YOUTH CLUB */}
      <div className="bg-gradient-to-br from-[#0C1D3F] via-[#132952] to-[#233219] text-white rounded-3xl p-7 sm:p-11 shadow-xl relative overflow-hidden border-2 border-[#CAD182]/40">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#CAD182]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                  <Trophy size={13} />
                  <span>Under College Youth Club</span>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/10 text-white px-3.5 py-1 rounded-full text-xs font-bold border border-white/20">
                  <Calendar size={13} className="text-[#CAD182]" />
                  <span>Session 2025–26 Report</span>
                </span>
              </div>

              <h2
                id="youth-festival-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight"
              >
                Youth Festival &amp; Cultural Activities
              </h2>

              <p className="font-gurmukhi text-xl sm:text-2xl text-[#E5C07B] font-bold">
                ਸੱਭਿਆਚਾਰਕ ਗਤੀਵਿਧੀਆਂ • ਸੈਸ਼ਨ : 2025-26
              </p>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                Operating under the umbrella of the <strong className="text-white">College Youth Club</strong>, our cultural wing discovers, mentors, and prepares students—from the annual campus Talent Hunt (<span className="font-gurmukhi text-[#CAD182]">ਪ੍ਰਤਿਭਾ ਖੋਜ ਮੁਕਾਬਲਾ</span>) through Zonal, Inter-Zonal, and Punjab State Inter-Varsity Youth Festivals.
              </p>
            </div>

            {/* Coordinator Attribution Pill */}
            <div className="bg-white/10 backdrop-blur-xs border border-white/20 rounded-2xl px-5 py-4 shrink-0">
              <div className="text-[11px] uppercase tracking-wider font-bold text-[#CAD182]">
                Session 2025–26 Report By
              </div>
              <div className="font-gurmukhi text-lg font-bold text-white mt-0.5">
                ਅਵਤਾਰ ਸਿੰਘ
              </div>
              <div className="font-gurmukhi text-xs text-slate-200">
                ਕੋਆਰਡੀਨੇਟਰ, ਸਭਿਆਚਾਰਕ ਕਮੇਟੀ
              </div>
              <div className="text-[11px] text-slate-300 mt-0.5">
                Shri Avtar Singh • Coordinator, Cultural Committee
              </div>
            </div>
          </div>

          {/* 4-Card Championship Achievement Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-white/15">
            {festivalHighlights.map((item, idx) => (
              <div
                key={idx}
                className="bg-white/5 hover:bg-white/10 transition-colors border border-white/15 rounded-2xl p-4 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`text-xl sm:text-2xl font-black ${item.accent}`}>
                    {item.rank}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300 bg-white/10 px-2.5 py-0.5 rounded-full">
                    {item.level}
                  </span>
                </div>
                <div className="text-sm font-bold text-white leading-snug">
                  {item.title}
                </div>
                <div className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* GOLDEN HAT-TRICK SPOTLIGHT: MIME CHAMPIONS (ZONAL -> INTER-ZONAL -> STATE) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#D6DC9F] shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1 rounded-full border border-[#D6DC9F]">
              <Star size={13} className="fill-[#b1ba61] text-[#5C6225]" />
              <span>Golden Hat-Trick • Session 2025–26</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-[#0C1D3F] leading-snug">
              Punjab State &amp; Inter-Zonal Gold Medal Winning Mime Team
            </h3>
            <p className="font-gurmukhi text-sm text-slate-700 leading-relaxed">
              ਖੇਤਰੀ ਯੁਵਕ ਮੇਲੇ (ਘਟੌਰ), ਅੰਤਰ-ਖੇਤਰੀ ਯੁਵਕ ਮੇਲੇ (ਪੰਜਾਬੀ ਯੂਨੀਵਰਸਿਟੀ ਪਟਿਆਲਾ — 6 ਖੇਤਰ) ਅਤੇ ਪੰਜਾਬ ਰਾਜ ਅੰਤਰ-ਵਰਸਿਟੀ ਯੁਵਕ ਮੇਲੇ (ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਯੂਨੀਵਰਸਿਟੀ ਅੰਮ੍ਰਿਤਸਰ — 20 ਯੂਨੀਵਰਸਿਟੀਆਂ) ਵਿੱਚ ਲਗਾਤਾਰ <strong className="text-[#0C1D3F]">ਪਹਿਲਾ ਸਥਾਨ</strong> ਹਾਸਲ ਕਰਨ ਵਾਲੀ ਮਾਈਮ ਟੀਮ।
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
              {mimeChampions.map((member, idx) => (
                <div
                  key={idx}
                  className="bg-[#FAF9F5] border border-slate-200 hover:border-[#b1ba61] rounded-xl px-3.5 py-3 transition-colors"
                >
                  <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#5C6225] mb-0.5">
                    <Medal size={11} />
                    <span>Gold Medalist</span>
                  </div>
                  <div className="font-gurmukhi text-sm font-bold text-[#0C1D3F]">
                    {member.pa}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500">
                    {member.en}
                  </div>
                </div>
              ))}
              <div className="bg-[#0C1D3F] text-white rounded-xl px-3.5 py-3 flex flex-col justify-center">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#CAD182]">
                  Achievement
                </div>
                <div className="text-sm font-black text-white mt-0.5">
                  3× 1st Place
                </div>
                <div className="text-[11px] text-slate-300">
                  Zonal • Inter-Zonal • State
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FILTER BAR & LANGUAGE MODE CONTROLS */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs">
        {/* Category Filter */}
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', label: `All Events (${culturalReports.length})` },
            { id: 'youth-festival', label: 'Youth Festivals (4)' },
            { id: 'theatre-outreach', label: 'Drama & Carnivals (3)' },
            { id: 'campus-festivals', label: 'Campus Festivals (3)' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeCategory === tab.id
                  ? 'bg-[#0C1D3F] text-white shadow-xs'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-[#0C1D3F]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Language Toggle */}
        <div className="flex items-center gap-1.5 bg-[#FAF9F5] p-1 rounded-xl border border-slate-200 self-start lg:self-auto">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 px-2">
            <Languages size={13} className="text-[#5C6225]" />
            <span className="hidden sm:inline">View:</span>
          </span>
          {[
            { id: 'bilingual', label: 'Bilingual' },
            { id: 'punjabi', label: 'ਪੰਜਾਬੀ' },
            { id: 'english', label: 'English' }
          ].map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setLangMode(mode.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                langMode === mode.id
                  ? 'bg-[#CAD182] text-[#0C1D3F] shadow-2xs'
                  : 'text-slate-600 hover:text-[#0C1D3F]'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* ALL 10 OFFICIAL SESSION 2025-26 CULTURAL & YOUTH FESTIVAL REPORT CARDS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredReports.map((report) => {
          const Icon = report.icon;
          return (
            <article
              key={report.id}
              className={`bg-white rounded-3xl p-6 sm:p-7 border transition-all duration-300 flex flex-col justify-between ${
                report.featured
                  ? 'border-[#b1ba61] shadow-md ring-1 ring-[#CAD182]/40'
                  : 'border-slate-200 hover:border-[#b1ba61] shadow-2xs hover:shadow-md'
              }`}
            >
              <div className="space-y-4">
                {/* Card Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                        report.featured
                          ? 'bg-[#0C1D3F] text-[#CAD182]'
                          : 'bg-[#F7F8F0] text-[#5C6225] border border-[#D6DC9F]'
                      }`}
                    >
                      <Icon size={20} />
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#5C6225] block">
                        #{report.number} • {report.categoryLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 mt-0.5">
                        <Calendar size={12} className="text-[#b1ba61]" />
                        <span>{langMode === 'punjabi' ? report.datePa : report.dateEn}</span>
                      </span>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0 ${
                      report.featured
                        ? 'bg-[#0C1D3F] text-[#CAD182]'
                        : 'bg-[#F7F8F0] text-[#5C6225] border border-[#D6DC9F]'
                    }`}
                  >
                    {report.badge}
                  </span>
                </div>

                {/* Titles (Single-Color Solid Headings) */}
                <div className="space-y-1">
                  <h3 className="font-gurmukhi text-xl sm:text-2xl font-bold text-[#0C1D3F] leading-snug">
                    {report.titlePa}
                  </h3>
                  {langMode !== 'punjabi' && (
                    <div className="text-sm font-bold text-[#5C6225]">
                      {report.titleEn}
                    </div>
                  )}
                </div>

                {/* Venue Line */}
                <div className="flex items-start gap-1.5 text-xs text-slate-600 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
                  <MapPin size={13} className="text-[#5C6225] shrink-0 mt-0.5" />
                  <span>{report.venue}</span>
                </div>

                {/* Zonal Awards Breakdown (when present) */}
                {report.awards && (
                  <div className="grid grid-cols-1 gap-2 bg-[#FAF9F5] p-3.5 rounded-2xl border border-[#D6DC9F]/80">
                    {report.awards.map((aw, aIdx) => (
                      <div key={aIdx} className="flex items-start gap-2 text-xs">
                        <span className="font-black text-[#0C1D3F] bg-[#CAD182] px-2 py-0.5 rounded-md shrink-0">
                          {aw.pos}
                        </span>
                        <span className="text-slate-700 font-semibold leading-snug pt-0.5">
                          {aw.items}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Exact Verbatim Gurmukhi Text */}
                {(langMode === 'bilingual' || langMode === 'punjabi') && (
                  <p className="font-gurmukhi text-[15px] text-slate-800 leading-[1.9] bg-[#FAF9F5]/80 p-4 rounded-2xl border border-slate-200/70">
                    {report.textPa}
                  </p>
                )}

                {/* English Key Highlights */}
                {(langMode === 'bilingual' || langMode === 'english') && (
                  <div className="space-y-1.5 pt-1">
                    {langMode === 'bilingual' && (
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                        English Summary
                      </div>
                    )}
                    <ul className="space-y-1.5">
                      {report.highlightsEn.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                          <CheckCircle2 size={14} className="text-[#5C6225] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* YOUTH FESTIVAL COMPETITION DISCIPLINES (PUNJABI UNIVERSITY PATIALA GUIDELINES) */}
      <div className="bg-white rounded-3xl p-6 sm:p-9 border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3.5 py-1 rounded-full border border-[#D6DC9F] mb-2">
              <Trophy size={13} />
              <span>Competition Categories</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-[#0C1D3F]">
              Youth Festival Competition Disciplines
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Events contested annually by Government College, Dera Bassi students under Punjabi University, Patiala Youth Welfare guidelines:
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {competitionDisciplines.map((stream, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#FAF9F5] border border-slate-200 hover:border-[#b1ba61] transition-colors"
            >
              <h4 className="text-base font-black text-[#0C1D3F] mb-3">{stream.category}</h4>
              <ul className="space-y-1.5">
                {stream.items.map((it, iIdx) => (
                  <li key={iIdx} className="text-xs text-slate-700 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#b1ba61] shrink-0" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* CLOSING CO-CURRICULAR NOTE & CULTURAL COMMITTEE DIRECTORY */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Official Report Closing Note & Coordinator Sign-Off */}
        <div className="lg:col-span-5 bg-[#0C1D3F] text-white rounded-3xl p-7 sm:p-8 flex flex-col justify-between space-y-6 shadow-lg">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#CAD182] bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15">
              <FileText size={13} />
              <span>Collaborative Co-Curricular Spirit</span>
            </div>

            <h3 className="text-xl font-black text-white leading-snug">
              Campus-Wide Cultural Synergy
            </h3>

            <p className="font-gurmukhi text-[15px] text-slate-100 leading-[1.9] bg-white/5 p-4 rounded-2xl border border-white/10">
              ਇਸ ਤੋਂ ਇਲਾਵਾ ਕਾਲਜ ਦੇ ਰੈੱਡ ਰਿਬਨ ਕਲੱਬ, ਸਵੀਪ ਕਮੇਟੀ ਅਤੇ ਐੱਨ. ਐੱਸ. ਐੱਸ. ਆਦਿ ਵੱਲੋਂ ਵੇਖੋ-ਵੱਖਰੇ ਪ੍ਰੋਗਰਾਮਾਂ ਤਹਿਤ ਸਮੇਂ-ਸਮੇਂ &apos;ਤੇ ਸੰਗੀਤਕ, ਸਾਹਿਤਕ, ਕੋਮਲ ਕਲਾਵਾਂ, ਲੋਕ ਕਲਾਵਾਂ ਤੇ ਰੰਗਮੰਚੀ ਕਲਾਵਾਂ ਦੇ ਮੁਕਾਬਲੇ ਅਤੇ ਪੇਸ਼ਕਾਰੀਆਂ ਕਰਵਾਈਆਂ ਜਾਂਦੀਆਂ ਹਨ।
            </p>

            <p className="text-xs text-slate-300 leading-relaxed">
              In addition, the college&apos;s Red Ribbon Club, SVEEP Committee, and NSS regularly organize music, literary, fine arts, folk arts, and theatre competitions and performances throughout the academic session.
            </p>
          </div>

          <div className="pt-5 border-t border-white/15 flex items-center justify-between gap-4">
            <div>
              <div className="font-gurmukhi text-lg font-bold text-[#CAD182]">
                ਅਵਤਾਰ ਸਿੰਘ
              </div>
              <div className="font-gurmukhi text-xs text-slate-200">
                ਕੋਆਰਡੀਨੇਟਰ, ਸਭਿਆਚਾਰਕ ਕਮੇਟੀ
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Shri Avtar Singh • Coordinator, Cultural Committee (2025–26)
              </div>
            </div>
            <div className="w-11 h-11 rounded-2xl bg-[#CAD182] text-[#0C1D3F] flex items-center justify-center shrink-0">
              <Ribbon size={20} />
            </div>
          </div>
        </div>

        {/* Cultural Activities Committee (Session 2026-27) & Youth Club Committee */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3 py-1 rounded-full border border-[#D6DC9F] mb-2">
                <Users size={13} />
                <span>Committee #16 • Session 2026–27</span>
              </div>
              <h3 className="text-xl font-black text-[#0C1D3F]">
                Cultural Activities &amp; Youth Festival Committee
              </h3>
            </div>
            <span className="font-gurmukhi text-sm font-bold text-[#5C6225]">
              ਸਭਿਆਚਾਰਕ ਗਤੀਵਿਧੀਆਂ ਕਮੇਟੀ
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {culturalCommitteeMembers.map((member, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-[#FAF9F5] border border-slate-200/80 flex flex-col justify-center"
              >
                <div className="text-sm font-black text-[#0C1D3F]">{member.name}</div>
                <div className="text-xs font-semibold text-[#5C6225] mt-0.5">{member.role}</div>
                <div className="font-gurmukhi text-xs text-slate-500 mt-1">{member.pa}</div>
              </div>
            ))}
          </div>

          {/* Youth Club Committee Strip */}
          <div className="pt-4 border-t border-slate-200">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5">
              N.S.S. &amp; Youth Club Committee (Committee #13)
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                'Shri Mohnish Arya (Convener)',
                'Dr. Shakuntla',
                'Shri Ravinder Singh'
              ].map((name, idx) => (
                <span
                  key={idx}
                  className="text-xs font-bold text-[#0C1D3F] bg-[#F7F8F0] border border-[#D6DC9F] px-3 py-1.5 rounded-xl"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
