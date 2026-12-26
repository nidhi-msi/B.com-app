import React, { useEffect, useMemo, useState } from 'react';
import {
  SOLVED_PYQS,
  PYQ_PAPERS,
  PYQ_SESSIONS,
  PYQ_COURSES,
  getPyqStats,
} from '../data/pyqs/index.js';
import { getAllTopics } from '../data/books/index.js';
import FormattedAnswer from './FormattedAnswer';
import { assetUrl } from '../utils/assetUrl.js';
import {
  FileText,
  Search,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Sparkles,
  BookOpen,
  Download,
  ExternalLink,
  HelpCircle,
  X,
} from 'lucide-react';
import { PageHeader, IconTile, shortCourseTitle } from './ui';

const MARKS_FILTERS = [
  { id: 'ALL', label: 'All' },
  { id: '20', label: '20 Marks' },
  { id: '10', label: '10–19 Marks' },
  { id: '1', label: 'MCQ' },
];

const PAGE_SIZE = 6;

function matchesMarks(marks, filter) {
  if (filter === 'ALL') return true;
  if (filter === '20') return marks === 20;
  if (filter === '10') return marks >= 10 && marks < 20;
  if (filter === '1') return marks === 1;
  return true;
}

function marksLabel(pyq) {
  if (pyq.options) return `${pyq.marks} Mark${pyq.marks === 1 ? '' : 's'} · MCQ`;
  return `${pyq.marks} Marks`;
}

