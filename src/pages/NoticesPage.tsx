import React, { useState } from 'react';
import {
  Bell,
  Search,
  Calendar,
  Download,
  FileText,
  Filter,
  ArrowRight,
} from 'lucide-react';
import { PageId, Notice } from '../types';
import { NOTICES } from '../data/mockData';

interface NoticesPageProps {
  onOpenNoticeModal: (notice: Notice) => void;
}

export const NoticesPage: React.FC<NoticesPageProps> = ({ onOpenNoticeModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['all', 'Academic', 'Admission', 'Examination', 'Holiday', 'Result'];

  const filteredNotices = NOTICES.filter((n) => {
    const matchesCategory = selectedCategory === 'all' || n.category === selectedCategory;
    const matchesSearch =
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full bg-slate-50 text-slate-800">
      {/* Header Banner */}
      <section className="bg-[#091b36] text-white py-12 sm:py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest font-mono">
              Official Bulletin
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display">
              Notices &amp; Announcements
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Stay updated with current academic circulars, TU &amp; NEB exam schedules, holiday declarations, and scholarship announcements.
            </p>
          </div>
        </div>
      </section>

      {/* Main Notice Board Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          
          {/* Filter Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search notices by title, program, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-xs sm:text-sm focus:border-blue-900 outline-none"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#091b36] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat === 'all' ? 'All Notices' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Notices List */}
          <div className="space-y-3.5">
            {filteredNotices.map((notice) => (
              <div
                key={notice.id}
                onClick={() => onOpenNoticeModal(notice)}
                className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 hover:shadow-md transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
              >
                <div className="flex items-start gap-4 flex-1">
                  {/* Date Stamp Box */}
                  <div className="w-16 h-18 rounded-lg border border-slate-200 bg-slate-50 shrink-0 flex flex-col items-center justify-center text-center p-1 group-hover:border-blue-900 transition-colors">
                    <span className="text-xl font-black text-slate-900 leading-none font-display">
                      {notice.day}
                    </span>
                    <span className="text-[10px] font-bold text-slate-600 tracking-wider">
                      {notice.month}
                    </span>
                    <span className="text-[9px] text-slate-400 leading-none">
                      {notice.year}
                    </span>
                  </div>

                  {/* Text Content */}
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="bg-blue-100 text-blue-900 text-[10px] font-bold px-2 py-0.5 rounded">
                        {notice.category}
                      </span>
                      {notice.isNew && (
                        <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                          NEW
                        </span>
                      )}
                      <span className="text-[11px] text-slate-400 font-mono">
                        Published: {notice.publishedDateBS} BS
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-blue-900 transition-colors">
                      {notice.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {notice.description}
                    </p>
                  </div>
                </div>

                {/* Right Action */}
                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <button className="text-xs font-bold text-blue-900 group-hover:text-amber-600 flex items-center gap-1">
                    <span>Read Notice</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredNotices.length === 0 && (
            <div className="py-16 text-center text-slate-400 bg-white rounded-xl border border-slate-200">
              <Bell className="w-10 h-10 mx-auto text-slate-300 mb-2" />
              <p>No notices found matching your criteria.</p>
            </div>
          )}

        </div>
      </section>
    </div>
  );
};
