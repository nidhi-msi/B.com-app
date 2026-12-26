import React, { useState, useEffect, useMemo } from 'react';
import { SYLLABUS_DATA } from '../data/books/index.js';
import { FIRST_YEAR_NOTE } from '../data/programme.js';
import { getPyqsByTopic } from '../data/pyqs/index.js';
import ChapterViewer from './ChapterViewer';
import QuizRunner from './QuizRunner';
import PYQBank from './PYQBank';
import {
  BookOpen,
  Layers,
  CheckCircle2,
  Circle,
  HelpCircle,
  FileText,
  ChevronRight,
  ChevronDown,
  Info,
  X,
} from 'lucide-react';
import { PageHeader, ProgressRing, shortCourseTitle } from './ui';

function countSubjectTopics(subject) {
  return subject.chapters.reduce((sum, ch) => sum + ch.topics.length, 0);
}

function countSubjectRead(subject, readTopics) {
  let count = 0;
  subject.chapters.forEach((ch) => {
    ch.topics.forEach((t) => {
      if (readTopics && readTopics[t.id]) count += 1;
    });
  });
  return count;
}

export default function SyllabusExplorer({
  selectedSem,
  setSelectedSem,
  selectedSubject,
  setSelectedSubject,
  onQuizComplete,
  onToggleRead,
  userProgress,
  focusTopicId,
  onClearFocus,
  onOpenFullPyq,
}) {
  const currentSem = SYLLABUS_DATA.find((s) => s.semId === selectedSem) || SYLLABUS_DATA[0];
  const activeSubject = currentSem.subjects.find((sub) => sub.code === selectedSubject) || currentSem.subjects[0];
  const readTopics = userProgress?.readTopics || {};

  const [activeChapterId, setActiveChapterId] = useState(activeSubject?.chapters[0]?.id || null);
  const [activeTopicId, setActiveTopicId] = useState(activeSubject?.chapters[0]?.topics[0]?.id || null);
  const [viewMode, setViewMode] = useState('notes'); // 'notes' | 'quiz' | 'pyq'
  const [showMobileUnitTree, setShowMobileUnitTree] = useState(false);
  const [showWhyNote, setShowWhyNote] = useState(false);

  // Reset to the first topic when the subject or semester changes
  useEffect(() => {
    if (!activeSubject) return;
    const firstChapter = activeSubject.chapters[0];
    setActiveChapterId(firstChapter?.id || null);
    setActiveTopicId(firstChapter?.topics[0]?.id || null);
    setViewMode('notes');
    setShowMobileUnitTree(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSubject, selectedSem]);

  // Jump to a specific topic when opened from search / PYQ Bank / Dashboard
  useEffect(() => {
    if (!focusTopicId || !activeSubject || !activeSubject.chapters.some((ch) => ch.topics.some((t) => t.id === focusTopicId))) return;
    for (const ch of activeSubject.chapters) {
      const found = ch.topics.find((t) => t.id === focusTopicId);
      if (found) {
        setActiveChapterId(ch.id);
        setActiveTopicId(found.id);
        setViewMode('notes');
        setShowMobileUnitTree(false);
        break;
      }
    }
    if (onClearFocus) onClearFocus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusTopicId]);

  // Keep the active course pill visible in the horizontal picker (mobile)
  useEffect(() => {
    if (!activeSubject) return;
    const el = document.getElementById(`book-course-pill-${activeSubject.code}`);
    if (el && el.scrollIntoView) {
      try {
        el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      } catch (e) {}
    }
  }, [activeSubject]);

  const flatTopics = useMemo(() => {
    if (!activeSubject) return [];
    return activeSubject.chapters.flatMap((ch) => ch.topics.map((topic) => ({ chapter: ch, topic })));
  }, [activeSubject]);

  if (!activeSubject) {
    return (
      <div className="p-8 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
        Please select a semester and subject to view books.
      </div>
    );
  }

  const activeChapter =
    activeSubject.chapters.find((ch) => ch.id === activeChapterId) || activeSubject.chapters[0];
  const activeTopic =
    activeChapter?.topics.find((t) => t.id === activeTopicId) || activeChapter?.topics[0];

  const subjectTotalTopics = countSubjectTopics(activeSubject);
  const subjectReadCount = countSubjectRead(activeSubject, readTopics);
  const subjectPercent = subjectTotalTopics
    ? Math.round((subjectReadCount / subjectTotalTopics) * 100)
    : 0;

  const flatIndex = flatTopics.findIndex((item) => item.topic.id === activeTopic?.id);
  const prevItem = flatIndex > 0 ? flatTopics[flatIndex - 1] : null;
  const nextItem = flatIndex >= 0 && flatIndex < flatTopics.length - 1 ? flatTopics[flatIndex + 1] : null;

  const goToFlatItem = (item) => {
    if (!item) return;
    setActiveChapterId(item.chapter.id);
    setActiveTopicId(item.topic.id);
    setViewMode('notes');
    setShowMobileUnitTree(false);
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {}
  };

  const topicPyqCount = activeTopic ? getPyqsByTopic(activeTopic.id).length : 0;
  const activeQuizCount = activeTopic?.quiz?.length || 0;
  let subjectQuizCount = 0;
  activeSubject.chapters.forEach((ch) =>
    ch.topics.forEach((t) => {
      subjectQuizCount += (t.quiz || []).length;
    })
  );

  const modes = [
    { id: 'notes', label: 'Notes', icon: BookOpen, count: null },
    { id: 'quiz', label: 'Quiz', icon: HelpCircle, count: activeQuizCount },
    { id: 'pyq', label: 'PYQs', icon: FileText, count: topicPyqCount },
  ];

  return (
    <div className="space-y-5 sm:space-y-6 animate-fadeIn">
      <PageHeader
        icon={BookOpen}
        eyebrow="Interactive Books"
        title="Study"
        highlight="Books"
        subtitle="Short notes, flip flashcards and quick quizzes — pick a course and learn at your pace."
      >
        <button
          onClick={() => setShowWhyNote(!showWhyNote)}
          className="ui-btn ui-btn-soft ui-btn-sm"
          aria-expanded={showWhyNote}
        >
          <Info className="w-3.5 h-3.5" style={{ color: 'var(--text-accent)' }} />
          <span>Why do books start at Sem 3?</span>
        </button>
      </PageHeader>

      {showWhyNote && (
        <div className="ui-soft p-3.5 sm:p-4 flex items-start gap-3 text-xs leading-relaxed animate-fadeIn">
          <Info className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--text-accent)' }} />
          <div className="flex-1 min-w-0" style={{ color: 'var(--text-muted)' }}>
            <strong style={{ color: 'var(--text-main)' }}>{FIRST_YEAR_NOTE.title}:</strong>{' '}
            {FIRST_YEAR_NOTE.short} <span className="hidden sm:inline">{FIRST_YEAR_NOTE.body}</span>
          </div>
          <button
            onClick={() => setShowWhyNote(false)}
            aria-label="Close note"
            className="p-1 rounded-lg shrink-0"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Course picker */}
      <div className="ui-card p-2.5 sm:p-3 space-y-2.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div
            className="inline-flex p-1 rounded-xl border"
            style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-color)' }}
            role="tablist"
            aria-label="Select semester"
          >
            {SYLLABUS_DATA.map((sem) => {
              const isSemActive = selectedSem === sem.semId;
              return (
                <button
                  key={sem.semId}
                  role="tab"
                  aria-selected={isSemActive}
                  onClick={() => {
                    setSelectedSem(sem.semId);
                    setSelectedSubject(sem.subjects[0]?.code || null);
                  }}
                  className="flex-1 sm:flex-none px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                  style={{
                    backgroundColor: isSemActive ? 'var(--primary-500)' : 'transparent',
                    color: isSemActive ? '#ffffff' : 'var(--text-muted)',
                  }}
                >
                  <span>{sem.semTitle}</span>
                  <span
                    className="text-[10px] font-mono px-1.5 rounded-full"
                    style={{
                      backgroundColor: isSemActive ? 'rgba(255,255,255,0.2)' : 'var(--bg-card)',
                      color: isSemActive ? '#ffffff' : 'var(--text-muted)',
                    }}
                  >
                    {sem.subjects.length}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="hidden md:block text-[11px] px-1" style={{ color: 'var(--text-muted)' }}>
            First IGNOU year · Semesters 3 &amp; 4 · July 2026 batch
          </p>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-0.5 px-0.5 pb-0.5">
          {currentSem.subjects.map((sub) => {
            const isSubActive = activeSubject.code === sub.code;
            const totalTopics = countSubjectTopics(sub);
            const readCount = countSubjectRead(sub, readTopics);
            const isSubComplete = totalTopics > 0 && readCount === totalTopics;

            return (
              <button
                key={sub.code}
                id={`book-course-pill-${sub.code}`}
                onClick={() => setSelectedSubject(sub.code)}
                className="shrink-0 flex items-center gap-2 px-2.5 py-2 rounded-xl border text-left transition-all active:scale-[0.98]"
                style={{
                  backgroundColor: isSubActive ? 'var(--primary-500)' : 'var(--bg-input)',
                  borderColor: isSubActive ? 'var(--primary-600)' : 'var(--border-color)',
                  boxShadow: isSubActive ? '0 8px 18px -12px var(--primary-600)' : 'none',
                }}
                aria-pressed={isSubActive}
              >
                <span
                  className="font-mono text-[11px] font-bold"
                  style={{ color: isSubActive ? '#ffffff' : 'var(--text-accent)' }}
                >
                  {sub.code}
                </span>
                <span
                  className="text-xs font-semibold whitespace-nowrap"
                  style={{ color: isSubActive ? '#ffffff' : 'var(--text-main)' }}
                >
                  {shortCourseTitle(sub.code, sub.title)}
                </span>
                {isSubComplete ? (
                  <CheckCircle2
                    className="w-3.5 h-3.5 shrink-0"
                    style={{ color: isSubActive ? '#ffffff' : '#10b981' }}
                  />
                ) : (
                  <span
                    className="text-[10px] font-mono px-1.5 py-0.5 rounded-md"
                    style={{
                      backgroundColor: isSubActive ? 'rgba(255,255,255,0.18)' : 'var(--bg-card)',
                      color: isSubActive ? 'rgba(255,255,255,0.9)' : 'var(--text-muted)',
                    }}
                  >
                    {readCount}/{totalTopics}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Subject strip */}
      <div className="ui-card p-4 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h2
              className="text-lg sm:text-xl font-extrabold leading-tight"
              style={{ color: 'var(--text-main)' }}
            >
              {activeSubject.title}
            </h2>
            <span className="ui-chip ui-chip-accent font-mono">{activeSubject.code}</span>
          </div>
          <p
            className="text-[11px] sm:text-xs mt-1 line-clamp-1"
            style={{ color: 'var(--text-muted)' }}
            title={activeSubject.description}
          >
            {activeSubject.category} · {activeSubject.credits} credits · {activeSubject.chapters.length} units ·{' '}
            {subjectQuizCount} quiz questions
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-extrabold" style={{ color: 'var(--text-main)' }}>
              {subjectReadCount}/{subjectTotalTopics} read
            </p>
            <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
              course progress
            </p>
          </div>
          <ProgressRing value={subjectPercent} size={46} stroke={5} labelClass="text-[10px]" />
        </div>
      </div>

      {/* Mobile unit picker */}
      <button
        onClick={() => setShowMobileUnitTree(!showMobileUnitTree)}
        className="lg:hidden ui-card w-full p-3 flex items-center justify-between gap-2 text-left"
        aria-expanded={showMobileUnitTree}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          <span
            className="w-7 h-7 rounded-lg flex items-center justify-center font-mono text-[11px] font-bold shrink-0"
            style={{ backgroundColor: 'var(--primary-light)', color: 'var(--text-accent)' }}
          >
            U{activeChapter?.number || 1}
          </span>
          <span className="min-w-0">
            <span className="block text-xs font-bold truncate" style={{ color: 'var(--text-main)' }}>
              {activeChapter?.title}
            </span>
            <span className="block text-[10px] truncate" style={{ color: 'var(--text-muted)' }}>
              {activeTopic?.title}
            </span>
          </span>
        </span>
        <span className="ui-chip ui-chip-accent shrink-0">
          {showMobileUnitTree ? 'Hide units' : 'Units'}
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform ${showMobileUnitTree ? 'rotate-180' : ''}`}
          />
        </span>
      </button>

      {/* Units outline + reading workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
        {/* Left: unit outline */}
        <aside className={`lg:col-span-4 xl:col-span-3 ${showMobileUnitTree ? 'block' : 'hidden lg:block'}`}>
          <div className="ui-card p-3 space-y-2">
            <div className="flex items-center justify-between px-0.5 pt-0.5 pb-1">
              <span
                className="text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5"
                style={{ color: 'var(--text-muted)' }}
              >
                <Layers className="w-3.5 h-3.5" style={{ color: 'var(--text-accent)' }} />
                <span>Course outline</span>
              </span>
              <span className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
                {activeSubject.chapters.length} units
              </span>
            </div>

            <div className="space-y-2">
              {activeSubject.chapters.map((ch) => {
                const isActive = activeChapterId === ch.id;
                return (
                  <div
                    key={ch.id}
                    className="rounded-xl border overflow-hidden"
                    style={{
                      backgroundColor: 'var(--bg-input)',
                      borderColor: isActive ? 'var(--border-hover)' : 'var(--border-color)',
                    }}
                  >
                    <button
                      onClick={() => {
                        setActiveChapterId(ch.id);
                        if (ch.topics[0]) setActiveTopicId(ch.topics[0].id);
                        setViewMode('notes');
                      }}
                      className="w-full p-2.5 flex items-center justify-between gap-2 text-left"
                      aria-expanded={isActive}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-6 h-6 rounded-md flex items-center justify-center font-mono text-[10px] font-bold shrink-0"
                          style={{
                            backgroundColor: isActive ? 'var(--primary-500)' : 'var(--primary-light)',
                            color: isActive ? '#ffffff' : 'var(--text-accent)',
                          }}
                        >
                          {ch.number}
                        </span>
                        <span
                          className="text-xs font-bold leading-snug"
                          style={{ color: 'var(--text-main)' }}
                        >
                          {ch.title}
                        </span>
                      </span>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 transition-transform ${isActive ? 'rotate-90' : ''}`}
                        style={{ color: isActive ? 'var(--text-accent)' : 'var(--text-muted)' }}
                      />
                    </button>

                    {isActive && (
                      <div
                        className="px-1.5 pb-1.5 pt-1.5 space-y-0.5 border-t"
                        style={{ borderColor: 'var(--border-color)' }}
                      >
                        {ch.topics.map((t) => {
                          const isTopicSelected = activeTopicId === t.id;
                          const isTopicRead = !!readTopics[t.id];
                          return (
                            <button
                              key={t.id}
                              onClick={() => {
                                setActiveTopicId(t.id);
                                setViewMode('notes');
                                setShowMobileUnitTree(false);
                              }}
                              className="w-full text-left px-2 py-2 rounded-lg text-xs transition-all flex items-center gap-2"
                              style={{
                                backgroundColor: isTopicSelected ? 'var(--primary-light)' : 'transparent',
                                color: isTopicSelected ? 'var(--text-accent)' : 'var(--text-main)',
                                fontWeight: isTopicSelected ? 700 : 500,
                              }}
                              aria-current={isTopicSelected ? 'true' : undefined}
                            >
                              {isTopicRead ? (
                                <CheckCircle2
                                  className="w-3.5 h-3.5 shrink-0"
                                  style={{ color: isTopicSelected ? 'var(--text-accent)' : '#10b981' }}
                                />
                              ) : (
                                <Circle
                                  className="w-3.5 h-3.5 shrink-0"
                                  style={{ color: 'var(--text-muted)', opacity: 0.55 }}
                                />
                              )}
                              <span className="flex-1 min-w-0 leading-snug">{t.title}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right: active content */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-3 sm:space-y-4 min-w-0">
          {/* Mode tabs — stays visible while reading */}
          <div
            className="sticky top-[4.25rem] sm:top-[4.9rem] z-20 ui-card p-1 flex gap-1 shadow-md"
            style={{ backgroundColor: 'var(--bg-app)' }}
            role="tablist"
            aria-label="Topic study mode"
          >
            {modes.map((mode) => {
              const Icon = mode.icon;
              const active = viewMode === mode.id;
              return (
                <button
                  key={mode.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewMode(mode.id)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-all"
                  style={{
                    backgroundColor: active ? 'var(--primary-500)' : 'transparent',
                    color: active ? '#ffffff' : 'var(--text-muted)',
                    boxShadow: active ? '0 8px 18px -12px var(--primary-600)' : 'none',
                  }}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{mode.label}</span>
                  {mode.count !== null && (
                    <span
                      className="text-[10px] font-mono px-1.5 rounded-full leading-4"
                      style={{
                        backgroundColor: active ? 'rgba(255,255,255,0.22)' : 'var(--bg-input)',
                        color: active ? '#ffffff' : 'var(--text-muted)',
                      }}
                    >
                      {mode.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {viewMode === 'notes' && activeTopic && (
            <ChapterViewer
              topic={activeTopic}
              chapter={activeChapter}
              subject={activeSubject}
              pyqCount={topicPyqCount}
              isRead={!!readTopics[activeTopic.id]}
              onToggleRead={onToggleRead}
              prevItem={prevItem}
              nextItem={nextItem}
              hasPrev={!!prevItem}
              hasNext={!!nextItem}
              onPrevTopic={() => goToFlatItem(prevItem)}
              onNextTopic={() => goToFlatItem(nextItem)}
            />
          )}

          {viewMode === 'quiz' && activeTopic && (
            <QuizRunner
              quizList={activeTopic.quiz || []}
              topicTitle={activeTopic.title}
              onQuizComplete={(score, total) => onQuizComplete(activeTopic.id, score, total)}
            />
          )}

          {viewMode === 'pyq' && activeTopic && (
            <PYQBank
              embedded
              filterSubject={activeSubject.code}
              topicId={activeTopic.id}
              topicTitle={activeTopic.title}
              onOpenFull={onOpenFullPyq}
            />
          )}
        </div>
      </div>
    </div>
  );
}