export default function PYQBank({
  embedded = false,
  filterSubject = null,
  topicId = null,
  topicTitle = null,
  focusPyqId = null,
  onClearFocus,
  onOpenTopic,
  onOpenFull,
}) {
  const [selectedSem, setSelectedSem] = useState('ALL');
  const [selectedSubject, setSelectedSubject] = useState(filterSubject || 'ALL');
  const [selectedSession, setSelectedSession] = useState('ALL');
  const [selectedMarks, setSelectedMarks] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedPyqId, setExpandedPyqId] = useState(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [showLibrary, setShowLibrary] = useState(false);

  const stats = useMemo(() => getPyqStats(), []);
  const topicMap = useMemo(() => {
    const map = {};
    getAllTopics().forEach(({ subject, topic }) => {
      map[topic.id] = { title: topic.title, subjectCode: subject.code };
    });
    return map;
  }, []);

  // Sync course filter when opened from Dashboard / Progress for a specific course
  useEffect(() => {
    if (embedded) return;
    setSelectedSubject(filterSubject || 'ALL');
    if (filterSubject) {
      setSelectedSem('ALL');
      setSelectedSession('ALL');
      setSelectedMarks('ALL');
      setSearchQuery('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterSubject, embedded]);

  // Jump to a specific PYQ when opened from global search
  useEffect(() => {
    if (!focusPyqId) return;
    setSelectedSem('ALL');
    if (!embedded && !filterSubject) setSelectedSubject('ALL');
    setSelectedSession('ALL');
    setSelectedMarks('ALL');
    setSearchQuery('');
    setExpandedPyqId(focusPyqId);
    if (onClearFocus) onClearFocus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusPyqId]);

  const sourceList = useMemo(() => {
    if (topicId) return SOLVED_PYQS.filter((p) => p.topicId === topicId);
    return SOLVED_PYQS;
  }, [topicId]);

  const filteredPYQs = useMemo(() => {
    if (embedded) return sourceList;
    const q = searchQuery.trim().toLowerCase();
    return sourceList.filter((pyq) => {
      if (selectedSem !== 'ALL' && pyq.semId !== Number(selectedSem)) return false;
      if (selectedSubject !== 'ALL' && pyq.courseCode !== selectedSubject) return false;
      if (selectedSession !== 'ALL' && pyq.session !== selectedSession) return false;
      if (!matchesMarks(pyq.marks, selectedMarks)) return false;
      if (q) {
        const topicName = (topicMap[pyq.topicId]?.title || '').toLowerCase();
        const hay = `${pyq.question} ${pyq.modelAnswer || ''} ${pyq.courseCode} ${pyq.session} ${topicName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [embedded, sourceList, selectedSem, selectedSubject, selectedSession, selectedMarks, searchQuery, topicMap]);

  // Back to the first page whenever filters change (standalone mode)
  useEffect(() => {
    if (embedded) return;
    setVisibleCount(PAGE_SIZE);
  }, [embedded, selectedSem, selectedSubject, selectedSession, selectedMarks, searchQuery]);

  const markCounts = useMemo(() => {
    const list = sourceList;
    return {
      ALL: list.length,
      '20': list.filter((p) => p.marks === 20).length,
      '10': list.filter((p) => p.marks >= 10 && p.marks < 20).length,
      '1': list.filter((p) => p.marks === 1).length,
    };
  }, [sourceList]);

  const subjectsForDropdown = PYQ_COURSES.filter(
    (c) => selectedSem === 'ALL' || c.semId === Number(selectedSem)
  );

  // Embedded per-topic mode
  if (embedded) {
    if (filteredPYQs.length === 0) {
      return (
        <div className="ui-card p-6 sm:p-8 text-center space-y-3 animate-fadeIn">
          <span
            className="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center"
            style={{ backgroundColor: 'var(--primary-light)', color: 'var(--text-accent)' }}
          >
            <HelpCircle className="w-6 h-6" />
          </span>
          <h3 className="text-sm sm:text-base font-extrabold" style={{ color: 'var(--text-main)' }}>
            No solved PYQs for this topic yet
          </h3>
          <p className="text-xs max-w-sm mx-auto leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Solved questions from the last four TEEs are mapped to key topics. You can still browse
            all solved PYQs and the 28 official papers.
          </p>
          {onOpenFull && (
            <button onClick={onOpenFull} className="ui-btn ui-btn-primary">
              <FileText className="w-4 h-4" />
              <span>Open full PYQ bank</span>
            </button>
          )}
        </div>
      );
    }

    return (
      <div className="space-y-3 animate-fadeIn">
        <div className="ui-card p-3.5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p
              className="text-[10px] font-bold uppercase tracking-wider"
              style={{ color: 'var(--text-accent)' }}
            >
              Topic PYQs
            </p>
            <p className="text-xs sm:text-sm font-bold truncate mt-0.5" style={{ color: 'var(--text-main)' }}>
              {topicTitle || 'This topic'}
            </p>
          </div>
          <span className="ui-chip shrink-0">
            {filteredPYQs.length} question{filteredPYQs.length === 1 ? '' : 's'}
          </span>
        </div>

        {filteredPYQs.map((pyq) => (
          <PyqCard
            key={pyq.id}
            pyq={pyq}
            topicTitle={topicTitle || topicMap[pyq.topicId]?.title}
            isExpanded={expandedPyqId === pyq.id}
            onToggle={() => setExpandedPyqId(expandedPyqId === pyq.id ? null : pyq.id)}
            onOpenTopic={onOpenTopic}
          />
        ))}
      </div>
    );
  }

  const hasActiveFilters =
    selectedSem !== 'ALL' ||
    selectedSubject !== 'ALL' ||
    selectedSession !== 'ALL' ||
    selectedMarks !== 'ALL' ||
    searchQuery.trim() !== '';

  const clearFilters = () => {
    setSelectedSem('ALL');
    setSelectedSubject('ALL');
    setSelectedSession('ALL');
    setSelectedMarks('ALL');
    setSearchQuery('');
  };

  // Always include the expanded card (e.g. when opened from search) in the visible slice
  const expandedIndex = filteredPYQs.findIndex((p) => p.id === expandedPyqId);
  const visibleLimit = Math.max(visibleCount, expandedIndex + 1);
  const visiblePYQs = filteredPYQs.slice(0, visibleLimit);
  const remainingCount = filteredPYQs.length - visiblePYQs.length;

  return (
    <div className="space-y-5 sm:space-y-6 animate-fadeIn">
      <PageHeader
        icon={FileText}
        eyebrow="PYQ Bank"
        title="Previous Year"
        highlight="Questions"
        subtitle="Solved TEE questions from Dec 2024 to June 2026, plus all 28 official question papers."
      >
        <span className="ui-chip">{stats.solved} solved</span>
        <span className="ui-chip ui-chip-accent">{stats.papers} papers</span>
      </PageHeader>

      {/* Controls */}
      <div className="ui-card p-3 sm:p-3.5 space-y-2.5">
        <div className="flex flex-wrap gap-1.5">
          {MARKS_FILTERS.map((tab) => {
            const isTabActive = String(selectedMarks) === String(tab.id);
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedMarks(tab.id)}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold border transition-all active:scale-95"
                style={{
                  backgroundColor: isTabActive ? 'var(--primary-500)' : 'var(--bg-input)',
                  borderColor: isTabActive ? 'var(--primary-600)' : 'var(--border-color)',
                  color: isTabActive ? '#ffffff' : 'var(--text-muted)',
                }}
                aria-pressed={isTabActive}
              >
                <span>{tab.label}</span>
                <span
                  className="text-[10px] font-mono px-1.5 rounded-full leading-4"
                  style={{
                    backgroundColor: isTabActive ? 'rgba(255,255,255,0.2)' : 'var(--bg-card)',
                    color: isTabActive ? '#ffffff' : 'var(--text-muted)',
                  }}
                >
                  {markCounts[tab.id]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col md:flex-row gap-2">
          <div className="relative flex-1 min-w-0">
            <Search
              className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              placeholder="Search questions, topics, keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="ui-input !pl-8"
              aria-label="Search solved questions"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 md:flex">
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="ui-input col-span-2 sm:col-span-1 md:w-[13rem]"
              aria-label="Filter by course"
            >
              <option value="ALL">All courses</option>
              {subjectsForDropdown.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} — {shortCourseTitle(c.code, c.title)}
                </option>
              ))}
            </select>

            <select
              value={selectedSem}
              onChange={(e) => {
                setSelectedSem(e.target.value);
                if (e.target.value !== 'ALL' && selectedSubject !== 'ALL') {
                  const sub = PYQ_COURSES.find((c) => c.code === selectedSubject);
                  if (sub && sub.semId !== Number(e.target.value)) setSelectedSubject('ALL');
                }
              }}
              className="ui-input md:w-[8rem]"
              aria-label="Filter by semester"
            >
              <option value="ALL">All semesters</option>
              <option value="3">Semester 3</option>
              <option value="4">Semester 4</option>
            </select>

            <select
              value={selectedSession}
              onChange={(e) => setSelectedSession(e.target.value)}
              className="ui-input md:w-[8.5rem]"
              aria-label="Filter by exam session"
            >
              <option value="ALL">All sessions</option>
              {PYQ_SESSIONS.map((s) => (
                <option key={s.key} value={s.label}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="flex items-center justify-between gap-2 pt-0.5">
            <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              Showing <strong style={{ color: 'var(--text-main)' }}>{filteredPYQs.length}</strong> solved
              question{filteredPYQs.length === 1 ? '' : 's'}
            </p>
            <button onClick={clearFilters} className="ui-btn ui-btn-soft ui-btn-sm">
              <X className="w-3 h-3" />
              <span>Clear filters</span>
            </button>
          </div>
        )}
      </div>

      {/* List */}
      <div className="space-y-2.5 sm:space-y-3">
        {filteredPYQs.length === 0 ? (
          <div className="ui-card p-6 sm:p-8 text-center space-y-2">
            <p className="text-sm font-bold" style={{ color: 'var(--text-main)' }}>
              No questions match these filters
            </p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Try clearing a filter or search with a different keyword.
            </p>
            <button onClick={clearFilters} className="ui-btn ui-btn-soft ui-btn-sm mx-auto">
              Clear filters
            </button>
          </div>
        ) : (
          <>
            {visiblePYQs.map((pyq) => (
              <PyqCard
                key={pyq.id}
                pyq={pyq}
                topicTitle={topicMap[pyq.topicId]?.title}
                isExpanded={expandedPyqId === pyq.id}
                onToggle={() => setExpandedPyqId(expandedPyqId === pyq.id ? null : pyq.id)}
                onOpenTopic={onOpenTopic}
              />
            ))}

            {remainingCount > 0 && (
              <div className="flex justify-center pt-1">
                <button
                  onClick={() => setVisibleCount(visibleLimit + PAGE_SIZE)}
                  className="ui-btn ui-btn-soft"
                >
                  <ChevronDown className="w-4 h-4" />
                  <span>
                    Show {Math.min(PAGE_SIZE, remainingCount)} more ({remainingCount} left)
                  </span>
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Official question paper library (collapsed by default) */}
      <div className="ui-card p-4 sm:p-5">
        <button
          onClick={() => setShowLibrary(!showLibrary)}
          className="w-full flex items-center justify-between gap-3 text-left"
          aria-expanded={showLibrary}
        >
          <span className="flex items-center gap-3 min-w-0">
            <IconTile icon={Download} tone="primary" className="w-10 h-10 rounded-xl" />
            <span className="min-w-0">
              <span className="block text-sm font-extrabold" style={{ color: 'var(--text-main)' }}>
                Official Question Paper Library
              </span>
              <span className="block text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                {stats.papers} PDFs · Dec 2024 – June 2026 · all 7 courses
              </span>
            </span>
          </span>
          <span className="ui-btn ui-btn-soft ui-btn-sm shrink-0 pointer-events-none">
            <span>{showLibrary ? 'Hide papers' : 'Show papers'}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${showLibrary ? 'rotate-180' : ''}`}
            />
          </span>
        </button>

        {showLibrary && (
          <div className="mt-4 pt-4 ui-divider space-y-3 sm:space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {PYQ_COURSES.map((course) => {
                const papers = PYQ_PAPERS.filter((p) => p.courseCode === course.code);
                return (
                  <div key={course.code} className="ui-soft p-3">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="font-mono text-[11px] font-bold shrink-0"
                          style={{ color: 'var(--text-accent)' }}
                        >
                          {course.code}
                        </span>
                        <span
                          className="text-xs font-bold truncate"
                          style={{ color: 'var(--text-main)' }}
                        >
                          {shortCourseTitle(course.code, course.title)}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono shrink-0" style={{ color: 'var(--text-muted)' }}>
                        Sem {course.semId}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      {papers.map((paper) => (
                        <div
                          key={paper.id}
                          className="flex items-center rounded-lg border overflow-hidden transition-all"
                          style={{
                            backgroundColor: 'var(--bg-card)',
                            borderColor: 'var(--border-color)',
                          }}
                        >
                          <a
                            href={assetUrl(paper.pdfPath)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 min-w-0 flex items-center justify-between gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold transition-opacity hover:opacity-80"
                            style={{ color: 'var(--text-main)' }}
                            title={`Open ${paper.paperLabel}`}
                          >
                            <span className="truncate">{paper.year}</span>
                            <Download className="w-3 h-3 shrink-0" style={{ color: 'var(--text-accent)' }} />
                          </a>
                          <a
                            href={paper.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 border-l transition-opacity hover:opacity-80 shrink-0"
                            style={{ borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}
                            title="Open official IGNOU source"
                            aria-label={`Open official IGNOU source for ${paper.paperLabel}`}
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="ui-soft p-3 text-[11px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              <strong style={{ color: 'var(--text-main)' }}>Note:</strong> BEVAE-181 is a 50-question
              MCQ paper (1 mark each, 2 hours). All other courses are 100-mark descriptive papers of
              3 hours. Practise writing answers in your own words under exam conditions.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function PyqCard({ pyq, topicTitle, isExpanded, onToggle, onOpenTopic }) {
  return (
    <div
      className="ui-card overflow-hidden"
      style={{ borderColor: isExpanded ? 'var(--border-hover)' : 'var(--border-color)' }}
    >
      {/* Header */}
      <div
        onClick={onToggle}
        className="p-3.5 sm:p-4 cursor-pointer flex items-start gap-3"
        role="button"
        tabIndex={0}
        aria-expanded={isExpanded}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggle();
          }
        }}
      >
        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className="px-2 py-0.5 rounded-md font-mono font-bold text-[10px] border"
              style={{
                backgroundColor: 'var(--primary-light)',
                color: 'var(--text-accent)',
                borderColor: 'var(--border-color)',
              }}
            >
              {pyq.courseCode}
            </span>
            <span className="ui-chip !py-0">
              {pyq.year}
              {pyq.questionNo ? ` · ${pyq.questionNo}` : ''}
            </span>
            <span className="ui-chip ui-chip-accent !py-0">{marksLabel(pyq)}</span>
          </div>

          <h3
            className="text-[13px] sm:text-sm font-semibold leading-relaxed break-words"
            style={{ color: 'var(--text-main)' }}
          >
            {pyq.question}
          </h3>

          {topicTitle && (
            <p className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
              Topic: {topicTitle}
            </p>
          )}
        </div>

        <span
          className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold"
          style={{
            backgroundColor: isExpanded ? 'var(--primary-500)' : 'var(--primary-light)',
            color: isExpanded ? '#ffffff' : 'var(--text-accent)',
          }}
        >
          <span className="hidden sm:inline">{isExpanded ? 'Hide' : 'Answer'}</span>
          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </span>
      </div>

      {/* Expanded body */}
      {isExpanded && (
        <div
          className="p-3.5 sm:p-5 border-t space-y-3 sm:space-y-4 animate-fadeIn"
          style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-color)' }}
        >
          {pyq.options ? (
            <div className="space-y-2">
              <p
                className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider"
                style={{ color: 'var(--text-accent)' }}
              >
                Options — correct answer highlighted
              </p>
              <div className="space-y-2">
                {pyq.options.map((opt, idx) => {
                  const isCorrect = idx === pyq.correctIndex;
                  return (
                    <div
                      key={idx}
                      className="p-2.5 sm:p-3 rounded-xl border flex items-center gap-2.5 text-xs sm:text-sm"
                      style={{
                        backgroundColor: isCorrect ? 'rgba(16, 185, 129, 0.12)' : 'var(--bg-card)',
                        borderColor: isCorrect ? 'rgba(16, 185, 129, 0.5)' : 'var(--border-color)',
                        color: 'var(--text-main)',
                      }}
                    >
                      <span
                        className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg flex items-center justify-center font-mono text-[10px] sm:text-xs font-bold shrink-0 border"
                        style={{
                          backgroundColor: isCorrect ? '#10b981' : 'var(--bg-input)',
                          color: isCorrect ? '#ffffff' : 'var(--text-muted)',
                          borderColor: 'var(--border-color)',
                        }}
                      >
                        {idx + 1}
                      </span>
                      <span className="flex-1 leading-snug">{opt}</span>
                      {isCorrect && <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500" />}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

          <div
            className="flex items-center gap-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider"
            style={{ color: 'var(--text-accent)' }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{pyq.options ? 'Answer explanation' : 'Model answer'}</span>
          </div>

          <div
            className="p-3.5 sm:p-5 rounded-2xl border"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
          >
            <FormattedAnswer content={pyq.modelAnswer} />
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <a
              href={assetUrl(pyq.paperPdf)}
              target="_blank"
              rel="noopener noreferrer"
              className="ui-btn ui-btn-tint ui-btn-sm"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{pyq.year} question paper (PDF)</span>
            </a>
            {onOpenTopic && pyq.topicId && (
              <button onClick={() => onOpenTopic(pyq.topicId)} className="ui-btn ui-btn-soft ui-btn-sm">
                <BookOpen className="w-3.5 h-3.5" style={{ color: 'var(--text-accent)' }} />
                <span>Study this topic</span>
              </button>
            )}
            <a
              href={pyq.officialSource}
              target="_blank"
              rel="noopener noreferrer"
              className="ui-btn ui-btn-ghost ui-btn-sm sm:ml-auto"
              style={{ color: 'var(--text-muted)' }}
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>IGNOU source</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
