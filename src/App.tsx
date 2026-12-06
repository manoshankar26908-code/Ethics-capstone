/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { NAV_SECTIONS } from './data/amdContent';
import { buildProjectSummaryText } from './utils/amdLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroductionSection } from './components/IntroductionSection';
import { FormationSimulatorSection } from './components/FormationSimulatorSection';
import { PollutantsImpactsSection } from './components/PollutantsImpactsSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { TreatmentTechSection } from './components/TreatmentTechSection';
import { EthicsSection } from './components/EthicsSection';
import { LegalMonitoringSection } from './components/LegalMonitoringSection';
import { ClosingSections } from './components/ClosingSections';
import { SearchModal } from './components/SearchModal';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    const stored = window.localStorage.getItem('amd-ethics-theme');
    if (stored === 'dark' || stored === 'light') return stored;
    return 'light';
  });

  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [exportFeedback, setExportFeedback] = useState<string | null>(null);

  // Sync Tailwind v4 .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('amd-ethics-theme', theme);
  }, [theme]);

  // Track reading progress & back-to-top visibility
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(progress);
      setShowBackToTop(scrollTop > 520);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section in viewport
  useEffect(() => {
    const sectionIds = NAV_SECTIONS.map((s) => s.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Keyboard shortcut Ctrl/Cmd + K for Search
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  }, []);

  const handleDownloadSummary = useCallback(() => {
    try {
      const content = buildProjectSummaryText();
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'AMD_Engineering_Ethics_Project_Summary.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setExportFeedback('Project summary downloaded (AMD_Engineering_Ethics_Project_Summary.txt).');
      window.setTimeout(() => setExportFeedback(null), 3500);
    } catch {
      setExportFeedback('Unable to generate summary file in this browser context.');
      window.setTimeout(() => setExportFeedback(null), 3500);
    }
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#08111E] dark:text-slate-100 transition-colors">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0E4D3B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenSearch={() => setSearchOpen(true)}
        onNavigate={handleNavigate}
      />

      <main id="main-content">
        <HeroSection
          onNavigate={handleNavigate}
          onDownloadSummary={handleDownloadSummary}
          onPrint={handlePrint}
        />
        <IntroductionSection />
        <FormationSimulatorSection />
        <PollutantsImpactsSection />
        <CaseStudiesSection />
        <TreatmentTechSection />
        <EthicsSection />
        <LegalMonitoringSection />
        <ClosingSections
          onNavigate={handleNavigate}
          onDownloadSummary={handleDownloadSummary}
          onPrint={handlePrint}
        />
      </main>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectSection={handleNavigate}
      />

      {/* Export confirmation toast */}
      {exportFeedback && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-xl border border-slate-200 bg-[#0B192C] px-4 py-2.5 text-xs sm:text-sm font-medium text-white shadow-lg dark:border-slate-700 no-print"
        >
          {exportFeedback}
        </div>
      )}

      {/* Back to top floating button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => handleNavigate('home')}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0B192C] shadow-lg hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0D1A2E] dark:text-white dark:hover:bg-slate-800 transition-colors no-print focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
