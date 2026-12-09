import React, { useState } from 'react';
import {
  Clock,
  GraduationCap,
  Award,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  Briefcase,
  Monitor,
  Sparkles,
  Download,
} from 'lucide-react';
import { PageId } from '../types';
import { PROGRAMS } from '../data/mockData';

interface ProgramsPageProps {
  onNavigate: (page: PageId, programId?: string) => void;
  onOpenApplyModal: (programCode?: string) => void;
}

export const ProgramsPage: React.FC<ProgramsPageProps> = ({
  onNavigate,
  onOpenApplyModal,
}) => {
  const [filter, setFilter] = useState<'all' | 'bachelor' | 'plus2'>('all');

  const filteredPrograms = PROGRAMS.filter((p) => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  return (
    <div className="w-full bg-slate-50 text-slate-800">
      {/* Header Banner */}
      <section className="bg-[#091b36] text-white py-12 sm:py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest font-mono">
              Academic Offerings
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display">
              Our Academic Programs
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Carefully curated professional degrees and foundational streams affiliated with Tribhuvan University (TU) and National Examination Board (NEB).
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs & Content */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Category Filter Tabs */}
          <div className="flex items-center justify-center">
            <div className="bg-slate-200/80 p-1 rounded-xl flex items-center gap-1 text-xs sm:text-sm font-bold">
              <button
                onClick={() => setFilter('all')}
                className={`px-5 py-2 rounded-lg transition-all ${
                  filter === 'all'
                    ? 'bg-[#091b36] text-white shadow-sm'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                All Programs ({PROGRAMS.length})
              </button>
              <button
                onClick={() => setFilter('bachelor')}
                className={`px-5 py-2 rounded-lg transition-all ${
                  filter === 'bachelor'
                    ? 'bg-[#091b36] text-white shadow-sm'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                TU Bachelor Degrees (BBA, BBS, BCA)
              </button>
              <button
                onClick={() => setFilter('plus2')}
                className={`px-5 py-2 rounded-lg transition-all ${
                  filter === 'plus2'
                    ? 'bg-[#091b36] text-white shadow-sm'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                NEB +2 Programs (Sci / Mgmt / Hum)
              </button>
            </div>
          </div>

          {/* Programs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredPrograms.map((program) => (
              <div
                key={program.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Image & Header */}
                  <div className="relative h-56 overflow-hidden bg-slate-100">
                    <img
                      src={program.image}
                      alt={program.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
                    
                    <div className="absolute top-3 right-3">
                      <span className="bg-white/95 text-slate-900 font-bold px-3 py-1 rounded-full text-xs shadow-md">
                        {program.affiliation}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <div className="text-2xl font-black font-display text-amber-400">
                        {program.code}
                      </div>
                      <h3 className="text-base font-bold leading-tight text-white">
                        {program.name}
                      </h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4">
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {program.description}
                    </p>

                    {/* Quick Specs */}
                    <div className="grid grid-cols-2 gap-2 text-xs py-2 border-y border-slate-100">
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>Duration: <strong>{program.duration}</strong></span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <BookOpen className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>System: <strong>{program.totalSemestersOrYears}</strong></span>
                      </div>
                    </div>

                    {/* Key Highlights */}
                    <div className="space-y-1.5 pt-1">
                      <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                        Key Features &amp; Labs:
                      </h4>
                      <ul className="space-y-1 text-xs text-slate-600">
                        {program.features.slice(0, 3).map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="p-6 pt-0 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 mt-2">
                  <button
                    onClick={() => onNavigate('program-detail', program.id)}
                    className="text-xs font-bold text-blue-900 hover:text-amber-600 flex items-center gap-1 transition-colors"
                  >
                    <span>Read Full Curriculum</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onOpenApplyModal(program.code)}
                    className="bg-[#091b36] hover:bg-blue-900 text-white font-bold text-xs px-4 py-2 rounded-lg transition-all"
                  >
                    Apply for {program.code}
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
};
