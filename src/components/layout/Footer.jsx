import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, BookOpen, ExternalLink, ChevronRight } from 'lucide-react';

const repositoriesLinks = [
  { name: 'SWAYAM', href: 'https://swayam.gov.in/' },
  { name: 'Swayam Prabha', href: 'https://www.swayamprabha.gov.in/' },
  { name: 'Shodhganga', href: 'https://shodhganga.inflibnet.ac.in/' },
  { name: 'INFLIBNET Centre', href: 'https://www.inflibnet.ac.in/' },
  { name: 'National Digital Library of India (NDLI)', href: 'https://ndl.iitkgp.ac.in/' },
  { name: 'National Academic Depository (NAD)', href: 'https://nad.gov.in/' }
];

const Footer = () => {
  return (
    <footer className="bg-navy-700 text-white border-t-4 border-saffron-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1 - GCDB Info */}
          <div className="lg:col-span-3 space-y-6">
            <div className="flex items-center space-x-3">
              <img
                src="/images/old_site/logo.png"
                alt="Government College Dera Bassi Logo"
                className="w-12 h-12 object-contain bg-white/90 p-1 rounded-lg shrink-0"
              />
              <div>
                <h3 className="font-semibold text-base sm:text-lg leading-snug">
                  Government College, Dera Bassi
                </h3>
                <p className="font-gurmukhi text-sm text-navy-200 mt-1">ਸਰਕਾਰੀ ਕਾਲਜ, ਡੇਰਾ ਬੱਸੀ</p>
              </div>
            </div>

            <div className="space-y-3 mt-6">
              <div className="flex items-start space-x-3 text-navy-300">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-saffron-400" />
                <span className="text-sm">Dera Bassi, SAS Nagar (Mohali), Punjab – 140507</span>
              </div>
              <div className="flex items-center space-x-3 text-navy-300">
                <Phone className="w-5 h-5 flex-shrink-0 text-saffron-400" />
                <span className="text-sm">01762-295167</span>
              </div>
              <div className="flex items-center space-x-3 text-navy-300">
                <Mail className="w-5 h-5 flex-shrink-0 text-saffron-400" />
                <span className="text-sm">gcderabassi@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm uppercase tracking-widest text-saffron-400 font-semibold mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { name: 'About Us', href: '/about/history' },
                { name: 'Academic Programmes', href: '/academics/courses-offered' },
                { name: 'Admissions 2026–27', href: '/students/admission-rules' },
                { name: 'NAAC / IQAC', href: '/about/naac-report' },
                { name: 'Campus Life', href: '/gallery' },
                { name: 'Contact Us', href: '#contact' }
              ].map((link) => (
                <li key={link.name}>
                  {link.href.startsWith('/') ? (
                    <Link
                      to={link.href}
                      className="group flex items-start gap-2 text-sm text-navy-200 hover:text-[#CAD182] transition-colors py-0.5"
                    >
                      <ChevronRight
                        size={15}
                        className="text-[#CAD182] shrink-0 mt-0.5 group-hover:translate-x-0.5 transition-transform"
                      />
                      <span className="leading-snug">{link.name}</span>
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="group flex items-start gap-2 text-sm text-navy-200 hover:text-[#CAD182] transition-colors py-0.5"
                    >
                      <ChevronRight
                        size={15}
                        className="text-[#CAD182] shrink-0 mt-0.5 group-hover:translate-x-0.5 transition-transform"
                      />
                      <span className="leading-snug">{link.name}</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Student Corner */}
          <div className="lg:col-span-2">
            <h4 className="text-sm uppercase tracking-widest text-saffron-400 font-semibold mb-6">
              Student Corner
            </h4>
            <ul className="space-y-3">
              {[
                { name: 'Central Library', href: '/infrastructure/library' },
                { name: 'Scholarships', href: '/scholarships' },
                { name: 'Alumni', href: '/students/alumni' },
                { name: 'Anti-Ragging Cell', href: '/students/anti-ragging' },
                { name: 'Career Guidance Cell', href: '/placement' },
                { name: 'Prospectus', href: '/prospectus' }
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="group flex items-start gap-2 text-sm text-navy-200 hover:text-[#CAD182] transition-colors py-0.5"
                  >
                    <ChevronRight
                      size={15}
                      className="text-[#CAD182] shrink-0 mt-0.5 group-hover:translate-x-0.5 transition-transform"
                    />
                    <span className="leading-snug">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Repositories */}
          <div className="lg:col-span-3">
            <h4 className="text-sm uppercase tracking-widest text-saffron-400 font-semibold mb-6">
              Repositories
            </h4>
            <ul className="space-y-3">
              {repositoriesLinks.map((repo) => (
                <li key={repo.name}>
                  <a
                    href={repo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-2 text-sm text-navy-200 hover:text-[#CAD182] transition-colors py-0.5"
                  >
                    <ChevronRight
                      size={15}
                      className="text-[#CAD182] shrink-0 mt-0.5 group-hover:translate-x-0.5 transition-transform"
                    />
                    <span className="leading-snug">{repo.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5 - Connect */}
          <div className="lg:col-span-2">
            <h4 className="text-sm uppercase tracking-widest text-saffron-400 font-semibold mb-6">
              Connect
            </h4>
            <div className="space-y-6">
              <div>
                <p className="text-sm text-navy-200 mb-4">Stay Connected</p>
                <div className="flex space-x-3">
                  <a
                    href="https://gcderabassi.ac.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-navy-600 flex items-center justify-center hover:bg-saffron-500 transition-colors"
                    aria-label="Website"
                  >
                    <Globe className="w-5 h-5 text-white" />
                  </a>
                  <Link
                    to="/academics/courses-offered"
                    className="w-10 h-10 rounded-full bg-navy-600 flex items-center justify-center hover:bg-saffron-500 transition-colors"
                    aria-label="Academics"
                  >
                    <BookOpen className="w-5 h-5 text-white" />
                  </Link>
                  <a
                    href="https://admission.punjab.gov.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-navy-600 flex items-center justify-center hover:bg-saffron-500 transition-colors"
                    aria-label="Admission Portal"
                  >
                    <ExternalLink className="w-5 h-5 text-white" />
                  </a>
                </div>
              </div>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/students/alumni"
                    className="group flex items-start gap-2 text-sm text-navy-200 hover:text-[#CAD182] transition-colors py-0.5"
                  >
                    <ChevronRight
                      size={15}
                      className="text-[#CAD182] shrink-0 mt-0.5 group-hover:translate-x-0.5 transition-transform"
                    />
                    <span className="leading-snug">Alumni Portal</span>
                  </Link>
                </li>
                <li>
                  <a
                    href="https://admission.punjab.gov.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-2 text-sm text-navy-200 hover:text-[#CAD182] transition-colors py-0.5"
                  >
                    <ChevronRight
                      size={15}
                      className="text-[#CAD182] shrink-0 mt-0.5 group-hover:translate-x-0.5 transition-transform"
                    />
                    <span className="leading-snug">Admission Portal</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Sub-footer */}
        <div className="border-t border-navy-600 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-xs text-navy-400 text-center md:text-left">
            © 2026 Government College, Dera Bassi. All rights reserved.
          </p>
          <p className="text-xs text-navy-400 text-center md:text-right">
            Affiliated to Punjabi University, Patiala | AISHE:{' '}
            <Link
              to="/aishe"
              className="text-navy-300 hover:text-saffron-400 font-semibold underline underline-offset-2 transition-colors"
            >
              C-22140
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
