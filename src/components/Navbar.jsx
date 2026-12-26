import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Search,
  Award,
  FileText,
  Sparkles,
  GraduationCap,
  Home,
  Palette,
  Sun,
  Moon,
  X,
  Check,
  ClipboardList,
} from 'lucide-react';

export default function Navbar({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  userProgress,
  currentTheme,
  setCurrentTheme,
  colorMode,
  setColorMode,
}) {
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  // Close temporary header panels whenever the user moves to another section
  useEffect(() => {
    setShowThemeMenu(false);
    setShowMobileSearch(false);
  }, [activeTab]);

  const themes = [
    { id: 'falcon', name: 'Falcon', primary: '#AD8797', secondary: '#7D5764', desc: 'Dusty Mauve & Burgundy Tint' },
    { id: 'toast', name: 'Toast', primary: '#9E796C', secondary: '#724E4B', desc: 'Warm Terracotta & Taupe' },
    { id: 'asparagus', name: 'Asparagus', primary: '#7A8959', secondary: '#4A5437', desc: 'Earthy Sage Green' },
    { id: 'indigo', name: 'Indigo', primary: '#6366f1', secondary: '#a855f7', desc: 'Classic Deep Indigo' },
  ];

  const currentThemeObj = themes.find((t) => t.id === currentTheme) || themes[0];

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'syllabus', label: 'Books', icon: BookOpen },
    { id: 'assignments', label: 'Assignments', icon: ClipboardList },
    { id: 'pyq', label: 'PYQs', icon: FileText },
    { id: 'answer-guide', label: 'Exam Guide', icon: Sparkles },
    { id: 'progress', label: 'Progress', icon: Award },
  ];

  const handleTabClick = (id) => {
    setActiveTab(id);
    setShowThemeMenu(false);
  };

  return (
    <header
      className="sticky top-0 z-40 glass-panel border-b backdrop-blur-md transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-nav)', borderColor: 'var(--border-color)' }}
    >
      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-3">
          {/* Logo */}
          <div
            onClick={() => handleTabClick('dashboard')}
            className="flex items-center gap-2 sm:gap-3 cursor-pointer group shrink-0"
          >
            <div
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl p-0.5 shadow-md group-hover:scale-105 transition-transform shrink-0"
              style={{ background: `linear-gradient(135deg, ${currentThemeObj.primary}, ${currentThemeObj.secondary})` }}
            >
              <div className="w-full h-full rounded-[10px] flex items-center justify-center" style={{ backgroundColor: 'var(--bg-app)' }}>
                <GraduationCap className="w-4 h-4 sm:w-6 sm:h-6" style={{ color: 'var(--text-accent)' }} />
              </div>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span
                  className="font-extrabold text-sm sm:text-xl tracking-tight font-serif whitespace-nowrap"
                  style={{ color: 'var(--text-main)' }}
                >
                  IGNOU <span className="gradient-text">BCOMAPS</span>
                </span>
                <span
                  className="hidden xl:inline text-[8px] sm:text-[10px] font-bold tracking-widest px-1 sm:px-1.5 py-0.2 rounded border whitespace-nowrap"
                  style={{
                    backgroundColor: 'var(--primary-light)',
                    color: 'var(--text-accent)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  APPLIED SKILLS
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] hidden xl:block whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
                First IGNOU Year • Sem 3 &amp; 4 • July 2026 Batch
              </p>
            </div>
          </div>

          {/* Desktop Search Bar (2xl+) */}
          <div className="hidden 2xl:block w-48 mx-1 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-muted)' }} />
              <input
                type="text"
                placeholder="Search books, PYQs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-1.5 xl:py-2 text-xs rounded-xl border focus:outline-none focus:ring-1 transition-all"
                style={{
                  backgroundColor: 'var(--bg-input)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-main)',
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs hover:opacity-100 opacity-70 p-0.5"
                  style={{ color: 'var(--text-muted)' }}
                  aria-label="Clear Search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Desktop Nav Links (md+) */}
          <div className="hidden md:flex items-center gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  title={tab.label}
                  className="flex items-center gap-1.5 px-2 2xl:px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all"
                  style={{
                    backgroundColor: isActive ? 'var(--primary-light)' : 'transparent',
                    color: isActive ? 'var(--text-accent)' : 'var(--text-muted)',
                    border: isActive ? '1px solid var(--border-hover)' : '1px solid transparent',
                  }}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden lg:inline whitespace-nowrap">{tab.label}</span>
                  {tab.id === 'progress' && userProgress?.quizCompletedCount > 0 && (
                    <span
                      className="text-[9px] font-bold px-1.5 py-0.2 rounded-full leading-tight"
                      style={{ backgroundColor: 'var(--primary-500)', color: '#ffffff' }}
                    >
                      {userProgress.quizCompletedCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Controls: Mobile/Tablet Search Toggle + Theme & Mode Switcher */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => setShowMobileSearch(!showMobileSearch)}
              className="2xl:hidden p-2 rounded-xl border text-xs font-semibold transition-all flex items-center justify-center"
              style={{
                backgroundColor: showMobileSearch ? 'var(--primary-light)' : 'var(--bg-card)',
                borderColor: showMobileSearch ? 'var(--border-hover)' : 'var(--border-color)',
                color: showMobileSearch ? 'var(--text-accent)' : 'var(--text-main)',
              }}
              title="Toggle Search"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Theme Palette Dropdown Button */}
            <div className="relative">
              <button
                onClick={() => setShowThemeMenu(!showThemeMenu)}
                className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition-all hover:scale-105"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-main)',
                }}
                title="Change Color Theme"
              >
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: currentThemeObj.primary }} />
                  <span className="w-2.5 h-2.5 rounded-full inline-block -ml-1.5" style={{ backgroundColor: currentThemeObj.secondary }} />
                </div>
                <span className="hidden xl:inline font-bold text-xs capitalize">{currentThemeObj.name}</span>
                <Palette className="w-3.5 h-3.5 opacity-70" />
              </button>

              {showThemeMenu && (
                <div
                  className="absolute right-0 mt-2 w-56 sm:w-60 max-w-[calc(100vw-24px)] rounded-2xl p-2 shadow-2xl border backdrop-blur-xl z-50 animate-fadeIn"
                  style={{ backgroundColor: 'var(--bg-nav)', borderColor: 'var(--border-color)' }}
                >
                  <p className="text-[10px] font-extrabold uppercase tracking-wider px-3 py-1.5" style={{ color: 'var(--text-muted)' }}>
                    Select App Palette
                  </p>
                  <div className="space-y-1">
                    {themes.map((t) => {
                      const isActive = currentTheme === t.id;
                      return (
                        <button
                          key={t.id}
                          onClick={() => {
                            setCurrentTheme(t.id);
                            setShowThemeMenu(false);
                          }}
                          className="w-full flex items-center justify-between p-2 rounded-xl text-left transition-all"
                          style={{
                            backgroundColor: isActive ? 'var(--primary-light)' : 'transparent',
                            color: isActive ? 'var(--text-accent)' : 'var(--text-main)',
                          }}
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="flex items-center">
                              <span className="w-3 h-3 rounded-full border border-black/20" style={{ backgroundColor: t.primary }} />
                              <span className="w-3 h-3 rounded-full border border-black/20 -ml-1.5" style={{ backgroundColor: t.secondary }} />
                            </div>
                            <div>
                              <p className="text-xs font-bold">{t.name}</p>
                              <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{t.desc}</p>
                            </div>
                          </div>
                          {isActive && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Light / Dark Mode Toggle Button */}
            <button
              onClick={() => setColorMode(colorMode === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-xl border text-xs font-semibold transition-all hover:scale-105 flex items-center justify-center"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-main)',
              }}
              title={`Switch to ${colorMode === 'dark' ? 'Light' : 'Dark'} Mode`}
            >
              {colorMode === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar (when Search is clicked below 2xl) */}
        {showMobileSearch && (
          <div className="2xl:hidden pb-3 animate-fadeIn">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-muted)' }} />
              <input
                type="text"
                placeholder="Search books, assignments, PYQs..."
                value={searchQuery}
                autoFocus
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-14 py-2 text-xs rounded-xl border focus:outline-none focus:ring-1"
                style={{
                  backgroundColor: 'var(--bg-input)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-main)',
                }}
              />
              <button
                onClick={() => {
                  setSearchQuery('');
                  setShowMobileSearch(false);
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-bold px-1.5 py-0.5 rounded opacity-80 hover:opacity-100"
                style={{ color: 'var(--text-muted)' }}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
