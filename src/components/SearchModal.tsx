import React, { useState, useEffect } from 'react';
import { Search, X, BookOpen, Bell, Calendar, User, Download, ArrowRight } from 'lucide-react';
import { PROGRAMS, NOTICES, EVENTS, FACULTY_MEMBERS, DOWNLOADS } from '../data/mockData';
import { PageId } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageId, programId?: string) => void;
  onSelectNotice?: (noticeId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onSelectNotice,
}) => {
  const [query, setQuery] = useState('');

  // ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cleanQuery = query.trim().toLowerCase();

  const filteredPrograms = cleanQuery
    ? PROGRAMS.filter(
        (p) =>
          p.name.toLowerCase().includes(cleanQuery) ||
          p.shortName.toLowerCase().includes(cleanQuery) ||
          p.description.toLowerCase().includes(cleanQuery)
      )
    : [];

  const filteredNotices = cleanQuery
    ? NOTICES.filter(
        (n) =>
          n.title.toLowerCase().includes(cleanQuery) ||
          n.description.toLowerCase().includes(cleanQuery) ||
          n.category.toLowerCase().includes(cleanQuery)
      )
    : [];

  const filteredEvents = cleanQuery
    ? EVENTS.filter(
        (e) =>
          e.title.toLowerCase().includes(cleanQuery) ||
          e.description.toLowerCase().includes(cleanQuery) ||
          e.category.toLowerCase().includes(cleanQuery)
      )
    : [];

  const filteredFaculty = cleanQuery
    ? FACULTY_MEMBERS.filter(
        (f) =>
          f.name.toLowerCase().includes(cleanQuery) ||
          f.department.toLowerCase().includes(cleanQuery) ||
          f.designation.toLowerCase().includes(cleanQuery)
      )
    : [];

  const filteredDownloads = cleanQuery
    ? DOWNLOADS.filter(
        (d) =>
          d.title.toLowerCase().includes(cleanQuery) ||
          d.category.toLowerCase().includes(cleanQuery)
      )
    : [];

  const hasResults =
    filteredPrograms.length > 0 ||
    filteredNotices.length > 0 ||
    filteredEvents.length > 0 ||
    filteredFaculty.length > 0 ||
    filteredDownloads.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-100 flex items-center gap-3 bg-slate-50">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programs (BBA, BCA), notices, entrance results, faculty, syllabus..."
            className="w-full bg-transparent text-sm sm:text-base text-slate-800 placeholder-slate-400 focus:outline-none"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs text-slate-400 hover:text-slate-600 px-1.5 py-0.5 rounded bg-slate-200"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Area */}
        <div className="p-4 overflow-y-auto space-y-5 text-slate-700 text-xs sm:text-sm">
          {!cleanQuery ? (
            <div className="py-8 text-center text-slate-400 space-y-3">
              <p>Type keywords to find courses, notice updates, faculty, or download files.</p>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                {['BBA', 'BCA', 'Admission', 'Scholarship', 'Syllabus', 'Sports Week'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-amber-100 hover:text-amber-900 text-slate-600 text-xs transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : !hasResults ? (
            <div className="py-12 text-center text-slate-400">
              <p>No matching results found for "{query}".</p>
              <p className="text-xs text-slate-400 mt-1">Try searching for BBA, BBS, BCA, Notice, or Exam.</p>
            </div>
          ) : (
            <>
              {/* Programs */}
              {filteredPrograms.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-2">
                    <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                    <span>Academic Programs ({filteredPrograms.length})</span>
                  </h4>
                  <div className="space-y-1.5">
                    {filteredPrograms.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => {
                          onNavigate('program-detail', p.id);
                          onClose();
                        }}
                        className="p-2.5 rounded-lg hover:bg-blue-50 cursor-pointer flex items-center justify-between border border-transparent hover:border-blue-100 transition-all group"
                      >
                        <div>
                          <div className="font-bold text-slate-900 group-hover:text-blue-900 flex items-center gap-2">
                            <span>{p.code} - {p.name}</span>
                            <span className="text-[10px] bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded font-mono">
                              {p.affiliation}
                            </span>
                          </div>
                          <div className="text-xs text-slate-500 line-clamp-1">{p.description}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 shrink-0 ml-2" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Notices */}
              {filteredNotices.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-2">
                    <Bell className="w-3.5 h-3.5 text-amber-600" />
                    <span>Notices &amp; Announcements ({filteredNotices.length})</span>
                  </h4>
                  <div className="space-y-1.5">
                    {filteredNotices.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => {
                          if (onSelectNotice) {
                            onSelectNotice(n.id);
                          } else {
                            onNavigate('notices');
                          }
                          onClose();
                        }}
                        className="p-2.5 rounded-lg hover:bg-amber-50 cursor-pointer flex items-center justify-between border border-transparent hover:border-amber-100 transition-all group"
                      >
                        <div>
                          <div className="font-semibold text-slate-900 group-hover:text-amber-900 flex items-center gap-2">
                            <span>{n.title}</span>
                            {n.isNew && (
                              <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded font-bold">
                                NEW
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-500 line-clamp-1">{n.description}</div>
                        </div>
                        <span className="text-[11px] text-slate-400 font-mono shrink-0 ml-2">
                          {n.day} {n.month} {n.year}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Events */}
              {filteredEvents.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-2">
                    <Calendar className="w-3.5 h-3.5 text-orange-600" />
                    <span>Events ({filteredEvents.length})</span>
                  </h4>
                  <div className="space-y-1.5">
                    {filteredEvents.map((e) => (
                      <div
                        key={e.id}
                        onClick={() => {
                          onNavigate('events');
                          onClose();
                        }}
                        className="p-2.5 rounded-lg hover:bg-orange-50 cursor-pointer flex items-center justify-between border border-transparent hover:border-orange-100 transition-all group"
                      >
                        <div>
                          <div className="font-semibold text-slate-900 group-hover:text-orange-900">{e.title}</div>
                          <div className="text-xs text-slate-500 line-clamp-1">{e.description} • {e.time}</div>
                        </div>
                        <span className="text-[11px] text-orange-700 font-bold shrink-0 ml-2 font-mono">
                          {e.day} {e.month}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Faculty */}
              {filteredFaculty.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-2">
                    <User className="w-3.5 h-3.5 text-teal-600" />
                    <span>Faculty Members ({filteredFaculty.length})</span>
                  </h4>
                  <div className="space-y-1.5">
                    {filteredFaculty.map((f) => (
                      <div
                        key={f.id}
                        onClick={() => {
                          onNavigate('faculty');
                          onClose();
                        }}
                        className="p-2.5 rounded-lg hover:bg-teal-50 cursor-pointer flex items-center justify-between border border-transparent hover:border-teal-100 transition-all group"
                      >
                        <div>
                          <div className="font-semibold text-slate-900 group-hover:text-teal-900">{f.name}</div>
                          <div className="text-xs text-slate-500">{f.designation} • {f.department}</div>
                        </div>
                        <span className="text-xs text-teal-700 font-medium shrink-0 ml-2">View Profile</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Downloads */}
              {filteredDownloads.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-2">
                    <Download className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Downloads &amp; Syllabi ({filteredDownloads.length})</span>
                  </h4>
                  <div className="space-y-1.5">
                    {filteredDownloads.map((d) => (
                      <div
                        key={d.id}
                        onClick={() => {
                          onNavigate('downloads');
                          onClose();
                        }}
                        className="p-2.5 rounded-lg hover:bg-indigo-50 cursor-pointer flex items-center justify-between border border-transparent hover:border-indigo-100 transition-all group"
                      >
                        <div>
                          <div className="font-semibold text-slate-900 group-hover:text-indigo-900">{d.title}</div>
                          <div className="text-xs text-slate-500">{d.category} • {d.fileSize}</div>
                        </div>
                        <span className="text-xs bg-indigo-100 text-indigo-800 font-bold px-2 py-0.5 rounded shrink-0 ml-2">
                          {d.fileType}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
          <span>Nobel Multiple College Search Hub</span>
          <span className="hidden sm:inline">Press ESC to exit</span>
        </div>
      </div>
    </div>
  );
};
