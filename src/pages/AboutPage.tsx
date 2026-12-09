import React from 'react';
import {
  Award,
  CheckCircle2,
  Building,
  Target,
  Compass,
  Users,
  GraduationCap,
  Sparkles,
  ShieldCheck,
  BookOpen,
  Wifi,
  Coffee,
  Bus,
  Library,
  Cpu,
  FlaskConical,
} from 'lucide-react';
import { PageId } from '../types';
import { COLLEGE_INFO, STATS } from '../data/mockData';

interface AboutPageProps {
  onNavigate: (page: PageId, programId?: string) => void;
  onOpenApplyModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenApplyModal }) => {
  return (
    <div className="w-full bg-slate-50 text-slate-800">
      {/* Page Header Banner */}
      <section className="bg-[#091b36] text-white py-12 sm:py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest font-mono">
              About Our Institution
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display">
              About Nobel Multiple College
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Two decades of academic leadership in Mahottari, Madhesh Province — nurturing disciplined, innovative, and socially conscious graduates.
            </p>
          </div>
        </div>
      </section>

      {/* Overview & Campus Story */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            <div className="lg:col-span-6 space-y-5">
              <span className="text-amber-600 text-xs font-bold uppercase tracking-widest">
                Our Legacy &amp; Heritage
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#091b36] font-display">
                Pioneering Quality Higher Education in Bardibas
              </h2>
              <div className="text-xs sm:text-sm text-slate-600 space-y-3.5 leading-relaxed">
                <p>
                  Established in 2004 (2061 BS), Nobel Multiple College was founded by a visionary team of prominent academicians, educational researchers, and social pioneers to bridge the disparity in access to high-grade technical and business education in the Central Terai region.
                </p>
                <p>
                  Affiliated with <strong>Tribhuvan University (TU)</strong> for undergraduate degree courses (BBA, BBS, BCA) and the <strong>National Examination Board (NEB)</strong> for Higher Secondary (+2) education, Nobel has evolved into a premier multi-faculty campus catering to over 1,250 enthusiastic students annually.
                </p>
                <p>
                  Our campus is set on a serene, eco-friendly 2.5-acre property in Bardibas-4, equipped with modern multimedia lecture halls, advanced computer and science laboratories, seminar auditoriums, and rich digital libraries.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="font-bold text-blue-950 text-sm">TU Affiliation</div>
                  <p className="text-xs text-slate-500 mt-0.5">Faculty of Management &amp; Humanities (BBA, BBS, BCA)</p>
                </div>
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="font-bold text-blue-950 text-sm">NEB Affiliation</div>
                  <p className="text-xs text-slate-500 mt-0.5">+2 Science, Management, Humanities &amp; Education</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop"
                  alt="Nobel College Building"
                  className="w-full h-80 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=600&auto=format&fit=crop"
                  alt="Students"
                  className="rounded-xl h-36 w-full object-cover shadow-md"
                  referrerPolicy="no-referrer"
                />
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=600&auto=format&fit=crop"
                  alt="Computer Lab"
                  className="rounded-xl h-36 w-full object-cover shadow-md"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Message from the Campus Chief */}
      <section className="py-14 sm:py-16 bg-slate-100 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-4 text-center">
                <div className="relative inline-block">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop"
                    alt="Campus Chief"
                    className="w-48 h-48 rounded-2xl object-cover mx-auto shadow-md border-4 border-amber-400"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-blue-900 text-white p-2 rounded-full shadow">
                    <GraduationCap className="w-5 h-5 text-amber-400" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mt-4 font-display">
                  Prof. Dr. Rameshwor P. Yadav
                </h3>
                <p className="text-xs text-amber-600 font-bold">Campus Chief &amp; Executive Director</p>
                <p className="text-xs text-slate-400">Ph.D. in Strategic Management (TU)</p>
              </div>

              <div className="lg:col-span-8 space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <div className="inline-block bg-amber-100 text-amber-900 text-[11px] font-bold px-3 py-1 rounded-full uppercase">
                  Message from the Desk of Campus Chief
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
                  "Education is the most potent instrument for personal transformation and regional progress."
                </h2>
                <p>
                  Dear Prospective Students, Guardians, and Well-Wishers,
                </p>
                <p>
                  It gives me profound pride to welcome you to Nobel Multiple College. Since our inception, our prime objective has never been limited to producing degree holders; rather, we strive to sculpt critical thinkers, competent entrepreneurs, and compassionate citizens.
                </p>
                <p>
                  Through rigorous semester evaluations, industrial internships, corporate workshops, and state-of-the-art computer and science labs, Nobel provides an environment comparable to national standards right here in Bardibas. I warmly invite you to visit our campus and embark on a rewarding academic journey with us.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Core Values */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-amber-600 text-xs font-bold uppercase tracking-widest font-mono">
              Our Core Philosophy
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#091b36] font-display mt-1">
              Vision, Mission &amp; Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Vision */}
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-6 space-y-3 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-blue-900 text-amber-400 flex items-center justify-center shadow">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-display">Our Vision</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                To stand as an internationally recognized center of academic excellence and applied learning that transforms Madhesh Province into an epicenter of innovation, managerial talent, and ethical leadership.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-6 space-y-3 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center shadow">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-display">Our Mission</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                To deliver inclusive, practical, and technologically-grounded education across Management, IT, Science, and Humanities through dedicated mentors, modern lab infrastructure, and industry tie-ups.
              </p>
            </div>

            {/* Core Values */}
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-6 space-y-3 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-display">Core Values</h3>
              <ul className="text-xs sm:text-sm text-slate-600 space-y-1.5 list-disc list-inside">
                <li>Integrity and Academic Honesty</li>
                <li>Inclusivity &amp; Equity in Education</li>
                <li>Practical Problem-Solving</li>
                <li>Social Responsibility &amp; Leadership</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Facilities */}
      <section className="py-14 sm:py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-amber-600 text-xs font-bold uppercase tracking-widest font-mono">
              World-Class Infrastructure
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#091b36] font-display mt-1">
              Campus Facilities &amp; Amenities
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {[
              { icon: Cpu, title: 'Advanced Computer Lab', desc: 'Dual-display PCs with gigabit optical fiber' },
              { icon: FlaskConical, title: 'Science Laboratories', desc: 'Full Physics, Chemistry & Biology apparatus' },
              { icon: Library, title: 'Central Digital Library', desc: '15,000+ volumes, journals & e-resources' },
              { icon: Wifi, title: 'High-Speed Wi-Fi Campus', desc: 'Dedicated 100 Mbps campus wide network' },
              { icon: Bus, title: 'Transportation Fleet', desc: 'Buses covering Bardibas, Gaushala, Lalbandi' },
              { icon: Coffee, title: 'Hygienic Cafeteria', desc: 'Clean, nutritious breakfast & lunch meals' },
              { icon: Building, title: 'Separate Hostels', desc: 'Secure accommodations for boys and girls' },
              { icon: Sparkles, title: 'Sports & Seminar Hall', desc: 'Outdoor sports courts & multimedia hall' },
            ].map((fac, idx) => {
              const IconComp = fac.icon;
              return (
                <div key={idx} className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-sm text-left space-y-2">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-900 flex items-center justify-center">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{fac.title}</h4>
                  <p className="text-[11px] text-slate-500 leading-normal">{fac.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="bg-[#091b36] py-10 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <h3 className="text-xl sm:text-2xl font-bold font-display">
            Ready to shape your future at Nobel Multiple College?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300">
            Admissions for BBA, BBS, BCA, and +2 Programs are now open for the current session.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              onClick={onOpenApplyModal}
              className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold px-6 py-2.5 rounded text-xs uppercase tracking-wider"
            >
              Apply for Admission
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="border border-slate-400 hover:bg-slate-800 text-white font-bold px-6 py-2.5 rounded text-xs uppercase tracking-wider"
            >
              Visit Campus
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
