import React, { useState } from 'react';
import { Mail, Phone, Award, Search, BookOpen, User } from 'lucide-react';
import { PageId } from '../types';
import { FACULTY_MEMBERS } from '../data/mockData';

interface FacultyPageProps {
  onNavigate: (page: PageId) => void;
}

export const FacultyPage: React.FC<FacultyPageProps> = ({ onNavigate }) => {
  const [selectedDept, setSelectedDept] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const departments = [
    { id: 'all', label: 'All Departments' },
    { id: 'Management', label: 'Faculty of Management (BBA / BBS)' },
    { id: 'Computer Application', label: 'Computer Application (BCA / IT)' },
    { id: 'Science', label: 'Science & Tech (+2 Science)' },
    { id: 'Humanities', label: 'Humanities & Languages' },
  ];

  const filteredFaculty = FACULTY_MEMBERS.filter((f) => {
    const matchesDept = selectedDept === 'all' || f.department.toLowerCase().includes(selectedDept.toLowerCase());
    const matchesSearch =
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.designation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.specialization.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <div className="w-full bg-slate-50 text-slate-800">
      {/* Header Banner */}
      <section className="bg-[#091b36] text-white py-12 sm:py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest font-mono">
              Academic Mentorship
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display">
              Our Faculty &amp; Academic Staff
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Distinguished professors, seasoned industry practitioners, and passionate educators dedicated to shaping students' careers.
            </p>
          </div>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Controls */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search faculty by name, designation, or specialization..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-xs sm:text-sm focus:border-blue-900 outline-none"
              />
            </div>

            {/* Department Filter Select */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500 whitespace-nowrap hidden sm:inline">
                Department:
              </span>
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="border border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm focus:border-blue-900 outline-none bg-white font-medium text-slate-800"
              >
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Faculty Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFaculty.map((faculty) => (
              <div
                key={faculty.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Photo & Header */}
                  <div className="p-6 pb-4 flex items-start gap-4">
                    <img
                      src={faculty.image}
                      alt={faculty.name}
                      className="w-20 h-20 rounded-xl object-cover shrink-0 shadow-md border-2 border-slate-100"
                      referrerPolicy="no-referrer"
                    />
                    <div className="space-y-1">
                      <h3 className="font-bold text-slate-900 text-base font-display leading-tight">
                        {faculty.name}
                      </h3>
                      <p className="text-xs font-bold text-blue-900">
                        {faculty.designation}
                      </p>
                      <span className="inline-block bg-slate-100 text-slate-600 text-[10px] font-medium px-2 py-0.5 rounded">
                        {faculty.department}
                      </span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="px-6 space-y-2.5 text-xs text-slate-600 border-t border-slate-100 pt-3">
                    <div>
                      <span className="font-bold text-slate-800 block">Qualification:</span>
                      <span>{faculty.qualification}</span>
                    </div>
                    <div>
                      <span className="font-bold text-slate-800 block">Experience &amp; Expertise:</span>
                      <span>{faculty.experience} &bull; {faculty.specialization}</span>
                    </div>
                  </div>
                </div>

                {/* Contact Row */}
                <div className="p-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 bg-slate-50/50 mt-4">
                  <a
                    href={`mailto:${faculty.email}`}
                    className="flex items-center gap-1.5 text-blue-900 hover:text-amber-600 font-medium transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{faculty.email}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {filteredFaculty.length === 0 && (
            <div className="py-16 text-center text-slate-400 bg-white rounded-xl border border-slate-200">
              <User className="w-10 h-10 mx-auto text-slate-300 mb-2" />
              <p>No faculty members found matching "{searchQuery}".</p>
            </div>
          )}

        </div>
      </section>
    </div>
  );
};
