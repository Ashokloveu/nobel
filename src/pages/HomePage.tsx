import React from 'react';
import {
  Clock,
  GraduationCap,
  Users,
  BookOpen,
  Building,
  Trophy,
  ArrowRight,
  Sparkles,
  Calendar,
  Layers,
  ChevronRight,
  Briefcase,
  Monitor,
  Award,
} from 'lucide-react';
import { PageId, Notice } from '../types';
import { PROGRAMS, NOTICES, EVENTS, GALLERY_ITEMS } from '../data/mockData';

interface HomePageProps {
  onNavigate: (page: PageId, programId?: string) => void;
  onOpenApplyModal: (programCode?: string) => void;
  onOpenNoticeModal: (notice: Notice) => void;
  onOpenLightbox: (index: number) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenApplyModal,
  onOpenNoticeModal,
  onOpenLightbox,
}) => {
  // Top 5 notices matching the screenshot
  const homeNotices = NOTICES.slice(0, 5);
  // Top 4 events matching the screenshot
  const homeEvents = EVENTS.slice(0, 4);
  // Top 5 gallery images matching the screenshot
  const homeGallery = GALLERY_ITEMS.slice(0, 5);

  return (
    <div className="w-full bg-slate-50 text-slate-800">
      
      {/* ========================================================================= */}
      {/* 1. HERO SECTION (EMPOWERING STUDENTS FOR A BETTER FUTURE)                 */}
      {/* ========================================================================= */}
      <section className="relative bg-gradient-to-r from-sky-100 via-sky-50 to-amber-50/40 overflow-hidden border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-6 space-y-6 z-10 text-left">
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#091b36] tracking-tight leading-[1.15] font-display">
                  EMPOWERING <br className="hidden sm:inline" />
                  STUDENTS FOR <br className="hidden sm:inline" />
                  A BETTER FUTURE
                </h1>
                <p className="text-slate-600 text-sm sm:text-base md:text-lg max-w-xl font-normal leading-relaxed pt-1">
                  Quality education, practical learning and career-focused academic opportunities.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  id="hero-apply-btn"
                  onClick={() => onOpenApplyModal()}
                  className="bg-[#091b36] hover:bg-blue-950 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-md shadow-md hover:shadow-lg transition-all active:scale-95 uppercase tracking-wider font-display"
                >
                  APPLY FOR ADMISSION
                </button>
                <button
                  id="hero-explore-btn"
                  onClick={() => onNavigate('programs')}
                  className="bg-white hover:bg-slate-50 text-[#091b36] border border-slate-300 hover:border-slate-400 font-bold text-xs sm:text-sm px-6 py-3 rounded-md shadow-sm transition-all active:scale-95 uppercase tracking-wider font-display"
                >
                  EXPLORE PROGRAMS
                </button>
              </div>
            </div>

            {/* Right Hero Image (Students in navy uniform blazers in front of campus building) */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-200">
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop"
                  alt="Nobel Multiple College Students and Campus"
                  className="w-full h-[320px] sm:h-[400px] lg:h-[440px] object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                
                {/* Floating Badge */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-3.5 py-2 rounded-lg shadow-lg border border-slate-100 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-amber-400 text-slate-950 font-black flex items-center justify-center text-xs">
                    TU
                  </div>
                  <div className="text-left">
                    <span className="block text-[11px] font-bold text-slate-900 leading-tight">Tribhuvan University &amp; NEB</span>
                    <span className="text-[10px] text-slate-500">Center of Academic Excellence</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. OUR PROGRAMS SECTION                                                   */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#091b36] tracking-tight uppercase font-display inline-block relative pb-3">
              OUR PROGRAMS
              {/* Yellow Underline Accent matching image */}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-amber-400 rounded-full"></span>
            </h2>
          </div>

          {/* 4 Cards Grid (BBA, BBS, BCA, +2 Programs) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROGRAMS.map((program) => {
              return (
                <div
                  key={program.id}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  {/* Thumbnail Image Container with Badge */}
                  <div className="relative h-44 overflow-hidden bg-slate-100">
                    <img
                      src={program.image}
                      alt={program.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Program Icon Badge (Overlaid on bottom left of image) */}
                    <div
                      className={`absolute bottom-3 left-3 w-10 h-10 rounded-lg ${program.badgeColor} text-white flex items-center justify-center shadow-lg`}
                    >
                      {program.iconType === 'bba' && <Briefcase className="w-5 h-5" />}
                      {program.iconType === 'bbs' && <BookOpen className="w-5 h-5" />}
                      {program.iconType === 'bca' && <Monitor className="w-5 h-5" />}
                      {program.iconType === 'plus2' && <GraduationCap className="w-5 h-5" />}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <h3 className="text-xl font-extrabold text-[#091b36] font-display">
                        {program.code}
                      </h3>
                      <p className="text-xs text-slate-600 font-medium line-clamp-2 min-h-[32px]">
                        {program.name}
                      </p>
                    </div>

                    {/* Meta Row: Duration & Affiliation */}
                    <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                      <div className="flex items-center gap-1.5 font-medium">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{program.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-medium">
                        <Award className="w-3.5 h-3.5 text-slate-400" />
                        <span>{program.affiliation}</span>
                      </div>
                    </div>

                    {/* View Details Link */}
                    <button
                      onClick={() => onNavigate('program-detail', program.id)}
                      className="text-xs font-bold text-blue-900 group-hover:text-amber-600 flex items-center gap-1.5 transition-colors pt-1"
                    >
                      <span>VIEW DETAILS</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Button: VIEW ALL PROGRAMS */}
          <div className="text-center mt-10">
            <button
              onClick={() => onNavigate('programs')}
              className="bg-[#091b36] hover:bg-blue-950 text-white font-bold text-xs sm:text-sm px-7 py-3 rounded-md shadow transition-all active:scale-95 uppercase tracking-wider font-display"
            >
              VIEW ALL PROGRAMS
            </button>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. TWO-COLUMN: LATEST NOTICES & UPCOMING EVENTS                            */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-16 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">

            {/* LEFT COLUMN: LATEST NOTICES */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h3 className="text-lg sm:text-xl font-extrabold text-[#091b36] uppercase font-display tracking-tight">
                  LATEST NOTICES
                </h3>
                <button
                  onClick={() => onNavigate('notices')}
                  className="text-xs font-bold text-blue-900 hover:text-amber-600 flex items-center gap-1 transition-colors"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Notices List */}
              <div className="space-y-3.5">
                {homeNotices.map((notice) => (
                  <div
                    key={notice.id}
                    onClick={() => onOpenNoticeModal(notice)}
                    className="bg-white rounded-lg border border-slate-200 p-3.5 sm:p-4 hover:shadow-md transition-all cursor-pointer flex items-start gap-4 group"
                  >
                    {/* Date Box */}
                    <div className="w-14 h-16 rounded border border-slate-200 bg-slate-50 shrink-0 flex flex-col items-center justify-center text-center p-1 group-hover:border-blue-900 transition-colors">
                      <span className="text-lg font-black text-slate-800 leading-none font-display">
                        {notice.day}
                      </span>
                      <span className="text-[10px] font-bold text-slate-600 tracking-wider">
                        {notice.month}
                      </span>
                      <span className="text-[9px] text-slate-400 leading-none">
                        {notice.year}
                      </span>
                    </div>

                    {/* Notice Title & Description */}
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-900 transition-colors leading-snug">
                          {notice.title}
                        </h4>
                        {notice.isNew && (
                          <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0">
                            New
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {notice.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN: UPCOMING EVENTS */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h3 className="text-lg sm:text-xl font-extrabold text-[#091b36] uppercase font-display tracking-tight">
                  UPCOMING EVENTS
                </h3>
                <button
                  onClick={() => onNavigate('events')}
                  className="text-xs font-bold text-blue-900 hover:text-amber-600 flex items-center gap-1 transition-colors"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Events List */}
              <div className="space-y-3.5">
                {homeEvents.map((event, idx) => (
                  <div
                    key={event.id}
                    onClick={() => onNavigate('events')}
                    className="bg-white rounded-lg border border-slate-200 p-3.5 sm:p-4 hover:shadow-md transition-all cursor-pointer flex items-start gap-4 group"
                  >
                    {/* Orange Date Box (Matching screenshot border styling) */}
                    <div
                      className={`w-14 h-16 rounded border ${
                        idx === 0
                          ? 'border-orange-500 bg-orange-50/50'
                          : 'border-orange-400/80 bg-orange-50/30'
                      } shrink-0 flex flex-col items-center justify-center text-center p-1 group-hover:border-orange-600 transition-colors`}
                    >
                      <span className="text-lg font-black text-orange-600 leading-none font-display">
                        {event.day}
                      </span>
                      <span className="text-[10px] font-bold text-orange-700 tracking-wider">
                        {event.month}
                      </span>
                      <span className="text-[9px] text-orange-500 leading-none">
                        {event.year}
                      </span>
                    </div>

                    {/* Event Details */}
                    <div className="flex-1 space-y-1">
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-900 transition-colors leading-snug">
                        {event.title}
                      </h4>
                      <p className="text-xs text-slate-500 line-clamp-1 leading-relaxed">
                        {event.description}
                      </p>
                      <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium pt-0.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{event.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. KEY STATS BAR (Dark Navy Banner with Gold Icons)                       */}
      {/* ========================================================================= */}
      <section className="bg-[#091b36] py-10 sm:py-12 text-white border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8 text-center">
            
            {/* Stat 1: 1250+ Students */}
            <div className="space-y-2 flex flex-col items-center">
              <div className="text-amber-400">
                <GraduationCap className="w-9 h-9" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-white">
                1250+
              </div>
              <div className="text-xs text-slate-300 font-medium">
                Students
              </div>
            </div>

            {/* Stat 2: 35+ Qualified Faculty */}
            <div className="space-y-2 flex flex-col items-center">
              <div className="text-amber-400">
                <Users className="w-9 h-9" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-white">
                35+
              </div>
              <div className="text-xs text-slate-300 font-medium">
                Qualified Faculty
              </div>
            </div>

            {/* Stat 3: 8+ Programs */}
            <div className="space-y-2 flex flex-col items-center">
              <div className="text-amber-400">
                <BookOpen className="w-9 h-9" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-white">
                8+
              </div>
              <div className="text-xs text-slate-300 font-medium">
                Programs
              </div>
            </div>

            {/* Stat 4: 20+ Years of Excellence */}
            <div className="space-y-2 flex flex-col items-center">
              <div className="text-amber-400">
                <Building className="w-9 h-9" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-white">
                20+
              </div>
              <div className="text-xs text-slate-300 font-medium">
                Years of Excellence
              </div>
            </div>

            {/* Stat 5: 100% Commitment */}
            <div className="space-y-2 flex flex-col items-center col-span-2 md:col-span-1">
              <div className="text-amber-400">
                <Trophy className="w-9 h-9" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-white">
                100%
              </div>
              <div className="text-xs text-slate-300 font-medium">
                Commitment
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. ABOUT NOBEL MULTIPLE COLLEGE SECTION                                  */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Image: College Building with Red Signage & Gardens */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop"
                  alt="Nobel Multiple College Campus Infrastructure"
                  className="w-full h-[320px] sm:h-[380px] object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/70 to-transparent p-4 text-white">
                  <span className="text-xs font-bold text-amber-400">Bardibas-4, Mahottari</span>
                  <p className="text-xs text-slate-200">Main Administrative &amp; Academic Complex</p>
                </div>
              </div>
            </div>

            {/* Right Text Block matching image copy verbatim */}
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#091b36] uppercase font-display tracking-tight">
                ABOUT NOBEL MULTIPLE COLLEGE
              </h2>

              <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                <p>
                  Established with a vision to provide quality education to the students of Mahottari and surrounding regions, Nobel Multiple College has been a center of academic excellence, discipline and holistic development.
                </p>
                <p>
                  We offer a range of programs in Management, Computer Application, Science, Humanities and Education under Tribhuvan University (TU) and National Examination Board (NEB).
                </p>
              </div>

              {/* READ MORE ABOUT US Button */}
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('about')}
                  className="bg-[#091b36] hover:bg-blue-950 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-md shadow transition-all active:scale-95 uppercase tracking-wider font-display"
                >
                  READ MORE ABOUT US
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. GALLERY SECTION                                                        */}
      {/* ========================================================================= */}
      <section className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          
          {/* Gallery Header */}
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-lg sm:text-xl font-extrabold text-[#091b36] uppercase font-display tracking-tight">
              GALLERY
            </h3>
            <button
              onClick={() => onNavigate('gallery')}
              className="text-xs font-bold text-blue-900 hover:text-amber-600 flex items-center gap-1 transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 5 Thumbnail Cards Grid matching image */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {homeGallery.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => onOpenLightbox(idx)}
                className="group relative rounded-lg overflow-hidden bg-slate-200 aspect-[4/3] cursor-pointer shadow-sm hover:shadow-md border border-slate-200 transition-all"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2 text-center">
                  <span className="text-[11px] font-bold text-white leading-tight">
                    {item.title}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. CALL TO ACTION BANNER                                                  */}
      {/* ========================================================================= */}
      <section className="bg-[#091b36] py-10 sm:py-12 text-white border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="space-y-1.5">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold uppercase tracking-tight font-display text-white">
                START YOUR ACADEMIC JOURNEY WITH US
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 font-normal">
                Admission open for BBA, BBS, BCA and +2 Programs.
              </p>
            </div>

            <button
              id="cta-apply-now-btn"
              onClick={() => onOpenApplyModal()}
              className="bg-amber-400 hover:bg-amber-500 active:scale-95 text-slate-950 font-bold px-8 py-3 rounded-md text-xs sm:text-sm uppercase tracking-wider font-display shadow-lg transition-all shrink-0"
            >
              APPLY NOW
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
