import React, { useState, useEffect, useRef } from 'react';
import { Phone, Mail, MapPin, Search, Menu, X, ChevronDown, GraduationCap, BookOpen, Award, Sparkles } from 'lucide-react';
import { Logo } from './Logo';
import { PageId } from '../types';
import { COLLEGE_INFO } from '../data/mockData';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, programId?: string) => void;
  onOpenApplyModal: () => void;
  onOpenSearchModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenApplyModal,
  onOpenSearchModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [academicDropdownOpen, setAcademicDropdownOpen] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [admissionDropdownOpen, setAdmissionDropdownOpen] = useState(false);
  const [newsDropdownOpen, setNewsDropdownOpen] = useState(false);

  const academicRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const admissionRef = useRef<HTMLDivElement>(null);
  const newsRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (academicRef.current && !academicRef.current.contains(event.target as Node)) {
        setAcademicDropdownOpen(false);
      }
      if (aboutRef.current && !aboutRef.current.contains(event.target as Node)) {
        setAboutDropdownOpen(false);
      }
      if (admissionRef.current && !admissionRef.current.contains(event.target as Node)) {
        setAdmissionDropdownOpen(false);
      }
      if (newsRef.current && !newsRef.current.contains(event.target as Node)) {
        setNewsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (page: PageId, programId?: string) => {
    onNavigate(page, programId);
    setMobileMenuOpen(false);
    setAcademicDropdownOpen(false);
    setAboutDropdownOpen(false);
    setAdmissionDropdownOpen(false);
    setNewsDropdownOpen(false);
  };

  return (
    <header className="w-full select-none shadow-sm z-40 relative">
      {/* 1. TOP BAR (Clean White / Light Slate) */}
      <div className="bg-white border-b border-slate-100 py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo & Campus Identity */}
          <div className="flex items-center justify-between w-full md:w-auto">
            <Logo onClick={() => handleNavClick('home')} />
            
            {/* Mobile Actions: Search & Menu Toggle */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={onOpenSearchModal}
                className="p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Contact Details & Apply Button (Desktop View matching image exactly) */}
          <div className="hidden md:flex items-center gap-6 lg:gap-7 text-xs lg:text-sm">
            {/* Phone */}
            <a
              href={`tel:${COLLEGE_INFO.phone1}`}
              className="flex items-center gap-2 text-slate-700 hover:text-blue-900 font-medium transition-colors"
            >
              <span className="text-amber-500 font-bold">
                <Phone className="w-4 h-4" />
              </span>
              <span>{COLLEGE_INFO.phone1}</span>
            </a>

            {/* Email */}
            <a
              href={`mailto:${COLLEGE_INFO.email}`}
              className="flex items-center gap-2 text-slate-700 hover:text-blue-900 font-medium transition-colors"
            >
              <span className="text-amber-500 font-bold">
                <Mail className="w-4 h-4" />
              </span>
              <span>{COLLEGE_INFO.email}</span>
            </a>

            {/* Location */}
            <div className="flex items-center gap-2 text-slate-700 font-medium">
              <span className="text-amber-500 font-bold">
                <MapPin className="w-4 h-4" />
              </span>
              <span>{COLLEGE_INFO.location}</span>
            </div>

            {/* Apply for Admission Button (Yellow pill button from screenshot) */}
            <button
              id="header-apply-btn"
              onClick={onOpenApplyModal}
              className="bg-amber-400 hover:bg-amber-500 active:scale-95 text-slate-950 font-bold px-4 lg:px-5 py-2.5 rounded-md text-xs lg:text-sm tracking-wide shadow-sm transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-slate-900" />
              <span>Apply for Admission</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION BAR (Deep Navy Blue #091b36 matching the screenshot) */}
      <nav className="bg-[#091b36] text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12 text-xs lg:text-sm font-semibold tracking-wider uppercase">
            
            {/* Nav Items List */}
            <div className="hidden md:flex items-center space-x-1 lg:space-x-3 h-full">
              {/* HOME */}
              <button
                onClick={() => handleNavClick('home')}
                className={`px-3 py-3.5 transition-colors relative flex items-center ${
                  currentPage === 'home'
                    ? 'text-amber-400 font-bold after:content-[\'\'] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-1 after:bg-amber-400'
                    : 'text-slate-100 hover:text-amber-300'
                }`}
              >
                HOME
              </button>

              {/* ABOUT US ▾ */}
              <div className="relative h-full flex items-center" ref={aboutRef}>
                <button
                  onClick={() => setAboutDropdownOpen(!aboutDropdownOpen)}
                  onMouseEnter={() => setAboutDropdownOpen(true)}
                  className={`px-3 py-3.5 transition-colors flex items-center gap-1 ${
                    currentPage === 'about'
                      ? 'text-amber-400 font-bold'
                      : 'text-slate-100 hover:text-amber-300'
                  }`}
                >
                  <span>ABOUT US</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-80" />
                </button>

                {aboutDropdownOpen && (
                  <div
                    onMouseLeave={() => setAboutDropdownOpen(false)}
                    className="absolute top-full left-0 w-56 bg-white text-slate-800 rounded-b-md shadow-xl py-2 z-50 normal-case border-t-2 border-amber-400 animate-in fade-in slide-in-from-top-1"
                  >
                    <button
                      onClick={() => handleNavClick('about')}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-slate-100 font-medium text-slate-700 hover:text-blue-900"
                    >
                      College Overview & History
                    </button>
                    <button
                      onClick={() => handleNavClick('about')}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-slate-100 font-medium text-slate-700 hover:text-blue-900"
                    >
                      Message from Campus Chief
                    </button>
                    <button
                      onClick={() => handleNavClick('about')}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-slate-100 font-medium text-slate-700 hover:text-blue-900"
                    >
                      Vision, Mission & Goals
                    </button>
                    <button
                      onClick={() => handleNavClick('about')}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-slate-100 font-medium text-slate-700 hover:text-blue-900"
                    >
                      Affiliations & Governance
                    </button>
                    <button
                      onClick={() => handleNavClick('about')}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-slate-100 font-medium text-slate-700 hover:text-blue-900"
                    >
                      Campus Facilities & Infrastructure
                    </button>
                  </div>
                )}
              </div>

              {/* ACADEMIC ▾ */}
              <div className="relative h-full flex items-center" ref={academicRef}>
                <button
                  onClick={() => setAcademicDropdownOpen(!academicDropdownOpen)}
                  onMouseEnter={() => setAcademicDropdownOpen(true)}
                  className={`px-3 py-3.5 transition-colors flex items-center gap-1 ${
                    currentPage === 'programs' || currentPage === 'program-detail'
                      ? 'text-amber-400 font-bold'
                      : 'text-slate-100 hover:text-amber-300'
                  }`}
                >
                  <span>ACADEMIC</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-80" />
                </button>

                {academicDropdownOpen && (
                  <div
                    onMouseLeave={() => setAcademicDropdownOpen(false)}
                    className="absolute top-full left-0 w-64 bg-white text-slate-800 rounded-b-md shadow-xl py-2 z-50 normal-case border-t-2 border-amber-400"
                  >
                    <button
                      onClick={() => handleNavClick('programs')}
                      className="w-full text-left px-4 py-2 text-xs font-bold text-blue-950 border-b border-slate-100 hover:bg-slate-50 flex items-center justify-between"
                    >
                      <span>Explore All Programs</span>
                      <span className="text-[10px] bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded font-mono">TU / NEB</span>
                    </button>
                    <button
                      onClick={() => handleNavClick('program-detail', 'bba')}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-blue-50 hover:text-blue-900 flex items-center gap-2"
                    >
                      <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                      <span>BBA (Bachelor of Business Admin)</span>
                    </button>
                    <button
                      onClick={() => handleNavClick('program-detail', 'bbs')}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-emerald-50 hover:text-emerald-900 flex items-center gap-2"
                    >
                      <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                      <span>BBS (Bachelor of Business Studies)</span>
                    </button>
                    <button
                      onClick={() => handleNavClick('program-detail', 'bca')}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-purple-50 hover:text-purple-900 flex items-center gap-2"
                    >
                      <span className="w-2 h-2 rounded-full bg-purple-600"></span>
                      <span>BCA (Bachelor of Computer App)</span>
                    </button>
                    <button
                      onClick={() => handleNavClick('program-detail', 'plus2-programs')}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-amber-50 hover:text-amber-900 flex items-center gap-2"
                    >
                      <span className="w-2 h-2 rounded-full bg-amber-600"></span>
                      <span>+2 Programs (Science / Mgmt / Hum)</span>
                    </button>
                  </div>
                )}
              </div>

              {/* ADMISSION ▾ */}
              <div className="relative h-full flex items-center" ref={admissionRef}>
                <button
                  onClick={() => setAdmissionDropdownOpen(!admissionDropdownOpen)}
                  onMouseEnter={() => setAdmissionDropdownOpen(true)}
                  className={`px-3 py-3.5 transition-colors flex items-center gap-1 ${
                    currentPage === 'admission'
                      ? 'text-amber-400 font-bold'
                      : 'text-slate-100 hover:text-amber-300'
                  }`}
                >
                  <span>ADMISSION</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-80" />
                </button>

                {admissionDropdownOpen && (
                  <div
                    onMouseLeave={() => setAdmissionDropdownOpen(false)}
                    className="absolute top-full left-0 w-60 bg-white text-slate-800 rounded-b-md shadow-xl py-2 z-50 normal-case border-t-2 border-amber-400"
                  >
                    <button
                      onClick={() => handleNavClick('admission')}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-slate-100 font-medium text-slate-700 hover:text-blue-900"
                    >
                      Admission Guidelines & Criteria
                    </button>
                    <button
                      onClick={onOpenApplyModal}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-amber-50 font-bold text-amber-900 flex items-center justify-between"
                    >
                      <span>Online Application Form</span>
                      <span className="text-[10px] bg-amber-200 text-amber-900 px-1 rounded">Open</span>
                    </button>
                    <button
                      onClick={() => handleNavClick('admission')}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-slate-100 font-medium text-slate-700 hover:text-blue-900"
                    >
                      Scholarships & Financial Aid
                    </button>
                    <button
                      onClick={() => handleNavClick('admission')}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-slate-100 font-medium text-slate-700 hover:text-blue-900"
                    >
                      Fee Structure 2081/082
                    </button>
                  </div>
                )}
              </div>

              {/* FACULTY */}
              <button
                onClick={() => handleNavClick('faculty')}
                className={`px-3 py-3.5 transition-colors ${
                  currentPage === 'faculty'
                    ? 'text-amber-400 font-bold'
                    : 'text-slate-100 hover:text-amber-300'
                }`}
              >
                FACULTY
              </button>

              {/* NOTICES */}
              <button
                onClick={() => handleNavClick('notices')}
                className={`px-3 py-3.5 transition-colors relative ${
                  currentPage === 'notices'
                    ? 'text-amber-400 font-bold'
                    : 'text-slate-100 hover:text-amber-300'
                }`}
              >
                <span>NOTICES</span>
                <span className="absolute -top-1 right-0 w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
              </button>

              {/* NEWS & EVENTS ▾ */}
              <div className="relative h-full flex items-center" ref={newsRef}>
                <button
                  onClick={() => setNewsDropdownOpen(!newsDropdownOpen)}
                  onMouseEnter={() => setNewsDropdownOpen(true)}
                  className={`px-3 py-3.5 transition-colors flex items-center gap-1 ${
                    currentPage === 'events'
                      ? 'text-amber-400 font-bold'
                      : 'text-slate-100 hover:text-amber-300'
                  }`}
                >
                  <span>NEWS & EVENTS</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-80" />
                </button>

                {newsDropdownOpen && (
                  <div
                    onMouseLeave={() => setNewsDropdownOpen(false)}
                    className="absolute top-full left-0 w-52 bg-white text-slate-800 rounded-b-md shadow-xl py-2 z-50 normal-case border-t-2 border-amber-400"
                  >
                    <button
                      onClick={() => handleNavClick('events')}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-slate-100 font-medium text-slate-700 hover:text-blue-900"
                    >
                      Upcoming Events
                    </button>
                    <button
                      onClick={() => handleNavClick('events')}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-slate-100 font-medium text-slate-700 hover:text-blue-900"
                    >
                      Past Event Highlights
                    </button>
                    <button
                      onClick={() => handleNavClick('gallery')}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-slate-100 font-medium text-slate-700 hover:text-blue-900"
                    >
                      Campus Photo Gallery
                    </button>
                  </div>
                )}
              </div>

              {/* GALLERY */}
              <button
                onClick={() => handleNavClick('gallery')}
                className={`px-3 py-3.5 transition-colors ${
                  currentPage === 'gallery'
                    ? 'text-amber-400 font-bold'
                    : 'text-slate-100 hover:text-amber-300'
                }`}
              >
                GALLERY
              </button>

              {/* DOWNLOADS */}
              <button
                onClick={() => handleNavClick('downloads')}
                className={`px-3 py-3.5 transition-colors ${
                  currentPage === 'downloads'
                    ? 'text-amber-400 font-bold'
                    : 'text-slate-100 hover:text-amber-300'
                }`}
              >
                DOWNLOADS
              </button>

              {/* CONTACT */}
              <button
                onClick={() => handleNavClick('contact')}
                className={`px-3 py-3.5 transition-colors ${
                  currentPage === 'contact'
                    ? 'text-amber-400 font-bold'
                    : 'text-slate-100 hover:text-amber-300'
                }`}
              >
                CONTACT
              </button>
            </div>

            {/* SEARCH ICON BUTTON (Desktop) */}
            <div className="hidden md:flex items-center">
              <button
                onClick={onOpenSearchModal}
                className="p-2 text-slate-300 hover:text-amber-400 hover:bg-slate-800/60 rounded-full transition-colors flex items-center gap-1.5"
                title="Search notices, programs, downloads (Ctrl+K)"
                aria-label="Search college portal"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Current Page Indicator & Quick Search */}
            <div className="flex md:hidden items-center justify-between w-full">
              <span className="text-xs font-bold text-amber-400 capitalize tracking-normal">
                {currentPage.replace('-', ' ')}
              </span>
              <button
                onClick={onOpenApplyModal}
                className="text-[11px] bg-amber-400 text-slate-950 font-bold px-3 py-1 rounded"
              >
                Apply Online
              </button>
            </div>

          </div>
        </div>

        {/* 3. MOBILE SLIDE-DOWN DRAWER */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#07152b] border-t border-slate-700 px-4 pt-2 pb-6 space-y-1 text-sm font-medium tracking-normal animate-in slide-in-from-top duration-200">
            <button
              onClick={() => handleNavClick('home')}
              className="w-full text-left py-2 px-3 rounded hover:bg-slate-800 text-slate-100 hover:text-amber-400 flex items-center justify-between"
            >
              <span>HOME</span>
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className="w-full text-left py-2 px-3 rounded hover:bg-slate-800 text-slate-100 hover:text-amber-400 flex items-center justify-between"
            >
              <span>ABOUT US</span>
            </button>
            <button
              onClick={() => handleNavClick('programs')}
              className="w-full text-left py-2 px-3 rounded hover:bg-slate-800 text-slate-100 hover:text-amber-400 flex items-center justify-between"
            >
              <span>ACADEMIC PROGRAMS</span>
            </button>
            <button
              onClick={() => handleNavClick('admission')}
              className="w-full text-left py-2 px-3 rounded hover:bg-slate-800 text-slate-100 hover:text-amber-400 flex items-center justify-between"
            >
              <span>ADMISSION & SCHOLARSHIPS</span>
            </button>
            <button
              onClick={() => handleNavClick('faculty')}
              className="w-full text-left py-2 px-3 rounded hover:bg-slate-800 text-slate-100 hover:text-amber-400 flex items-center justify-between"
            >
              <span>FACULTY & STAFF</span>
            </button>
            <button
              onClick={() => handleNavClick('notices')}
              className="w-full text-left py-2 px-3 rounded hover:bg-slate-800 text-slate-100 hover:text-amber-400 flex items-center justify-between"
            >
              <span>NOTICES & ROUTINES</span>
            </button>
            <button
              onClick={() => handleNavClick('events')}
              className="w-full text-left py-2 px-3 rounded hover:bg-slate-800 text-slate-100 hover:text-amber-400 flex items-center justify-between"
            >
              <span>NEWS & EVENTS</span>
            </button>
            <button
              onClick={() => handleNavClick('gallery')}
              className="w-full text-left py-2 px-3 rounded hover:bg-slate-800 text-slate-100 hover:text-amber-400 flex items-center justify-between"
            >
              <span>GALLERY</span>
            </button>
            <button
              onClick={() => handleNavClick('downloads')}
              className="w-full text-left py-2 px-3 rounded hover:bg-slate-800 text-slate-100 hover:text-amber-400 flex items-center justify-between"
            >
              <span>DOWNLOADS</span>
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full text-left py-2 px-3 rounded hover:bg-slate-800 text-slate-100 hover:text-amber-400 flex items-center justify-between"
            >
              <span>CONTACT US</span>
            </button>

            {/* Mobile Contact Quick Links */}
            <div className="pt-4 mt-4 border-t border-slate-800 space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>{COLLEGE_INFO.phone1} / {COLLEGE_INFO.phone2}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                <span>{COLLEGE_INFO.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>{COLLEGE_INFO.location}</span>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
