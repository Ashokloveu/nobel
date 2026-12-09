import React, { useState } from 'react';
import { X, Calendar, Download, FileText, Share2, Check, Printer } from 'lucide-react';
import { Notice } from '../types';

interface NoticeModalProps {
  notice: Notice | null;
  onClose: () => void;
}

export const NoticeModal: React.FC<NoticeModalProps> = ({ notice, onClose }) => {
  const [downloaded, setDownloaded] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!notice) return null;

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto animate-in fade-in">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden my-6 flex flex-col text-slate-800">
        
        {/* Header */}
        <div className="bg-[#091b36] text-white p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-slate-950 font-bold px-2 py-0.5 rounded text-[11px]">
              {notice.category}
            </span>
            <span className="text-xs text-slate-300">Published Notice Ref: {notice.id.toUpperCase()}</span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-300 hover:text-white p-1 rounded hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Notice Content */}
        <div className="p-6 overflow-y-auto max-h-[70vh] space-y-4">
          {/* Official Letterhead Header */}
          <div className="text-center border-b border-slate-200 pb-4">
            <h4 className="font-extrabold text-blue-950 text-base sm:text-lg font-display">
              NOBEL MULTIPLE COLLEGE
            </h4>
            <p className="text-xs text-slate-500 font-medium">Bardibas-4, Mahottari, Nepal | Affiliated to TU &amp; NEB</p>
            <div className="inline-block mt-2 px-3 py-1 bg-slate-100 rounded-full text-[11px] text-slate-600 font-mono">
              Date (BS): {notice.publishedDateBS} &bull; Date (AD): {notice.dateString}
            </div>
          </div>

          {/* Title */}
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
            {notice.title}
          </h2>

          {/* Body Text */}
          <div className="text-xs sm:text-sm text-slate-700 leading-relaxed space-y-3 bg-slate-50 p-4 rounded-lg border border-slate-200/70">
            <p>{notice.content}</p>
            <p>
              For additional clarifications, inquiries may be directed to the Academic Administration Desk at 
              <strong className="text-blue-950 ml-1">+977 44-520147</strong> or via email at
              <strong className="text-blue-950 ml-1">info@nobelcollege.edu.np</strong>.
            </p>
          </div>

          {/* Official Stamp & Signature Seal */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs">
            <div className="text-slate-400">
              <span className="block font-semibold text-slate-600">Nobel Administration Division</span>
              <span>Bardibas, Mahottari</span>
            </div>
            <div className="text-right">
              <div className="w-24 h-8 border-b border-slate-300 inline-block"></div>
              <span className="block text-slate-700 font-bold mt-1">Campus Chief</span>
            </div>
          </div>

          {/* Attachment Box */}
          {notice.downloadAttachment && (
            <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5">
                <FileText className="w-6 h-6 text-amber-700 shrink-0" />
                <div>
                  <span className="font-bold text-slate-900 block">{notice.downloadAttachment}</span>
                  <span className="text-slate-500 text-[11px]">Official Signed Circular &bull; {notice.attachmentSize || 'PDF'}</span>
                </div>
              </div>
              <button
                onClick={handleDownload}
                className="bg-amber-400 hover:bg-amber-500 active:scale-95 text-slate-950 font-bold px-3.5 py-1.5 rounded text-xs flex items-center gap-1.5 transition-all shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{downloaded ? 'Downloaded!' : 'Download Attachment'}</span>
              </button>
            </div>
          )}
        </div>

        {/* Modal Action Bar */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900 font-medium px-2 py-1 rounded hover:bg-slate-200"
          >
            <Printer className="w-4 h-4" />
            <span>Print Notice</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900 font-medium px-2.5 py-1 rounded hover:bg-slate-200"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
              <span>{copied ? 'Link Copied!' : 'Share'}</span>
            </button>
            <button
              onClick={onClose}
              className="bg-[#091b36] hover:bg-blue-900 text-white font-bold px-4 py-1.5 rounded"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
