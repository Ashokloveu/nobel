import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Facebook,
  Twitter,
  Youtube,
  Instagram,
  Heart,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';
import { Logo } from './Logo';
import { PageId } from '../types';
import { COLLEGE_INFO } from '../data/mockData';

interface FooterProps {
  onNavigate: (page: PageId, programId?: string) => void;
  onOpenApplyModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenApplyModal }) => {
  return (
    <footer className="bg-[#07152b] text-slate-300 font-sans border-t border-slate-800 selection:bg-amber-400 selection:text-slate-900">
      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          
          {/* Column 1: College Brand & Mission */}
          <div className="lg:col-span-1 space-y-4">
            <Logo
              variant="dark"
              size="md"
              onClick={() => onNavigate('home')}
            />
            <p className="text-xs text-slate-300 leading-relaxed pt-2">
              Empowering students through quality education, practical learning and character building.
            </p>

            {/* Social Media Links matching image */}
            <div className="flex items-center space-x-2.5 pt-2">
              <a
                href={COLLEGE_INFO.socialLinks.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full border border-slate-600 hover:border-amber-400 flex items-center justify-center text-slate-300 hover:text-amber-400 hover:bg-slate-800 transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={COLLEGE_INFO.socialLinks.twitter}
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="w-8 h-8 rounded-full border border-slate-600 hover:border-amber-400 flex items-center justify-center text-slate-300 hover:text-amber-400 hover:bg-slate-800 transition-all"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href={COLLEGE_INFO.socialLinks.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-8 h-8 rounded-full border border-slate-600 hover:border-amber-400 flex items-center justify-center text-slate-300 hover:text-amber-400 hover:bg-slate-800 transition-all"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={COLLEGE_INFO.socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full border border-slate-600 hover:border-amber-400 flex items-center justify-center text-slate-300 hover:text-amber-400 hover:bg-slate-800 transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h3 className="text-white text-xs sm:text-sm font-bold uppercase tracking-wider font-display border-b border-slate-700 pb-2 inline-block">
              QUICK LINKS
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1 text-slate-300"
                >
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  <span>About Us</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('programs')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1 text-slate-300"
                >
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  <span>Programs</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('admission')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1 text-slate-300"
                >
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  <span>Admission</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('faculty')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1 text-slate-300"
                >
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  <span>Faculty</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('notices')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1 text-slate-300"
                >
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  <span>Notices</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1 text-slate-300"
                >
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  <span>Contact Us</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Important Links */}
          <div className="space-y-3">
            <h3 className="text-white text-xs sm:text-sm font-bold uppercase tracking-wider font-display border-b border-slate-700 pb-2 inline-block">
              IMPORTANT LINKS
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://tu.edu.np"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-amber-400 transition-colors flex items-center gap-1 text-slate-300"
                >
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  <span>TU (Tribhuvan University)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://neb.gov.np"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-amber-400 transition-colors flex items-center gap-1 text-slate-300"
                >
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  <span>NEB (National Exam Board)</span>
                </a>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('admission')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1 text-slate-300"
                >
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  <span>Scholarship</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1 text-slate-300"
                >
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  <span>Career</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('downloads')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1 text-slate-300"
                >
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  <span>Downloads</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1 text-slate-300"
                >
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  <span>Privacy Policy</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div className="space-y-3">
            <h3 className="text-white text-xs sm:text-sm font-bold uppercase tracking-wider font-display border-b border-slate-700 pb-2 inline-block">
              CONTACT US
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{COLLEGE_INFO.location}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`tel:${COLLEGE_INFO.phone1}`} className="hover:text-amber-400">
                  {COLLEGE_INFO.phone1}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`tel:${COLLEGE_INFO.phone2}`} className="hover:text-amber-400">
                  {COLLEGE_INFO.phone2}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`mailto:${COLLEGE_INFO.email}`} className="hover:text-amber-400 break-all">
                  {COLLEGE_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="https://nobelcollege.edu.np" className="hover:text-amber-400">
                  {COLLEGE_INFO.website}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: Location Map Snapshot (Matching image exactly) */}
          <div className="space-y-3">
            <h3 className="text-white text-xs sm:text-sm font-bold uppercase tracking-wider font-display border-b border-slate-700 pb-2 inline-block">
              LOCATION
            </h3>
            <div className="rounded-lg overflow-hidden border border-slate-700 bg-slate-800 shadow-md relative group">
              {/* Stylized Google Map graphic for Bardibas-4 Mahottari */}
              <div className="w-full h-36 bg-slate-100 relative overflow-hidden flex items-center justify-center">
                {/* SVG vector roads & layout of Bardibas intersection */}
                <svg className="w-full h-full object-cover" viewBox="0 0 240 140">
                  {/* Background map grid */}
                  <rect width="240" height="140" fill="#e5e7eb" />
                  <path d="M 0,40 Q 120,60 240,30" stroke="#cbd5e1" strokeWidth="12" fill="none" />
                  <path d="M 60,0 L 90,140" stroke="#f8fafc" strokeWidth="8" fill="none" />
                  <path d="M 0,85 L 240,75" stroke="#fef08a" strokeWidth="10" fill="none" /> {/* East-West Highway */}
                  <path d="M 140,0 L 160,140" stroke="#f8fafc" strokeWidth="7" fill="none" />
                  <path d="M 20,110 L 220,120" stroke="#cbd5e1" strokeWidth="5" fill="none" />
                  
                  {/* Rivers / green zone */}
                  <path d="M 180,0 Q 200,70 230,140" stroke="#93c5fd" strokeWidth="6" fill="none" />
                  <circle cx="150" cy="70" r="14" fill="#86efac" opacity="0.4" />
                  <circle cx="80" cy="50" r="18" fill="#86efac" opacity="0.3" />

                  {/* Bardibas Town label */}
                  <text x="35" y="30" fontSize="8" fill="#475569" fontWeight="bold">Bardibas 4</text>
                  <text x="170" y="105" fontSize="7" fill="#64748b">Hattisar</text>
                  <text x="10" y="100" fontSize="7" fill="#64748b">Gauridanda</text>
                  
                  {/* Nobel Multiple College Location Pin */}
                  <g transform="translate(135, 55)">
                    {/* Pulsing ring */}
                    <circle cx="0" cy="0" r="8" fill="#ef4444" opacity="0.2" className="animate-ping" />
                    {/* Pin Shape */}
                    <path
                      d="M 0,-16 C -6,-16 -10,-11 -10,-5 C -10,2 0,10 0,10 C 0,10 10,2 10,-5 C 10,-11 6,-16 0,-16 Z"
                      fill="#ef4444"
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                    <circle cx="0" cy="-6" r="3.5" fill="#ffffff" />
                  </g>

                  {/* Text Badge for College */}
                  <rect x="110" y="72" width="105" height="15" rx="3" fill="#ffffff" stroke="#ef4444" strokeWidth="0.8" />
                  <text x="115" y="82" fontSize="6.5" fill="#ef4444" fontWeight="bold">Nobel Multiple College</text>
                </svg>

                {/* View on Map Overlay */}
                <a
                  href="https://maps.google.com/?q=Bardibas+Mahottari+Nepal"
                  target="_blank"
                  rel="noreferrer"
                  className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold gap-1.5 backdrop-blur-[1px]"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="px-3 py-2 bg-slate-900 text-[10px] text-slate-400 flex items-center justify-between">
                <span>Bardibas-4, East-West Highway</span>
                <span className="text-amber-400 font-medium">Mahottari</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Copyright & Credit Bar (Matching image bottom bar exactly) */}
      <div className="bg-[#050f1f] border-t border-slate-800/80 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
          <div>
            © 2024 Nobel Multiple College. All Rights Reserved.
          </div>
          <div className="flex items-center gap-1.5">
            <span>Designed &amp; Developed with</span>
            <span className="text-red-500">❤️</span>
            <span>in Nepal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
