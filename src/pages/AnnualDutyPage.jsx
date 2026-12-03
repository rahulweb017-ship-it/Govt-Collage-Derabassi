import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  ClipboardList,
  Search,
  Users,
  FileText,
  Download,
  Eye,
  X,
  ExternalLink,
  Award,
  Building2,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Languages
} from 'lucide-react';

const committeesData = [
  {
    number: 1,
    category: 'Governance & Administration',
    titleEn: 'College Council',
    titlePa: 'ਕਾਲਜ ਕੌਂਸਲ',
    members: [
      { en: 'Smt. Rajbeer Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਰਾਜਬੀਰ ਕੌਰ' },
      { en: 'Smt. Savita Gupta', pa: 'ਸ੍ਰੀਮਤੀ ਸਵਿਤਾ ਗੁਪਤਾ' },
      { en: 'Smt. Bhupinder Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਭੁਪਿੰਦਰ ਕੌਰ' },
      { en: 'Dr. Navdeep Kahol', pa: 'ਡਾ. ਨਵਦੀਪ ਕਹੋਲ' },
      { en: 'Smt. Salony', pa: 'ਸ੍ਰੀਮਤੀ ਸਲੋਨੀ' },
      { en: 'Smt. Navjot Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਨਵਜੋਤ ਕੌਰ' }
    ]
  },
  {
    number: 2,
    category: 'Academic & Examinations',
    titleEn: 'Senior Tutor & Tutorial / Buddy Group',
    titlePa: 'ਸੀਨੀਅਰ ਟਿਊਟਰ ਅਤੇ Tutorial/ਬੱਡੀ ਗਰੁੱਪ',
    members: [
      { en: 'Smt. Rajbeer Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਰਾਜਬੀਰ ਕੌਰ' },
      { en: 'Shri Mohnish Arya', pa: 'ਸ੍ਰੀ ਮੋਹਨੀਸ਼ ਆਰੀਆ' },
      { en: 'Dr. Harvinder Kaur', pa: 'ਡਾ. ਹਰਵਿੰਦਰ ਕੌਰ' }
    ]
  },
  {
    number: 3,
    category: 'Governance & Administration',
    titleEn: 'H.E.I.S. Committee',
    titlePa: 'ਐਚ.ਈ.ਆਈ.ਐਸ.',
    members: [
      { en: 'Smt. Rajbeer Kaur (Member Secretary)', pa: 'ਸ੍ਰੀਮਤੀ ਰਾਜਬੀਰ ਕੌਰ (ਮੈਂਬਰ ਸੈਕਟਰੀ)', role: 'Member Secretary' },
      { en: 'Smt. Savita Gupta (Finance Secretary)', pa: 'ਸ੍ਰੀਮਤੀ ਸਵਿਤਾ ਗੁਪਤਾ (ਫਾਇਨਾਂਸ ਸੈਕਟਰੀ)', role: 'Finance Secretary' },
      { en: 'Smt. Simratjeet Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਸਿਮਰਤਜੀਤ ਕੌਰ' }
    ]
  },
  {
    number: 4,
    category: 'Governance & Administration',
    titleEn: 'P.T.A. (Parent Teacher Association)',
    titlePa: 'ਪੀ.ਟੀ.ਏ.',
    members: [
      { en: 'Smt. Navjot Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਨਵਜੋਤ ਕੌਰ' },
      { en: 'Dr. Shakuntla', pa: 'ਡਾ. ਸ਼ਕੁੰਤਲਾ' },
      { en: 'Shri Sube Singh (Junior Assistant)', pa: 'ਸ੍ਰੀ ਸੂਬੇ ਸਿੰਘ (ਜੂਨੀਅਰ ਸਹਾਇਕ)' }
    ]
  },
  {
    number: 5,
    category: 'Governance & Administration',
    titleEn: 'R.T.I. & R.T.S. Committee',
    titlePa: 'ਆਰ.ਟੀ.ਆਈ. ਅਤੇ ਆਰ.ਟੀ.ਐਸ.',
    members: [
      { en: 'Smt. Savita Gupta', pa: 'ਸ੍ਰੀਮਤੀ ਸਵਿਤਾ ਗੁਪਤਾ' },
      { en: 'Shri Sunil Kumar', pa: 'ਸ੍ਰੀ ਸੁਨੀਲ ਕੁਮਾਰ' },
      { en: 'Shri Parveen Chander (Jr. Assistant)', pa: 'ਸ੍ਰੀ ਪਰਵੀਨ ਚੰਦਰ (ਜੂਨੀ. ਅਸਿਸਟੈਂਟ)' }
    ]
  },
  {
    number: 6,
    category: 'Governance & Administration',
    titleEn: 'Bursar',
    titlePa: 'ਬਰਸਰ',
    members: [
      { en: 'Dr. Navdeep Kahol', pa: 'ਡਾ. ਨਵਦੀਪ ਕਹੋਲ' },
      { en: 'Shri Manjot Singh', pa: 'ਸ੍ਰੀ ਮਨਜੋਤ ਸਿੰਘ' }
    ]
  },
  {
    number: 7,
    category: 'Student Welfare & Scholarships',
    titleEn: 'Common Room In-Charge',
    titlePa: 'ਕਾਮਨ ਰੂਮ ਇੰਚਾਰਜ',
    members: [
      { en: 'Smt. Bhawna Gupta', pa: 'ਸ੍ਰੀਮਤੀ ਭਾਵਨਾ ਗੁਪਤਾ' },
      { en: 'Dr. Nancy', pa: 'ਡਾ. ਨੈਨਸੀ' },
      { en: 'Smt. Sapna', pa: 'ਸ੍ਰੀਮਤੀ ਸਪਨਾ' }
    ]
  },
  {
    number: 8,
    category: 'Academic & Examinations',
    titleEn: 'Registrar Examinations',
    titlePa: 'ਰਜਿਸਟਰਾਰ ਪ੍ਰੀਖਿਆ',
    members: [
      { en: 'Smt. Savita Gupta (Registrar)', pa: 'ਸ੍ਰੀਮਤੀ ਸਵਿਤਾ ਗੁਪਤਾ (ਰਜਿਸਟਰਾਰ)', role: 'Registrar' },
      { en: 'Smt. Navjot Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਨਵਜੋਤ ਕੌਰ' },
      { en: 'Smt. Simratjeet Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਸਿਮਰਤਜੀਤ ਕੌਰ' },
      { en: 'Dr. Amanjeet Kaur', pa: 'ਡਾ. ਅਮਨਜੀਤ ਕੌਰ' },
      { en: 'Miss Naveena Jindal', pa: 'ਮਿਸ ਨਵੀਨਾ ਜਿੰਦਲ' },
      { en: 'Shri Jaspreet Singh (Jr. Lect. Asst.)', pa: 'ਸ੍ਰੀ ਜਸਪ੍ਰੀਤ ਸਿੰਘ (ਜੂਨੀ.ਲੈਕ.ਸਹਾ)' }
    ]
  },
  {
    number: 9,
    category: 'Academic & Examinations',
    titleEn: 'Time Table & Subject Change Committee',
    titlePa: 'ਟਾਈਮ ਟੇਬਲ ਅਤੇ ਵਿਸ਼ਾ ਬਦਲੀ',
    members: [
      { en: 'Shri Avtar Singh (Convener)', pa: 'ਸ੍ਰੀ ਅਵਤਾਰ ਸਿੰਘ (ਕਨਵੀਨਰ)', role: 'Convener' },
      { en: 'Dr. Naveen (Arts) Co-Convener', pa: 'ਡਾ. ਨਵੀਨ (ਆਰਟਸ) ਕੋ-ਕਨਵੀਨਰ', role: 'Co-Convener' },
      { en: 'Smt. Tarandeep Kaur (HEIS)', pa: 'ਸ੍ਰੀਮਤੀ ਤਰਨਦੀਪ ਕੌਰ (HEIS)' },
      { en: 'Smt. Jaitika (Commerce)', pa: 'ਸ੍ਰੀਮਤੀ ਜੈਤਿਕਾ (ਕਾਮਰਸ)' },
      { en: 'Smt. Shweta Kharbanda (B.Sc.)', pa: 'ਸ੍ਰੀਮਤੀ ਸ਼ਵੇਤਾ ਖਰਬੰਦਾ (ਬੀ.ਐਸ.ਸੀ)' }
    ]
  },
  {
    number: 10,
    category: 'Student Welfare & Scholarships',
    titleEn: 'Scholarship & Financial Aid Committee',
    titlePa: 'ਸਕਾਲਰਸ਼ਿਪ ਅਤੇ ਵਿੱਤੀ-ਸਹਾਇਤਾ',
    members: [
      { en: 'Dr. Navdeep Kahol (Convener)', pa: 'ਡਾ. ਨਵਦੀਪ ਕਹੋਲ (ਕਨਵੀਨਰ)', role: 'Convener' },
      { en: 'Smt. Manpreet Kaur (Co-Convener)', pa: 'ਸ੍ਰੀਮਤੀ ਮਨਪ੍ਰੀਤ ਕੌਰ (ਕੋ-ਕਨਵੀਨਰ)', role: 'Co-Convener' },
      { en: 'Smt. Reetika', pa: 'ਸ੍ਰੀਮਤੀ ਰੀਤਿਕਾ' },
      { en: 'Shri Baljinder Singh', pa: 'ਸ੍ਰੀ ਬਲਜਿੰਦਰ ਸਿੰਘ' },
      { en: 'Smt. Sushma', pa: 'ਸ੍ਰੀਮਤੀ ਸੁਸ਼ਮਾ' },
      { en: 'Dr. Gurmeet Singh', pa: 'ਡਾ. ਗੁਰਮੀਤ ਸਿੰਘ' },
      { en: 'Smt. Amrinder Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਅਮਰਿੰਦਰ ਕੌਰ' },
      { en: 'Smt. Tejinder Kaur (J.L.A.)', pa: 'ਸ੍ਰੀਮਤੀ ਤੇਜਿੰਦਰ ਕੌਰ (ਜੇ.ਐਲ.ਏ)' }
    ]
  },
  {
    number: 11,
    category: 'Student Welfare & Scholarships',
    titleEn: 'CM Scholarship Committee',
    titlePa: 'CM ਸਕਾਲਰਸ਼ਿਪ',
    members: [
      { en: 'Smt. Bhawna Gupta', pa: 'ਸ੍ਰੀਮਤੀ ਭਾਵਨਾ ਗੁਪਤਾ' },
      { en: 'Smt. Kanu Garg', pa: 'ਸ੍ਰੀਮਤੀ ਕਨੂੰ ਗਰਗ' }
    ]
  },
  {
    number: 12,
    category: 'Extra-Curricular & Clubs',
    titleEn: 'DRR Club (Disaster Risk Reduction)',
    titlePa: 'DRR ਕਲੱਬ',
    members: [
      { en: 'Dr. Gurpreet Kaur', pa: 'ਡਾ. ਗੁਰਪ੍ਰੀਤ ਕੌਰ' },
      { en: 'Dr. Nancy', pa: 'ਡਾ. ਨੈਨਸੀ' },
      { en: 'Smt. Sushma', pa: 'ਸ੍ਰੀਮਤੀ ਸੁਸ਼ਮਾ' },
      { en: 'Smt. Kanu Garg', pa: 'ਸ੍ਰੀਮਤੀ ਕਨੂੰ ਗਰਗ' }
    ]
  },
  {
    number: 13,
    category: 'Extra-Curricular & Clubs',
    titleEn: 'N.S.S. & Youth Club Committee',
    titlePa: 'ਐਨ.ਐਸ.ਐਸ. ਅਤੇ ਯੂਥ ਕਲੱਬ',
    members: [
      { en: 'Shri Mohnish Arya (Convener)', pa: 'ਸ੍ਰੀ ਮੋਹਨੀਸ਼ ਆਰੀਆ (ਕਨਵੀਨਰ)', role: 'Convener' },
      { en: 'Dr. Shakuntla', pa: 'ਡਾ. ਸ਼ਕੁੰਤਲਾ' },
      { en: 'Shri Ravinder Singh', pa: 'ਸ੍ਰੀ ਰਵਿੰਦਰ ਸਿੰਘ' }
    ]
  },
  {
    number: 14,
    category: 'IQAC, UGC & Accreditation',
    titleEn: 'AQAR / IQAC Committee',
    titlePa: 'ਏ.ਕਿਊ.ਏ.ਆਰ/ਆਈ.ਕਿਊ.ਏ.ਸੀ.',
    members: [
      { en: 'Dr. Navdeep Kahol (Convener)', pa: 'ਡਾ. ਨਵਦੀਪ ਕਹੋਲ (ਕਨਵੀਨਰ)', role: 'Convener' },
      { en: 'Dr. Prabhjot Kaur (Co-Convener)', pa: 'ਡਾ. ਪ੍ਰਭਜੋਤ ਕੌਰ (ਕੋ ਕਨਵੀਨਰ)', role: 'Co-Convener' },
      { en: 'Smt. Simratjeet Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਸਿਮਰਤਜੀਤ ਕੌਰ' },
      { en: 'Smt. Pragati Panwar', pa: 'ਸ੍ਰੀਮਤੀ ਪ੍ਰਗਤੀ ਪੰਵਾਰ' },
      { en: 'Dr. Sumita Katoch', pa: 'ਡਾ. ਸੁਮਿਤਾ ਕਟੋਚ' },
      { en: 'Shri Avtar Singh', pa: 'ਸ੍ਰੀ ਅਵਤਾਰ ਸਿੰਘ' },
      { en: 'Shri Sunil Kumar', pa: 'ਸ੍ਰੀ ਸੁਨੀਲ ਕੁਮਾਰ' },
      { en: 'Smt. Shweta Kharbanda', pa: 'ਸ੍ਰੀਮਤੀ ਸ਼ਵੇਤਾ ਖਰਬੰਦਾ' },
      { en: 'Dr. Amanjeet Kaur', pa: 'ਡਾ. ਅਮਨਜੀਤ ਕੌਰ' },
      { en: 'Smt. Jaitika', pa: 'ਸ੍ਰੀਮਤੀ ਜੈਤਿਕਾ' }
    ]
  },
  {
    number: 15,
    category: 'Student Welfare & Scholarships',
    titleEn: 'Anti-Ragging, Women Cell / Sexual Harassment & Equal Opportunity Committee',
    titlePa: 'ਰੈਗਿੰਗ ਵਿਰੁੱਧ ਕਮੇਟੀ ਅਤੇ ਵੂਮੈਨ ਸੈਲ/ਸੈਕਸੁਅਲ ਹੈਰਾਸਮੈਂਟ ਕਮੇਟੀ/Equal opportunity',
    members: [
      { en: 'Smt. Rajbeer Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਰਾਜਬੀਰ ਕੌਰ' },
      { en: 'Smt. Savita Gupta', pa: 'ਸ੍ਰੀਮਤੀ ਸਵਿਤਾ ਗੁਪਤਾ' },
      { en: 'Smt. Bhupinder Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਭੁਪਿੰਦਰ ਕੌਰ' },
      { en: 'Dr. Navdeep Kahol', pa: 'ਡਾ. ਨਵਦੀਪ ਕਹੋਲ' },
      { en: 'Smt. Bominder Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਬੋਮਿੰਦਰ ਕੌਰ' },
      { en: 'Shri Ravinder Singh', pa: 'ਸ੍ਰੀ ਰਵਿੰਦਰ ਸਿੰਘ' }
    ]
  },
  {
    number: 16,
    category: 'Extra-Curricular & Clubs',
    titleEn: 'Cultural Activities Committee',
    titlePa: 'ਸਭਿਆਚਾਰਕ ਗਤੀਵਿਧੀਆਂ',
    members: [
      { en: 'Shri Ravinder Singh (Convener)', pa: 'ਸ੍ਰੀ ਰਵਿੰਦਰ ਸਿੰਘ (ਕਨਵੀਨਰ)', role: 'Convener' },
      { en: 'Smt. Bominder Kaur (Co-Convener) — Giddha', pa: 'ਸ੍ਰੀਮਤੀ ਬੋਮਿੰਦਰ ਕੌਰ (ਕੋ-ਕਨਵੀਨਰ) ਗਿੱਧਾ', role: 'Co-Convener' },
      { en: 'Shri Baljinder Singh — Music', pa: 'ਸ੍ਰੀ ਬਲਜਿੰਦਰ ਸਿੰਘ – ਸੰਗੀਤ' },
      { en: 'Smt. Amrinder Kaur — Theatre', pa: 'ਸ੍ਰੀਮਤੀ ਅਮਰਿੰਦਰ ਕੌਰ – ਥੀਏਟਰ' },
      { en: 'Miss Kiranpreet Kaur — Fine Arts', pa: 'ਮਿਸ ਕਿਰਨਪ੍ਰੀਤ ਕੌਰ – ਫਾਈਨ ਆਰਟਸ' }
    ]
  },
  {
    number: 17,
    category: 'Governance & Administration',
    titleEn: 'Computer Website / E-Learning / E-Resource / College Social Media',
    titlePa: 'ਕੰਪਿਊਟਰ ਵੈਬਸਾਈਟ/E-learning/E-resource/College Social Media',
    members: [
      { en: 'Smt. Simratjeet Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਸਿਮਰਤਜੀਤ ਕੌਰ' },
      { en: 'Shri Ravinderjeet', pa: 'ਸ੍ਰੀ ਰਵਿੰਦਰਜੀਤ' },
      { en: 'Smt. Tarandeep Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਤਰਨਦੀਪ ਕੌਰ' },
      { en: 'Dr. Nancy', pa: 'ਡਾ. ਨੈਨਸੀ' }
    ]
  },
  {
    number: 18,
    category: 'Student Welfare & Scholarships',
    titleEn: 'Career Guidance, Counselling & Placement Cell',
    titlePa: 'ਕੈਰੀਅਰ ਗਾਈਡੈਂਸ, ਕੌਂਸਲਿੰਗ ਅਤੇ ਪਲੇਸਮੈਂਟ ਸੈੱਲ',
    members: [
      { en: 'Smt. Megha Goyal', pa: 'ਸ੍ਰੀਮਤੀ ਮੇਘਾ ਗੋਇਲ' },
      { en: 'Smt. Bhawna Gupta', pa: 'ਸ੍ਰੀਮਤੀ ਭਾਵਨਾ ਗੁਪਤਾ' },
      { en: 'Shri Manjot Singh', pa: 'ਸ੍ਰੀ ਮਨਜੋਤ ਸਿੰਘ' }
    ]
  },
  {
    number: 19,
    category: 'Academic & Examinations',
    titleEn: 'Library Purchase Committee',
    titlePa: 'ਲਾਇਬ੍ਰੇਰੀ ਖਰੀਦ ਕਮੇਟੀ',
    members: [
      { en: 'Smt. Bhupinder Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਭੁਪਿੰਦਰ ਕੌਰ' },
      { en: 'Smt. Navjot Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਨਵਜੋਤ ਕੌਰ' },
      { en: 'Shri Anshul Bhatia', pa: 'ਸ੍ਰੀ ਅੰਸ਼ੁਲ ਭਾਟੀਆ' },
      { en: 'Dr. Nancy', pa: 'ਡਾ. ਨੈਨਸੀ' },
      { en: 'Shri Jagmohan Singh', pa: 'ਸ੍ਰੀ ਜਗਮੋਹਨ ਸਿੰਘ' }
    ]
  },
  {
    number: 20,
    category: 'Governance & Administration',
    titleEn: 'Press Release & Photography Committee',
    titlePa: 'ਪ੍ਰੈਸ ਰਲੀਜ ਅਤੇ ਫੋਟੋਗ੍ਰਾਫੀ',
    members: [
      { en: 'Smt. Bominder Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਬੋਮਿੰਦਰ ਕੌਰ' },
      { en: 'Shri Ravinderjeet', pa: 'ਸ੍ਰੀ ਰਵਿੰਦਰਜੀਤ' },
      { en: 'Shri Naveen', pa: 'ਸ੍ਰੀ ਨਵੀਨ' },
      { en: 'Shri Sahil Rana', pa: 'ਸ੍ਰੀ ਸਾਹਿਲ ਰਾਣਾ' }
    ]
  },
  {
    number: 21,
    category: 'Academic & Examinations',
    titleEn: 'College Report Committee',
    titlePa: 'ਕਾਲਜ ਰਿਪੋਰਟ',
    members: [
      { en: 'Smt. Pragati Panwar', pa: 'ਸ੍ਰੀਮਤੀ ਪ੍ਰਗਤੀ ਪੰਵਾਰ' },
      { en: 'Dr. Gurpreet Kaur', pa: 'ਡਾ. ਗੁਰਪ੍ਰੀਤ ਕੌਰ' }
    ]
  },
  {
    number: 22,
    category: 'Campus & Infrastructure',
    titleEn: 'Canteen Committee',
    titlePa: 'ਕੰਟੀਨ ਕਮੇਟੀ',
    members: [
      { en: 'Smt. Bhupinder Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਭੁਪਿੰਦਰ ਕੌਰ' },
      { en: 'Smt. Salony', pa: 'ਸ੍ਰੀਮਤੀ ਸਲੋਨੀ' },
      { en: 'Shri Anshul Bhatia', pa: 'ਸ੍ਰੀ ਅੰਸ਼ੁਲ ਭਾਟੀਆ' },
      { en: 'Dr. Nirmal Singh', pa: 'ਡਾ. ਨਿਰਮਲ ਸਿੰਘ' },
      { en: 'Smt. Jaitika', pa: 'ਸ੍ਰੀਮਤੀ ਜੈਤਿਕਾ' }
    ]
  },
  {
    number: 23,
    category: 'IQAC, UGC & Accreditation',
    titleEn: 'RUSA / PM-USHA & AISHE Committee',
    titlePa: 'ਰੂਸਾ/ਪੀ.ਐਮ.ਊਸ਼ਾ ਅਤੇ AISHE',
    members: [
      { en: 'Smt. Salony', pa: 'ਸ੍ਰੀਮਤੀ ਸਲੋਨੀ' },
      { en: 'Shri Ravinderjeet', pa: 'ਸ੍ਰੀ ਰਵਿੰਦਰਜੀਤ' },
      { en: 'Shri Manjot Singh', pa: 'ਸ੍ਰੀ ਮਨਜੋਤ ਸਿੰਘ' },
      { en: 'Smt. Kanu Garg', pa: 'ਸ੍ਰੀਮਤੀ ਕਨੂੰ ਗਰਗ' }
    ]
  },
  {
    number: 24,
    category: 'IQAC, UGC & Accreditation',
    titleEn: 'U.G.C. Committee',
    titlePa: 'ਯੂ.ਜੀ.ਸੀ.',
    members: [
      { en: 'Smt. Pragati Panwar', pa: 'ਸ੍ਰੀਮਤੀ ਪ੍ਰਗਤੀ ਪੰਵਾਰ' },
      { en: 'Smt. Manpreet Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਮਨਪ੍ਰੀਤ ਕੌਰ' }
    ]
  },
  {
    number: 25,
    category: 'Campus & Infrastructure',
    titleEn: 'Campus Beautification (a: Environment / Eco Club • b: Campus Decoration)',
    titlePa: 'ਕੈਂਪਸ ਬਿਊਟੀਫਿਕੇਸ਼ਨ (a: ਵਾਤਾਵਰਨ ਕਮੇਟੀ/ਈਕੋ ਕੱਲਬ • b: ਕੈਂਪਸ ਡੈਕੋਰੇਸ਼ਨ)',
    members: [
      { en: '[Eco Club] Smt. Bominder Kaur', pa: '[ਈਕੋ ਕੱਲਬ] ਸ੍ਰੀਮਤੀ ਬੋਮਿੰਦਰ ਕੌਰ' },
      { en: '[Eco Club] Smt. Shweta Kharbanda', pa: '[ਈਕੋ ਕੱਲਬ] ਸ੍ਰੀਮਤੀ ਸ਼ਵੇਤਾ ਖਰਬੰਦਾ' },
      { en: '[Eco Club] Dr. Nirmal Singh', pa: '[ਈਕੋ ਕੱਲਬ] ਡਾ. ਨਿਰਮਲ ਸਿੰਘ' },
      { en: '[Decoration] Smt. Megha Goyal', pa: '[ਡੈਕੋਰੇਸ਼ਨ] ਸ੍ਰੀਮਤੀ ਮੇਘਾ ਗੋਇਲ' },
      { en: '[Decoration] Miss Kiranpreet Kaur', pa: '[ਡੈਕੋਰੇਸ਼ਨ] ਮਿਸ ਕਿਰਨਪ੍ਰੀਤ ਕੌਰ' },
      { en: '[Decoration] Smt. Amrinder Kaur', pa: '[ਡੈਕੋਰੇਸ਼ਨ] ਸ੍ਰੀਮਤੀ ਅਮਰਿੰਦਰ ਕੌਰ' }
    ]
  },
  {
    number: 26,
    category: 'Student Welfare & Scholarships',
    titleEn: 'Bus Pass Committee',
    titlePa: 'ਬੱਸ ਪਾਸ',
    members: [
      { en: 'Smt. Rajbeer Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਰਾਜਬੀਰ ਕੌਰ' },
      { en: 'Shri Jagmohan Singh', pa: 'ਸ੍ਰੀ ਜਗਮੋਹਨ ਸਿੰਘ' }
    ]
  },
  {
    number: 27,
    category: 'Extra-Curricular & Clubs',
    titleEn: 'SVEEP Committee',
    titlePa: 'SVEEP ਕਮੇਟੀ',
    members: [
      { en: 'Dr. Prabhjot Kaur', pa: 'ਡਾ. ਪ੍ਰਭਜੋਤ ਕੌਰ' },
      { en: 'Shri Sunil Kumar', pa: 'ਸ੍ਰੀ ਸੁਨੀਲ ਕੁਮਾਰ' }
    ]
  },
  {
    number: 28,
    category: 'Governance & Administration',
    titleEn: 'Alumni Association Committee',
    titlePa: 'Alumni Association ਕਮੇਟੀ',
    members: [
      { en: 'Dr. Prabhjot Kaur', pa: 'ਡਾ. ਪ੍ਰਭਜੋਤ ਕੌਰ' },
      { en: 'Shri Ravinder Singh', pa: 'ਸ੍ਰੀ ਰਵਿੰਦਰ ਸਿੰਘ' },
      { en: 'Dr. Sumita Katoch', pa: 'ਡਾ. ਸੁਮਿਤਾ ਕਟੋਚ' },
      { en: 'Smt. Sushma', pa: 'ਸ੍ਰੀਮਤੀ ਸੁਸ਼ਮਾ' },
      { en: 'Dr. Amanjeet', pa: 'ਡਾ. ਅਮਨਜੀਤ' },
      { en: 'Smt. Jaitika', pa: 'ਸ੍ਰੀਮਤੀ ਜੈਤਿਕਾ' }
    ]
  },
  {
    number: 29,
    category: 'Extra-Curricular & Clubs',
    titleEn: 'Legal Literacy Committee / Legal Case',
    titlePa: 'Legal Literacy ਕਮੇਟੀ/Legal Case',
    members: [
      { en: 'Shri Anshul Bhatia', pa: 'ਸ੍ਰੀ ਅੰਸ਼ੁਲ ਭਾਟੀਆ' },
      { en: 'Shri Sunil Kumar', pa: 'ਸ੍ਰੀ ਸੁਨੀਲ ਕੁਮਾਰ' }
    ]
  },
  {
    number: 30,
    category: 'Extra-Curricular & Clubs',
    titleEn: 'Red Ribbon & Red Cross Committee',
    titlePa: 'ਰੈਡ ਰਿਬਨ ਅਤੇ ਰੈਡ ਕਰਾਸ',
    members: [
      { en: 'Smt. Navjot Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਨਵਜੋਤ ਕੌਰ' },
      { en: 'Dr. Harvinder Kaur', pa: 'ਡਾ. ਹਰਵਿੰਦਰ ਕੌਰ' },
      { en: 'Miss Kiranpreet Kaur', pa: 'ਮਿਸ ਕਿਰਨਪ੍ਰੀਤ ਕੌਰ' },
      { en: 'Dr. Nirmal Singh', pa: 'ਡਾ. ਨਿਰਮਲ ਸਿੰਘ' }
    ]
  },
  {
    number: 31,
    category: 'Campus & Infrastructure',
    titleEn: 'Hospitality & Pantry Committee',
    titlePa: 'ਹੌਸਪਿਟੈਲੀਟੀ ਅਤੇ ਪੈਨਟਰੀ',
    members: [
      { en: 'Dr. Sumita Katoch (Convener)', pa: 'ਡਾ. ਸੁਮਿਤਾ ਕਟੋਚ (ਕਨਵੀਨਰ)', role: 'Convener' },
      { en: 'Dr. Prabhjot Kaur', pa: 'ਡਾ. ਪ੍ਰਭਜੋਤ ਕੌਰ' },
      { en: 'Smt. Kanu Garg', pa: 'ਸ੍ਰੀਮਤੀ ਕਨੂੰ ਗਰਗ' },
      { en: 'Shri Harnam Singh (L.A.)', pa: 'ਸ੍ਰੀ ਹਰਨਾਮ ਸਿੰਘ (ਐਲ.ਏ.)' }
    ]
  },
  {
    number: 32,
    category: 'Student Welfare & Scholarships',
    titleEn: 'Fee Concession / Waiver Committee',
    titlePa: 'ਫੀਸ ਮੁਆਫ ਕਮੇਟੀ',
    members: [
      { en: 'Dr. Navdeep Kahol', pa: 'ਡਾ. ਨਵਦੀਪ ਕਹੋਲ' },
      { en: 'Smt. Savita Gupta', pa: 'ਸ੍ਰੀਮਤੀ ਸਵਿਤਾ ਗੁਪਤਾ' },
      { en: 'Smt. Navjot Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਨਵਜੋਤ ਕੌਰ' },
      { en: 'Shri Sube Singh', pa: 'ਸ੍ਰੀ ਸੂਬੇ ਸਿੰਘ' }
    ]
  },
  {
    number: 33,
    category: 'Campus & Infrastructure',
    titleEn: 'Generator & Diesel Log Book Maintenance Committee',
    titlePa: 'ਜਨਰੇਟਰ ਅਤੇ ਡੀਜਲ ਦੀ ਲੋਗ ਬੁੱਕ ਮੈਨਟੇਨ ਕਮੇਟੀ',
    members: [
      { en: 'Shri Mohnish Arya', pa: 'ਸ੍ਰੀ ਮੋਹਨੀਸ਼ ਆਰੀਆ' },
      { en: 'Shri Parveen Kumar (L.A.)', pa: 'ਸ੍ਰੀ ਪਰਵੀਨ ਕੁਮਾਰ (ਐਲ.ਏ)' },
      { en: 'Shri Harnam Singh (L.A.)', pa: 'ਸ੍ਰੀ ਹਰਨਾਮ ਸਿੰਘ (ਐਲ.ਏ.)' }
    ]
  },
  {
    number: 34,
    category: 'Campus & Infrastructure',
    titleEn: 'Principal Office & Staff Room Maintenance Committee',
    titlePa: 'ਪ੍ਰਿੰਸੀਪਲ ਦਫਤਰ ਅਤੇ ਸਟਾਫ ਰੂਮ ਦੀ ਸਾਂਭ ਸੰਭਾਲ',
    members: [
      { en: 'Smt. Megha Goyal', pa: 'ਸ੍ਰੀਮਤੀ ਮੇਘਾ ਗੋਇਲ' },
      { en: 'Shri Ravinder Singh', pa: 'ਸ੍ਰੀ ਰਵਿੰਦਰ ਸਿੰਘ' },
      { en: 'Smt. Manpreet Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਮਨਪ੍ਰੀਤ ਕੌਰ' },
      { en: 'Smt. Sushma', pa: 'ਸ੍ਰੀਮਤੀ ਸੁਸ਼ਮਾ' }
    ]
  },
  {
    number: 35,
    category: 'Campus & Infrastructure',
    titleEn: 'College Property Record Maintenance Committee',
    titlePa: 'ਕਾਲਜ ਦੀ ਪ੍ਰਾਪਰਟੀ ਦਾ ਰਿਕਾਰਡ ਰੱਖਣ ਦੀ ਕਮੇਟੀ',
    members: [
      { en: 'Shri Manjot Singh', pa: 'ਸ੍ਰੀ ਮਨਜੋਤ ਸਿੰਘ' },
      { en: 'Smt. Kanu Garg', pa: 'ਸ੍ਰੀਮਤੀ ਕਨੂੰ ਗਰਗ' },
      { en: 'Smt. Manpreet Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਮਨਪ੍ਰੀਤ ਕੌਰ' },
      { en: 'Smt. Megha Goyal', pa: 'ਸ੍ਰੀਮਤੀ ਮੇਘਾ ਗੋਇਲ' }
    ]
  },
  {
    number: 36,
    category: 'Campus & Infrastructure',
    titleEn: 'Building & Electricity Committee',
    titlePa: 'ਬਿਲਡਿੰਗ ਅਤੇ ਬਿਜਲੀ ਕਮੇਟੀ',
    members: [
      { en: 'Smt. Salony (Convener)', pa: 'ਸ੍ਰੀਮਤੀ ਸਲੋਨੀ (ਕਨਵੀਨਰ)', role: 'Convener' },
      { en: 'Dr. Harvinder Kaur (Co-Convener)', pa: 'ਡਾ. ਹਰਵਿੰਦਰ ਕੌਰ (ਕੋ-ਕਨਵੀਨਰ)', role: 'Co-Convener' },
      { en: 'Shri Mohnish Arya', pa: 'ਸ੍ਰੀ ਮੋਹਨੀਸ਼ ਆਰੀਆ' },
      { en: 'Dr. Gurmeet Singh', pa: 'ਡਾ. ਗੁਰਮੀਤ ਸਿੰਘ' },
      { en: 'Shri Baljinder Singh', pa: 'ਸ੍ਰੀ ਬਲਜਿੰਦਰ ਸਿੰਘ' },
      { en: 'Shri Ravinderjeet', pa: 'ਸ੍ਰੀ ਰਵਿੰਦਰਜੀਤ' },
      { en: 'Shri Joginder Singh (L.A.)', pa: 'ਸ੍ਰੀ ਜੋਗਿੰਦਰ ਸਿੰਘ (ਐਲ.ਏ.)' },
      { en: 'Shri Parveen Kumar (L.A.)', pa: 'ਸ੍ਰੀ ਪਰਵੀਨ ਕੁਮਾਰ (ਐਲ.ਏ.)' }
    ]
  },
  {
    number: 37,
    category: 'Campus & Infrastructure',
    titleEn: 'Sanitation / Swachhta Committee',
    titlePa: 'ਸੈਨੀਟੇਸ਼ਨ ਕਮੇਟੀ/ ਸਵੱਛਤਾ ਕਮੇਟੀ',
    members: [
      { en: 'Shri Mohnish Arya (Convener)', pa: 'ਸ੍ਰੀ ਮੋਹਨੀਸ਼ ਆਰੀਆ (ਕਨਵੀਨਰ)', role: 'Convener' },
      { en: 'Dr. Gurpreet Kaur (Co-Convener)', pa: 'ਡਾ. ਗੁਰਪ੍ਰੀਤ ਕੌਰ (ਕੋ-ਕਨਵੀਨਰ)', role: 'Co-Convener' },
      { en: 'Shri Jaspreet Singh (J.L.A.)', pa: 'ਸ੍ਰੀ ਜਸਪ੍ਰੀਤ ਸਿੰਘ (ਜੇ. ਐਲ.ਏ.)' },
      { en: 'Shri Rinku Kumar (Safai Sewak)', pa: 'ਸ੍ਰੀ ਰਿੰਕੂ ਕੁਮਾਰ (ਸਫਾਈ ਸੇਵਕ)' }
    ]
  },
  {
    number: 38,
    category: 'Campus & Infrastructure',
    titleEn: 'Furniture Committee',
    titlePa: 'ਫਰਨੀਚਰ ਕਮੇਟੀ',
    members: [
      { en: 'Shri Anshul Bhatia', pa: 'ਸ੍ਰੀ ਅੰਸ਼ੁਲ ਭਾਟੀਆ' },
      { en: 'Dr. Amanjeet Kaur', pa: 'ਡਾ. ਅਮਨਜੀਤ ਕੌਰ' },
      { en: 'Smt. Tarandeep Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਤਰਨਦੀਪ ਕੌਰ' },
      { en: 'Shri Parveen Kumar', pa: 'ਸ੍ਰੀ ਪਰਵੀਨ ਕੁਮਾਰ' }
    ]
  },
  {
    number: 39,
    category: 'Academic & Examinations',
    titleEn: 'College Magazine Committee',
    titlePa: 'ਮੈਗਜੀਨ ਕਮੇਟੀ',
    members: [
      { en: 'Smt. Pragati Panwar', pa: 'ਸ੍ਰੀਮਤੀ ਪ੍ਰਗਤੀ ਪੰਵਾਰ' },
      { en: 'Dr. Shakuntla', pa: 'ਡਾ. ਸ਼ਕੁੰਤਲਾ' },
      { en: 'Smt. Shweta Kharbanda', pa: 'ਸ੍ਰੀਮਤੀ ਸ਼ਵੇਤਾ ਖਰਬੰਦਾ' },
      { en: 'Shri Naveen', pa: 'ਸ੍ਰੀ ਨਵੀਨ' }
    ]
  },
  {
    number: 40,
    category: 'Student Welfare & Scholarships',
    titleEn: 'Discipline Committee',
    titlePa: 'ਡਿਸੀਪਲਨ ਕਮੇਟੀ',
    members: [
      { en: 'Shri Anshul Bhatia', pa: 'ਸ੍ਰੀ ਅੰਸ਼ੁਲ ਭਾਟੀਆ' },
      { en: 'Dr. Nirmal Singh', pa: 'ਡਾ. ਨਿਰਮਲ ਸਿੰਘ' },
      { en: 'Dr. Harvinder Kaur', pa: 'ਡਾ. ਹਰਵਿੰਦਰ ਕੌਰ' },
      { en: 'Miss Kiranpreet Kaur', pa: 'ਮਿਸ ਕਿਰਨਪ੍ਰੀਤ ਕੌਰ' }
    ]
  },
  {
    number: 41,
    category: 'IQAC, UGC & Accreditation',
    titleEn: 'Institutional Innovation Council (IIC)',
    titlePa: 'Institutional Innovation Council',
    members: [
      { en: 'Shri Anshul Bhatia', pa: 'ਸ੍ਰੀ ਅੰਸ਼ੁਲ ਭਾਟੀਆ' },
      { en: 'Smt. Bhawna', pa: 'ਸ੍ਰੀਮਤੀ ਭਾਵਨਾ' },
      { en: 'Dr. Prabhjot Kaur', pa: 'ਡਾ. ਪ੍ਰਭਜੋਤ ਕੌਰ' },
      { en: 'Dr. Sumita Katoch', pa: 'ਡਾ. ਸੁਮਿਤਾ ਕਟੋਚ' },
      { en: 'Dr. Nancy', pa: 'ਡਾ. ਨੈਨਸੀ' },
      { en: 'Smt. Kanu Garg', pa: 'ਸ੍ਰੀਮਤੀ ਕਨੂੰ ਗਰਗ' },
      { en: 'Dr. Harvinder Kaur', pa: 'ਡਾ. ਹਰਵਿੰਦਰ ਕੌਰ' },
      { en: 'Dr. Gurpreet Kaur', pa: 'ਡਾ. ਗੁਰਪ੍ਰੀਤ ਕੌਰ' },
      { en: 'Smt. Shweta Kharbanda', pa: 'ਸ੍ਰੀਮਤੀ ਸ਼ਵੇਤਾ ਖਰਬੰਦਾ' },
      { en: 'Shri Avtar Singh', pa: 'ਸ੍ਰੀ ਅਵਤਾਰ ਸਿੰਘ' },
      { en: 'Dr. Gurmeet Singh', pa: 'ਡਾ. ਗੁਰਮੀਤ ਸਿੰਘ' },
      { en: 'Smt. Tarandeep Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਤਰਨਦੀਪ ਕੌਰ' },
      { en: 'Smt. Jaitika', pa: 'ਸ੍ਰੀਮਤੀ ਜੈਤਿਕਾ' },
      { en: 'Dr. Amanjeet Kaur', pa: 'ਡਾ. ਅਮਨਜੀਤ ਕੌਰ' },
      { en: 'Smt. Amrinder Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਅਮਰਿੰਦਰ ਕੌਰ' },
      { en: 'Dr. Naveen', pa: 'ਡਾ. ਨਵੀਨ' }
    ]
  },
  {
    number: 42,
    category: 'IQAC, UGC & Accreditation',
    titleEn: 'National Task Force (NTF)',
    titlePa: 'National Task Force (NTF)',
    members: [
      { en: 'Smt. Reetika', pa: 'ਸ੍ਰੀਮਤੀ ਰੀਤਿਕਾ' },
      { en: 'Dr. Gurmeet Singh', pa: 'ਡਾ. ਗੁਰਮੀਤ ਸਿੰਘ' }
    ]
  },
  {
    number: 43,
    category: 'Extra-Curricular & Clubs',
    titleEn: 'Yudh Nashian Virudh (Anti-Drug Campaign) Committee',
    titlePa: 'ਯੁੱਧ ਨਸ਼ਿਆਂ ਵਿਰੁੱਧ ਕਮੇਟੀ',
    members: [
      { en: 'Smt. Reetika', pa: 'ਸ੍ਰੀਮਤੀ ਰੀਤਿਕਾ' },
      { en: 'Smt. Bhawna', pa: 'ਸ੍ਰੀਮਤੀ ਭਾਵਨਾ' },
      { en: 'Dr. Nirmal Singh', pa: 'ਡਾ. ਨਿਰਮਲ ਸਿੰਘ' }
    ]
  },
  {
    number: 44,
    category: 'Extra-Curricular & Clubs',
    titleEn: 'N.C.C. Committee',
    titlePa: 'ਐਨ.ਸੀ.ਸੀ. ਕਮੇਟੀ',
    members: [
      { en: 'Shri Avtar Singh', pa: 'ਸ੍ਰੀ ਅਵਤਾਰ ਸਿੰਘ' },
      { en: 'Miss Kiranpreet Kaur', pa: 'ਮਿਸ ਕਿਰਨਪ੍ਰੀਤ ਕੌਰ' },
      { en: 'Smt. Amrinder Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਅਮਰਿੰਦਰ ਕੌਰ' }
    ]
  },
  {
    number: 45,
    category: 'Academic & Examinations',
    titleEn: 'Prospectus Committee',
    titlePa: 'ਪ੍ਰਾਸਪੈਕਟਸ ਕਮੇਟੀ',
    members: [
      { en: 'Smt. Rajbeer Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਰਾਜਬੀਰ ਕੌਰ' },
      { en: 'Dr. Navdeep Kahol', pa: 'ਡਾ. ਨਵਦੀਪ ਕਹੋਲ' },
      { en: 'Smt. Salony', pa: 'ਸ੍ਰੀਮਤੀ ਸਲੋਨੀ' },
      { en: 'Smt. Simratjeet', pa: 'ਸ੍ਰੀਮਤੀ ਸਿਮਰਤਜੀਤ' },
      { en: 'Shri Avtar Singh', pa: 'ਸ੍ਰੀ ਅਵਤਾਰ ਸਿੰਘ' },
      { en: 'Shri Sunil Kumar', pa: 'ਸ੍ਰੀ ਸੁਨੀਲ ਕੁਮਾਰ' },
      { en: 'Shri Ravinderjeet', pa: 'ਸ੍ਰੀ ਰਵਿੰਦਰਜੀਤ' }
    ]
  },
  {
    number: 46,
    category: 'Academic & Examinations',
    titleEn: 'Lecture Shortage Committee',
    titlePa: 'ਲੈਕਚਰ ਸ਼ਾਰਟੇਜ਼ ਕਮੇਟੀ',
    members: [
      { en: 'Smt. Simratjeet', pa: 'ਸ੍ਰੀਮਤੀ ਸਿਮਰਤਜੀਤ' },
      { en: 'Dr. Amanjeet Kaur', pa: 'ਡਾ. ਅਮਨਜੀਤ ਕੌਰ' }
    ]
  },
  {
    number: 47,
    category: 'Academic & Examinations',
    titleEn: "Tutorial's Committee",
    titlePa: "Tutorial's ਕਮੇਟੀ",
    members: [
      { en: 'Dr. Harvinder Kaur', pa: 'ਡਾ. ਹਰਵਿੰਦਰ ਕੌਰ' },
      { en: 'Shri Mohnish Arya', pa: 'ਸ੍ਰੀ ਮੋਹਨੀਸ਼ ਆਰੀਆ' }
    ]
  },
  {
    number: 48,
    category: 'IQAC, UGC & Accreditation',
    titleEn: 'NIRF Committee',
    titlePa: 'NIRF ਕਮੇਟੀ',
    members: [
      { en: 'Dr. Prabhjot Kaur', pa: 'ਡਾ. ਪ੍ਰਭਜੋਤ ਕੌਰ' },
      { en: 'Shri Sunil Kumar', pa: 'ਸ੍ਰੀ ਸੁਨੀਲ ਕੁਮਾਰ' }
    ]
  },
  {
    number: 49,
    category: 'Academic & Examinations',
    titleEn: 'NEP 2020 Committee',
    titlePa: 'NEP ਕਮੇਟੀ',
    members: [
      { en: 'Shri Avtar Singh', pa: 'ਸ੍ਰੀ ਅਵਤਾਰ ਸਿੰਘ' },
      { en: 'Smt. Sushma', pa: 'ਸ੍ਰੀਮਤੀ ਸੁਸ਼ਮਾ' }
    ]
  },
  {
    number: 50,
    category: 'Governance & Administration',
    titleEn: 'Contract Committee',
    titlePa: 'ਕੰਟਰੈਕਟ ਕਮੇਟੀ',
    members: [
      { en: 'Smt. Rajbeer Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਰਾਜਬੀਰ ਕੌਰ' },
      { en: 'Dr. Navdeep Kahol', pa: 'ਡਾ. ਨਵਦੀਪ ਕਹੋਲ' },
      { en: 'Smt. Bhupinder Kaur', pa: 'ਸ੍ਰੀਮਤੀ ਭੁਪਿੰਦਰ ਕੌਰ' },
      { en: 'Smt. Salony', pa: 'ਸ੍ਰੀਮਤੀ ਸਲੋਨੀ' },
      { en: 'Shri Anshul Bhatia', pa: 'ਸ੍ਰੀ ਅੰਸ਼ੁਲ ਭਾਟੀਆ' },
      { en: 'Dr. Nirmal Singh', pa: 'ਡਾ. ਨਿਰਮਲ ਸਿੰਘ' },
      { en: 'Smt. Jaitika', pa: 'ਸ੍ਰੀਮਤੀ ਜੈਤਿਕਾ' },
      { en: 'Shri Sube Singh', pa: 'ਸ੍ਰੀ ਸੂਬੇ ਸਿੰਘ' }
    ]
  }
];

