import React, { useState } from 'react';
import { Download, FileText, Search, Check, Sparkles, Filter } from 'lucide-react';
import { PageId, DownloadItem } from '../types';
import { DOWNLOADS } from '../data/mockData';

export const DownloadsPage: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [downloadedItems, setDownloadedItems] = useState<Record<string, boolean>>({});

  const categories = ['all', 'Prospectus', 'Syllabus', 'Forms', 'Calendar', 'Questions'];

  const filteredDownloads = DOWNLOADS.filter((item) => {
    const matchesCat = selectedCat === 'all' || item.category.toLowerCase() === selectedCat.toLowerCase();
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleDownload = (id: string) => {
    setDownloadedItems((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setDownloadedItems((prev) => ({ ...prev, [id]: false }));
    }, 3500);
  };

  return (
    <div className="w-full bg-slate-50 text-slate-800">
      {/* Header Banner */}
      <section className="bg-[#091b36] text-white py-12 sm:py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest font-mono">
              Academic Resources
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display">
              Downloads &amp; Syllabi Center
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Access and download official course curricula, admission application forms, model question banks, and the college prospectus.
            </p>
          </div>
        </div>
      </section>

      {/* Main Downloads Section */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          
          {/* Filter and Search Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search download files by title or curriculum..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-xs sm:text-sm focus:border-blue-900 outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCat(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                    selectedCat === cat
                      ? 'bg-[#091b36] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat === 'all' ? 'All Files' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Downloads Table / Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredDownloads.map((item) => {
              const isDownloaded = downloadedItems[item.id];

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-sm hover:shadow-md transition-all flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 flex-1 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-900 flex flex-col items-center justify-center shrink-0 border border-blue-100">
                      <FileText className="w-5 h-5 text-blue-800" />
                      <span className="text-[9px] font-black tracking-wider text-blue-900">{item.fileType}</span>
                    </div>

                    <div className="space-y-1 min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                        {item.title}
                      </h4>
                      <div className="flex items-center gap-3 text-[11px] text-slate-400 font-medium">
                        <span className="bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded text-[10px] font-semibold">
                          {item.category}
                        </span>
                        <span>{item.fileSize}</span>
                        <span>&bull;</span>
                        <span>{item.publishedDate}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDownload(item.id)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                      isDownloaded
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-400 hover:bg-amber-500 text-slate-950 shadow'
                    }`}
                  >
                    {isDownloaded ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Downloaded!</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {filteredDownloads.length === 0 && (
            <div className="py-16 text-center text-slate-400 bg-white rounded-xl border border-slate-200">
              <Download className="w-10 h-10 mx-auto text-slate-300 mb-2" />
              <p>No downloadable files found matching your search.</p>
            </div>
          )}

        </div>
      </section>
    </div>
  );
};
