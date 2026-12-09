import React, { useState } from 'react';
import {
  Sparkles,
  Award,
  CheckCircle2,
  FileText,
  Calendar,
  DollarSign,
  HelpCircle,
  ArrowRight,
  Download,
  AlertCircle,
} from 'lucide-react';
import { PageId } from '../types';
import { FAQS } from '../data/mockData';

interface AdmissionPageProps {
  onNavigate: (page: PageId, programId?: string) => void;
  onOpenApplyModal: (programCode?: string) => void;
}

export const AdmissionPage: React.FC<AdmissionPageProps> = ({
  onNavigate,
  onOpenApplyModal,
}) => {
  const [downloadedForm, setDownloadedForm] = useState(false);

  const handleDownloadForm = () => {
    setDownloadedForm(true);
    setTimeout(() => setDownloadedForm(false), 3000);
  };

  return (
    <div className="w-full bg-slate-50 text-slate-800">
      {/* Header Banner */}
      <section className="bg-[#091b36] text-white py-12 sm:py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest font-mono">
              Admissions 2081/082
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display">
              Admission &amp; Scholarships
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Step into a transformative learning experience. Explore our eligibility requirements, transparent fee structures, and merit-based financial aid.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Action CTA Banner */}
      <section className="py-8 bg-amber-400 text-slate-950 font-sans shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-0.5 text-center md:text-left">
            <h3 className="text-lg font-black font-display uppercase tracking-wide">
              Online Admissions Open for Session 2081/082
            </h3>
            <p className="text-xs text-slate-900 font-medium">
              Limited scholarship seats available for BBA, BBS, BCA, and +2 Programs.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenApplyModal()}
              className="bg-[#091b36] hover:bg-blue-950 text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-lg shadow uppercase tracking-wider"
            >
              Apply Online Now
            </button>
            <button
              onClick={handleDownloadForm}
              className="bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-lg border border-slate-300 flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              <span>{downloadedForm ? 'Form Saved!' : 'Download Form (PDF)'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4-Step Admission Procedure */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-1">
            <span className="text-amber-600 text-xs font-bold uppercase tracking-widest font-mono">
              Simple &amp; Transparent
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#091b36] font-display">
              Admission Process in 4 Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Application Submission',
                desc: 'Fill out the online application or submit the hard-copy form at the college admissions office in Bardibas with academic transcripts.',
              },
              {
                step: '02',
                title: 'Entrance Test / CMAT',
                desc: 'Appear in the Tribhuvan University CMAT (for BBA/BCA) or Nobel +2 Entrance Aptitude Assessment.',
              },
              {
                step: '03',
                title: 'Interview & Counseling',
                desc: 'Attend personal interview session with department heads accompanied by parent / guardian for career counseling.',
              },
              {
                step: '04',
                title: 'Enrollment & ID Card',
                desc: 'Pay the semester/annual admission fee, confirm scholarship quota, and receive official student ID and orientation kit.',
              },
            ].map((st, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-6 relative space-y-3 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-[#091b36] text-amber-400 font-extrabold flex items-center justify-center text-lg font-mono">
                  {st.step}
                </div>
                <h3 className="font-bold text-slate-900 text-base font-display">{st.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scholarship Matrix */}
      <section className="py-14 sm:py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-1">
            <span className="text-amber-600 text-xs font-bold uppercase tracking-widest font-mono">
              Empowerment &amp; Inclusion
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#091b36] font-display">
              Scholarship Policies &amp; Categories
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Nobel Multiple College guarantees that no deserving student is deprived of education due to financial distress.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-3 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-900 flex items-center justify-center font-bold">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 font-display">Merit &amp; Board Toppers</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                100% and 50% tuition fee waivers for SEE / +2 Board Rankers, District Toppers, and CMAT 85+ percentile achievers throughout the semester.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-3 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-900 flex items-center justify-center font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 font-display">Inclusivity &amp; Madhesi Quota</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dedicated scholarship quotas for Dalit, Janajati, Madhesi, minority communities, and underprivileged female students from rural Mahottari.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-3 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-900 flex items-center justify-center font-bold">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 font-display">Sports &amp; Extracurricular</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Special financial awards for district, provincial, and national medalists in cricket, football, athletics, and cultural arts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Required Documents Checklist */}
      <section className="py-14 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
            <h3 className="text-lg font-bold text-slate-900 font-display mb-4">
              Documents Required for Admission Verification
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs text-slate-700">
              {[
                'SEE / +2 Grade Sheet & Marksheet (Photocopy)',
                'Character Certificate from previous institution',
                'Provisional / Migration Certificate (original for TU registration)',
                'Passport-size photographs (4 copies with blue background)',
                'Citizenship certificate or Minor ID card photocopy',
                'Scholarship recommendation letter (if applying under special quota)',
              ].map((doc, idx) => (
                <div key={idx} className="flex items-start gap-2 bg-white p-3 rounded-lg border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" />
                  <span>{doc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-14 sm:py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-1">
            <h2 className="text-2xl font-extrabold text-[#091b36] font-display">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Common questions about enrollment, eligibility, hostel, and scholarships.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-2">
                <h4 className="font-bold text-slate-900 text-xs sm:text-sm flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span>{faq.q}</span>
                </h4>
                <p className="text-xs text-slate-600 pl-6 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