const categories = [
  'All 50 Committees',
  'Governance & Administration',
  'Academic & Examinations',
  'Student Welfare & Scholarships',
  'IQAC, UGC & Accreditation',
  'Extra-Curricular & Clubs',
  'Campus & Infrastructure'
];

export default function AnnualDutyPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All 50 Committees');
  const [langMode, setLangMode] = useState('bilingual'); // 'bilingual' | 'pa' | 'en'
  const [showPdfModal, setShowPdfModal] = useState(false);

  const filteredCommittees = useMemo(() => {
    return committeesData.filter((item) => {
      const matchesCat =
        selectedCategory === 'All 50 Committees' || item.category === selectedCategory;

      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchesCat;

      const matchesTitle =
        item.titleEn.toLowerCase().includes(q) ||
        item.titlePa.toLowerCase().includes(q) ||
        String(item.number) === q;

      const matchesMember = item.members.some(
        (m) => m.en.toLowerCase().includes(q) || m.pa.toLowerCase().includes(q)
      );

      return matchesCat && (matchesTitle || matchesMember);
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-800 font-sans selection:bg-[#CAD182]/30 selection:text-[#0C1D3F]">
      {/* 1. HERO BANNER (SINGLE-COLOR WHITE HEADING) */}
      <section className="relative bg-[#0C1D3F] text-white pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden border-b-4 border-[#CAD182]">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/slides/campus-main-buddha.jpg"
            alt="Government College Dera Bassi Campus"
            className="w-full h-full object-cover object-center scale-105 filter brightness-35 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C1D3F]/95 via-[#0C1D3F]/90 to-[#0C1D3F]/80 backdrop-blur-[1px]" />
          <div className="absolute inset-0 bg-phulkari-pattern opacity-10 pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 mb-6 sm:mb-8 font-medium">
            <Link to="/" className="flex items-center gap-1 hover:text-[#CAD182] transition-colors">
              <Home size={15} />
              <span>Home</span>
            </Link>
            <ChevronRight size={14} className="text-slate-400" />
            <Link to="/academics/departments-faculty" className="text-slate-300 hover:text-[#CAD182]">
              Academics
            </Link>
            <ChevronRight size={14} className="text-slate-400" />
            <span className="text-[#CAD182] font-semibold">College Committees (2026–27)</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 bg-[#CAD182] text-[#0C1D3F] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                  <ClipboardList size={13} />
                  <span>Session 2026–27</span>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md text-white px-3.5 py-1 rounded-full text-xs font-semibold border border-white/20">
                  <ShieldCheck size={13} className="text-[#CAD182]" />
                  <span>Principal: Smt. Vinita Rao</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-display">
                College Committees
              </h1>

              <p className="font-gurmukhi text-xl sm:text-2xl text-[#E5C07B] font-semibold">
                ਕਾਲਜ ਕਮੇਟੀਆਂ ਅਤੇ ਪ੍ਰਬੰਧਕੀ ਡਿਊਟੀਆਂ (ਸੈਸ਼ਨ 2026–27) • ਪ੍ਰਿੰਸੀਪਲ : ਸ੍ਰੀਮਤੀ ਵਿਨੀਤਾ ਰਾਓ
              </p>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                Complete official roster of all 50 institutional, academic, examination, scholarship, extra-curricular, and campus administrative committees constituted for Academic Session 2026–27 at Government College, Dera Bassi.
              </p>
            </div>

            {/* Official Signed PDF Actions */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setShowPdfModal(true)}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl border border-white/25 backdrop-blur-xs transition-all cursor-pointer"
              >
                <Eye size={16} className="text-[#CAD182]" />
                <span>Preview Official PDF</span>
              </button>

              <a
                href="/documents/Annual-Duty-Committees-2026-27.pdf"
                download="GCD-Annual-Duty-Committees-2026-27.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all"
              >
                <Download size={16} />
                <span>Download Signed Duty List</span>
              </a>
            </div>
          </div>

          {/* Quick Stats Bar */}
          <div className="mt-10 pt-8 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: '50', label: 'Administrative Committees' },
              { value: '2026–27', label: 'Current Academic Session' },
              { value: '6', label: 'Functional Domains' },
              { value: '100%', label: 'Bilingual (Gurmukhi & English)' }
            ].map((stat, idx) => (
              <div
                key={idx}
                className="bg-white/5 backdrop-blur-xs border border-white/10 rounded-2xl p-4 text-center"
              >
                <div className="text-2xl sm:text-3xl font-black text-[#CAD182]">{stat.value}</div>
                <div className="text-xs text-slate-300 font-medium mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. FILTER, SEARCH & LANGUAGE SWITCHER BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 space-y-8">
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Search Box */}
            <div className="relative flex-1 max-w-xl">
              <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by committee name, number, or faculty member (English or Gurmukhi)..."
                className="w-full pl-11 pr-10 py-3 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-2xl focus:outline-none focus:bg-white focus:border-[#0C1D3F] focus:ring-2 focus:ring-[#CAD182]/40 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* Language Display Toggle */}
            <div className="flex items-center gap-2 self-start lg:self-auto">
              <span className="text-xs font-bold text-slate-500 flex items-center gap-1 mr-1">
                <Languages size={14} className="text-[#5C6225]" />
                <span>Display:</span>
              </span>
              <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                {[
                  { id: 'bilingual', label: 'Bilingual (Both)' },
                  { id: 'pa', label: 'ਪੰਜਾਬੀ (Gurmukhi)' },
                  { id: 'en', label: 'English' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLangMode(opt.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      langMode === opt.id
                        ? 'bg-[#0C1D3F] text-white shadow-2xs'
                        : 'text-slate-600 hover:text-[#0C1D3F]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0C1D3F] text-[#CAD182] shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Count Strip */}
        <div className="flex items-center justify-between px-1">
          <div className="text-xs sm:text-sm font-bold text-[#0C1D3F]">
            Showing <span className="text-[#5C6225]">{filteredCommittees.length}</span> of 50 Official Committees
          </div>
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All 50 Committees');
              }}
              className="text-xs font-bold text-[#5C6225] underline cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* 3. COMMITTEES GRID (ALL 50 COMMITTEES) */}
        {filteredCommittees.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center space-y-3">
            <ClipboardList size={42} className="text-slate-300 mx-auto" />
            <h3 className="text-lg font-black text-[#0C1D3F]">No Matching Committee or Faculty Member</h3>
            <p className="text-xs text-slate-500">
              Try clearing your search query or selecting &ldquo;All 50 Committees&rdquo;.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCommittees.map((committee) => (
              <div
                key={committee.number}
                className="bg-white rounded-2xl border border-slate-200/90 hover:border-[#b1ba61] shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden group"
              >
                {/* Card Header */}
                <div>
                  <div className="bg-slate-50/80 border-b border-slate-100 px-5 py-4 flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-[#0C1D3F] text-[#CAD182] font-black text-xs flex items-center justify-center shrink-0 shadow-2xs mt-0.5">
                        #{committee.number}
                      </div>
                      <div className="min-w-0">
                        <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] border border-[#D6DC9F] px-2 py-0.5 rounded-md mb-1">
                          {committee.category}
                        </span>

                        {langMode !== 'en' && (
                          <h3 className="font-gurmukhi text-base sm:text-lg font-bold text-[#0C1D3F] leading-snug">
                            {committee.titlePa}
                          </h3>
                        )}
                        {langMode !== 'pa' && (
                          <h4
                            className={`${
                              langMode === 'bilingual'
                                ? 'text-xs font-bold text-slate-600 mt-0.5'
                                : 'text-base font-black text-[#0C1D3F]'
                            } leading-snug`}
                          >
                            {committee.titleEn}
                          </h4>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Members List */}
                  <div className="p-5 space-y-2.5">
                    {committee.members.map((member, mIdx) => (
                      <div
                        key={mIdx}
                        className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-[#FAF9F5] transition-colors border border-transparent hover:border-slate-200/70"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#F7F8F0] text-[#5C6225] border border-[#D6DC9F] text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5">
                          {mIdx + 1}
                        </span>

                        <div className="flex-1 min-w-0">
                          {langMode !== 'en' && (
                            <div className="font-gurmukhi text-sm font-bold text-[#0C1D3F] leading-snug">
                              {member.pa}
                            </div>
                          )}
                          {langMode !== 'pa' && (
                            <div
                              className={`${
                                langMode === 'bilingual'
                                  ? 'text-xs text-slate-600 font-medium'
                                  : 'text-sm font-bold text-[#0C1D3F]'
                              } leading-snug`}
                            >
                              {member.en}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-5 py-2.5 bg-slate-50/60 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span>Session 2026–27</span>
                  <span className="font-bold text-[#0C1D3F]">
                    {committee.members.length} Member{committee.members.length > 1 ? 's' : ''}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 4. OFFICIAL SIGNATORY FOOTER CARD */}
        <div className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#5C6225] bg-[#F7F8F0] px-3 py-1 rounded-full border border-[#D6DC9F]">
              <FileText size={13} />
              <span>Official Administrative Order • Session 2026–27</span>
            </div>
            <h3 className="text-xl font-black text-[#0C1D3F]">
              Issued by the Office of the Principal
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
              Approved and signed by <strong>Principal Smt. Vinita Rao</strong>, Government College, Dera Bassi, Distt. S.A.S. Nagar (Mohali), Punjab.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowPdfModal(true)}
              className="inline-flex items-center gap-2 bg-[#0C1D3F] hover:bg-[#162B5B] text-white font-bold text-xs px-5 py-3 rounded-xl transition-colors cursor-pointer"
            >
              <Eye size={15} className="text-[#CAD182]" />
              <span>View Original Signed PDF</span>
            </button>
            <a
              href="/documents/Annual-Duty-Committees-2026-27.pdf"
              download="GCD-Annual-Duty-Committees-2026-27.pdf"
              className="inline-flex items-center gap-2 bg-[#CAD182] hover:bg-[#b5bd65] text-[#0C1D3F] font-bold text-xs px-5 py-3 rounded-xl transition-colors shadow-xs"
            >
              <Download size={15} />
              <span>Download PDF (1.1 MB)</span>
            </a>
          </div>
        </div>
      </section>

      {/* PDF PREVIEW MODAL */}
      {showPdfModal && (
        <div
          onClick={() => setShowPdfModal(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-5xl w-full h-[88vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="bg-[#0C1D3F] text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#CAD182]">
              <div>
                <h4 className="text-sm sm:text-base font-black">
                  College Committees &amp; Administrative Duties 2026–27 (Signed PDF)
                </h4>
                <p className="text-xs text-slate-300">
                  Government College, Dera Bassi • Principal Smt. Vinita Rao
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href="/documents/Annual-Duty-Committees-2026-27.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#CAD182] text-[#0C1D3F] text-xs font-bold px-3.5 py-2 rounded-xl"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink size={13} />
                </a>
                <button
                  type="button"
                  onClick={() => setShowPdfModal(false)}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            <iframe
              src="/documents/Annual-Duty-Committees-2026-27.pdf"
              title="Annual Duty & Administrative Committees 2026-27"
              className="flex-1 w-full bg-slate-100"
            />
          </div>
        </div>
      )}
    </div>
  );
}
