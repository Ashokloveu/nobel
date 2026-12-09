import React, { useState, useEffect } from 'react';
import { PageId, Notice } from './types';
import { NOTICES, GALLERY_ITEMS } from './data/mockData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { AdmissionModal } from './components/AdmissionModal';
import { NoticeModal } from './components/NoticeModal';
import { ImageLightbox } from './components/ImageLightbox';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { ProgramDetailPage } from './pages/ProgramDetailPage';
import { AdmissionPage } from './pages/AdmissionPage';
import { FacultyPage } from './pages/FacultyPage';
import { NoticesPage } from './pages/NoticesPage';
import { EventsPage } from './pages/EventsPage';
import { GalleryPage } from './pages/GalleryPage';
import { DownloadsPage } from './pages/DownloadsPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedProgramId, setSelectedProgramId] = useState<string>('bba');
  
  // Modals state
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [applyDefaultProgram, setApplyDefaultProgram] = useState<string>('BBA');
  
  const [activeNotice, setActiveNotice] = useState<Notice | null>(null);
  
  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Global Keyboard Shortcuts (Ctrl+K for Search)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (page: PageId, programId?: string) => {
    setCurrentPage(page);
    if (programId) {
      setSelectedProgramId(programId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenApplyModal = (programCode?: string) => {
    if (programCode) {
      setApplyDefaultProgram(programCode);
    }
    setApplyModalOpen(true);
  };

  const handleOpenNoticeModal = (notice: Notice) => {
    setActiveNotice(notice);
  };

  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const handleSelectNoticeById = (noticeId: string) => {
    const notice = NOTICES.find((n) => n.id === noticeId);
    if (notice) {
      setActiveNotice(notice);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans selection:bg-amber-400 selection:text-slate-950">
      
      {/* 1. TOP BAR & MAIN NAV HEADER */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenApplyModal={() => handleOpenApplyModal()}
        onOpenSearchModal={() => setSearchModalOpen(true)}
      />

      {/* 2. MAIN ACTIVE VIEW ROUTER */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenApplyModal={handleOpenApplyModal}
            onOpenNoticeModal={handleOpenNoticeModal}
            onOpenLightbox={handleOpenLightbox}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenApplyModal={() => handleOpenApplyModal()}
          />
        )}

        {currentPage === 'programs' && (
          <ProgramsPage
            onNavigate={handleNavigate}
            onOpenApplyModal={handleOpenApplyModal}
          />
        )}

        {currentPage === 'program-detail' && (
          <ProgramDetailPage
            programId={selectedProgramId}
            onNavigate={handleNavigate}
            onOpenApplyModal={handleOpenApplyModal}
          />
        )}

        {currentPage === 'admission' && (
          <AdmissionPage
            onNavigate={handleNavigate}
            onOpenApplyModal={handleOpenApplyModal}
          />
        )}

        {currentPage === 'faculty' && (
          <FacultyPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'notices' && (
          <NoticesPage onOpenNoticeModal={handleOpenNoticeModal} />
        )}

        {currentPage === 'events' && (
          <EventsPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'gallery' && (
          <GalleryPage onOpenLightbox={handleOpenLightbox} />
        )}

        {currentPage === 'downloads' && (
          <DownloadsPage />
        )}

        {currentPage === 'contact' && (
          <ContactPage />
        )}
      </main>

      {/* 3. MULTI-COLUMN FOOTER WITH BARDIBAS MAP */}
      <Footer
        onNavigate={handleNavigate}
        onOpenApplyModal={() => handleOpenApplyModal()}
      />

      {/* 4. GLOBAL SEARCH MODAL */}
      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onNavigate={handleNavigate}
        onSelectNotice={handleSelectNoticeById}
      />

      {/* 5. ONLINE ADMISSION APPLICATION WIZARD MODAL */}
      <AdmissionModal
        isOpen={applyModalOpen}
        onClose={() => setApplyModalOpen(false)}
        defaultProgramCode={applyDefaultProgram}
      />

      {/* 6. NOTICE DETAILS MODAL */}
      <NoticeModal
        notice={activeNotice}
        onClose={() => setActiveNotice(null)}
      />

      {/* 7. GALLERY LIGHTBOX VIEWER */}
      <ImageLightbox
        images={GALLERY_ITEMS}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setLightboxIndex((prev) => (prev > 0 ? prev - 1 : GALLERY_ITEMS.length - 1))}
        onNext={() => setLightboxIndex((prev) => (prev < GALLERY_ITEMS.length - 1 ? prev + 1 : 0))}
      />

    </div>
  );
}
