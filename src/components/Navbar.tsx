import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { NAV_SECTIONS } from '../data/amdContent';

interface NavbarProps {
  activeSection: string;
  scrollProgress: number;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({
  activeSection,
  scrollProgress,
  theme,
  onToggleTheme,
  onOpenSearch,
  onNavigate,
}: NavbarProps) {
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const primaryLinks = NAV_SECTIONS.filter((item) => item.primary);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDirectoryOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDirectoryOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSelectSection = (id: string) => {
    setDirectoryOpen(false);
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md dark:border-slate-800/90 dark:bg-[#08111E]/95 transition-colors">
      {/* Scroll progress indicator */}
      <div
        className="h-0.5 w-full bg-slate-200/70 dark:bg-slate-800/80 overflow-hidden"
        role="progressbar"
        aria-label="Reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress)}
      >
        <div
          className="h-full bg-gradient-to-r from-[#0E4D3B] via-[#0891B2] to-[#06B6D4] origin-left transition-transform duration-150"
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress / 100))})` }}
        />
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleSelectSection('home');
          }}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0B192C] dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-600"
        >
          AMD Ethics Atlas
        </a>

        {/* Zone 2: Clean single-line navigation links + All 12 Sections menu */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          {primaryLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectSection(item.id);
                }}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'border-[#0E4D3B] text-[#0E4D3B] dark:border-cyan-400 dark:text-cyan-300'
                    : 'border-transparent hover:text-[#0B192C] hover:border-slate-300 dark:hover:text-white dark:hover:border-slate-700'
                }`}
              >
                {item.shortLabel}
              </a>
            );
          })}

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDirectoryOpen((prev) => !prev)}
              aria-expanded={directoryOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1.5 py-1 text-sm font-medium text-slate-600 hover:text-[#0B192C] dark:text-slate-300 dark:hover:text-white whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-600"
            >
              <span>All Sections</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  directoryOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {directoryOpen && (
              <div
                role="menu"
                aria-label="All 12 course sections"
                className="absolute right-0 mt-3 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-800 dark:bg-[#0D1A2E]"
              >
                <div className="px-3 py-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 mb-1">
                  Complete 12-Section Directory
                </div>
                <div className="grid grid-cols-1 gap-0.5 max-h-[70vh] overflow-y-auto">
                  {NAV_SECTIONS.map((sec) => {
                    const isActive = activeSection === sec.id;
                    return (
                      <a
                        key={sec.id}
                        role="menuitem"
                        href={`#${sec.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleSelectSection(sec.id);
                        }}
                        className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                          isActive
                            ? 'bg-emerald-50 text-[#0E4D3B] font-semibold dark:bg-cyan-950/60 dark:text-cyan-300'
                            : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/80'
                        }`}
                      >
                        <span className="truncate">{sec.label}</span>
                        <span className="font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500 ml-3">
                          {sec.number}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Search, Theme Switch, Primary CTA, Mobile Drawer */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search platform content"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleSelectSection('amd-formation')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#0E4D3B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0A3B2D] dark:bg-cyan-600 dark:hover:bg-cyan-500 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600"
          >
            Explore AMD
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile section navigation"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-[#08111E]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-[65vh] overflow-y-auto">
            {NAV_SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectSection(sec.id);
                  }}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors ${
                    isActive
                      ? 'bg-emerald-50 text-[#0E4D3B] font-semibold dark:bg-cyan-950/60 dark:text-cyan-300'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <span>{sec.label}</span>
                  <span className="font-mono text-xs tabular-nums text-slate-400">
                    {sec.number}
                  </span>
                </a>
              );
            })}
          </div>
          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => handleSelectSection('amd-formation')}
              className="w-full rounded-lg bg-[#0E4D3B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0A3B2D] dark:bg-cyan-600 dark:hover:bg-cyan-500 transition-colors"
            >
              Explore AMD
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
