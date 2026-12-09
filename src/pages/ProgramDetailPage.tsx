import React, { useState } from 'react';
import {
  Clock,
  GraduationCap,
  Award,
  BookOpen,
  CheckCircle2,
  Briefcase,
  Download,
  Sparkles,
  ArrowLeft,
  DollarSign,
  HelpCircle,
} from 'lucide-react';
import { PageId } from '../types';
import { PROGRAMS } from '../data/mockData';

interface ProgramDetailPageProps {
  programId: string;
  onNavigate: (page: PageId, programId?: string) => void;
  onOpenApplyModal: (programCode?: string) => void;
}

export const ProgramDetailPage: React.FC<ProgramDetailPageProps> = ({
  programId,
  onNavigate,
  onOpenApplyModal,
}) => {
  const [downloaded, setDownloaded] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'curriculum' | 'eligibility' | 'career' | 'fees'>('overview');

  const program = PROGRAMS.find((p) => p.id === programId) || PROGRAMS[0];

  const handleDownloadSyllabus = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="w-full bg-slate-50 text-slate-800">
      {/* Header Banner */}
      <section className="bg-[#091b36] text-white py-12 sm:py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <button
            onClick={() => onNavigate('programs')}
            className="text-xs text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Programs</span>
          </button>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="bg-amber-400 text-slate-950 font-black px-2.5 py-0.5 rounded text-xs">
                  {program.affiliation}
                </span>
                <span className="text-xs text-slate-300 font-mono">{program.faculty}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold font-display">
                {program.name} ({program.code})
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                {program.duration} &bull; {program.totalSemestersOrYears} {program.totalCredits ? `• ${program.totalCredits} Credit Hours` : ''}
              </p>
            </div>

            <button
              onClick={() => onOpenApplyModal(program.code)}
              className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold px-6 py-3 rounded-lg text-xs sm:text-sm uppercase tracking-wider font-display shadow-lg shrink-0 self-start md:self-auto"
            >
              Apply for {program.code}
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Area with Navigation Tabs */}
      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Tabs Bar */}
          <div className="border-b border-slate-200 bg-white rounded-t-xl px-4 flex overflow-x-auto no-scrollbar gap-2 text-xs sm:text-sm font-bold">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-3.5 px-4 border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'overview'
                  ? 'border-blue-900 text-blue-950 font-black'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Program Overview
            </button>
            <button
              onClick={() => setActiveTab('curriculum')}
              className={`py-3.5 px-4 border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'curriculum'
                  ? 'border-blue-900 text-blue-950 font-black'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Course Curriculum
            </button>
            <button
              onClick={() => setActiveTab('eligibility')}
              className={`py-3.5 px-4 border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'eligibility'
                  ? 'border-blue-900 text-blue-950 font-black'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Eligibility &amp; Admission
            </button>
            <button
              onClick={() => setActiveTab('career')}
              className={`py-3.5 px-4 border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'career'
                  ? 'border-blue-900 text-blue-950 font-black'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Career Prospects
            </button>
            <button
              onClick={() => setActiveTab('fees')}
              className={`py-3.5 px-4 border-b-2 transition-all whitespace-nowrap ${
                activeTab === 'fees'
                  ? 'border-blue-900 text-blue-950 font-black'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              Fee Structure &amp; Scholarships
            </button>
          </div>

          {/* Tab Panes */}
          <div className="bg-white rounded-b-xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 font-display mb-2">
                    About the {program.name} ({program.code}) Program
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {program.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                      Distinguished Highlights:
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                      {program.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                      Program Syllabus &amp; Docs
                    </h4>
                    <p className="text-xs text-slate-600">
                      Download the official Tribhuvan University / NEB syllabus, marks distribution, and lab journal guidelines for {program.code}.
                    </p>
                    <button
                      onClick={handleDownloadSyllabus}
                      className="bg-blue-900 hover:bg-blue-950 text-white font-bold px-4 py-2.5 rounded-lg text-xs flex items-center gap-2 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>{downloaded ? 'Syllabus Downloaded (PDF)!' : `Download ${program.code} Full Syllabus`}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'curriculum' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 font-display mb-2">
                    Semester-wise &amp; Annual Course Structure
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Syllabus is governed by the Academic Council of {program.affiliation}.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {program.curriculum.map((sem, idx) => (
                    <div key={idx} className="bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-2">
                      <div className="font-bold text-blue-950 text-sm border-b border-slate-200 pb-1.5 flex items-center justify-between">
                        <span>{sem.period}</span>
                        <span className="text-[10px] bg-blue-100 text-blue-900 px-1.5 py-0.5 rounded font-mono">
                          {sem.courses.length} Papers
                        </span>
                      </div>
                      <ul className="space-y-1 text-xs text-slate-700">
                        {sem.courses.map((course, cIdx) => (
                          <li key={cIdx} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                            <span>{course}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'eligibility' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 font-display mb-2">
                    Eligibility Criteria &amp; Admission Procedure
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Candidates must meet the following minimum academic thresholds:
                  </p>
                </div>

                <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-5 space-y-3">
                  <h4 className="font-bold text-slate-900 text-sm">Academic Minimum Requirements:</h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    {program.eligibility.map((crit, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>{crit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    onClick={() => onOpenApplyModal(program.code)}
                    className="bg-[#091b36] hover:bg-blue-900 text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-lg shadow"
                  >
                    Start Online Application Form
                  </button>
                  <button
                    onClick={() => onNavigate('contact')}
                    className="border border-slate-300 hover:bg-slate-100 text-slate-800 font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg"
                  >
                    Contact Admissions Desk
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'career' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 font-display mb-2">
                    Career Opportunities &amp; Placements
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Graduates from {program.name} at Nobel Multiple College enjoy high placement rates in corporate, government, banking, and international tech sectors.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {program.careerProspects.map((career, idx) => (
                    <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-900 flex items-center justify-center shrink-0">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{career}</h4>
                        <span className="text-[11px] text-slate-500">High Demand Sector</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'fees' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 font-display mb-2">
                    Fee Structure &amp; Scholarship Schemes
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Transparent and affordable fee schedule for academic session 2081/082:
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-center space-y-1">
                    <span className="text-xs text-slate-500 font-bold uppercase">Admission Fee</span>
                    <div className="text-lg font-bold text-blue-950">{program.feeStructureSummary.admissionFee}</div>
                    <span className="text-[10px] text-slate-400">One time upon enrollment</span>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-center space-y-1">
                    <span className="text-xs text-slate-500 font-bold uppercase">Tuition / Term Fee</span>
                    <div className="text-lg font-bold text-blue-950">{program.feeStructureSummary.semesterOrAnnualFee}</div>
                    <span className="text-[10px] text-slate-400">Installment facility available</span>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-center space-y-1">
                    <span className="text-xs text-slate-500 font-bold uppercase">Exam / Board Fee</span>
                    <div className="text-lg font-bold text-blue-950">{program.feeStructureSummary.examFee}</div>
                    <span className="text-[10px] text-slate-400">Standard TU / NEB fee</span>
                  </div>
                </div>

                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs sm:text-sm text-emerald-950 space-y-1">
                  <h4 className="font-bold text-emerald-900">Merit &amp; Quota Scholarships Available</h4>
                  <p>
                    Up to 100% tuition waivers for entrance toppers, SEE / Board high rankers, and reserved quota for marginalized, Dalit, and female applicants.
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>
      </section>
    </div>
  );
};
