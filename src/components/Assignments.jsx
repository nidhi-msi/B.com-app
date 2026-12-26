import React, { useEffect, useMemo, useState } from 'react';
import { ASSIGNMENTS_DATA, getAssignmentStats } from '../data/assignments/index.js';
import { PROGRAMME_META, SESSION_INFO } from '../data/programme.js';
import FormattedAnswer from './FormattedAnswer';
import { assetUrl } from '../utils/assetUrl.js';
import {
  Download,
  ExternalLink,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  Sparkles,
  AlertTriangle,
  BookOpen,
  Lightbulb,
  ClipboardList,
  Info,
  GraduationCap,
} from 'lucide-react';
import { PageHeader, ProgressBar, shortCourseTitle } from './ui';

export default function Assignments({
  userProgress,
  onToggleAssignmentQuestion,
  selectedCourse,
  setSelectedCourse,
  focusQuestionId,
  onClearFocus,
  onOpenBook,
}) {
  const [internalCourse, setInternalCourse] = useState('BCOC-131');
  const activeCode = selectedCourse || internalCourse;
  const setActiveCode = setSelectedCourse || setInternalCourse;

  const [expandedQuestionId, setExpandedQuestionId] = useState(null);
  const [showTips, setShowTips] = useState(false);
  const [showDeadlineNote, setShowDeadlineNote] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const stats = useMemo(() => getAssignmentStats(), []);
  const studied = userProgress?.studiedAssignmentQuestions || {};

  const activeAssignment =
    ASSIGNMENTS_DATA.find((a) => a.code === activeCode) || ASSIGNMENTS_DATA[0];

  // Open a specific question when navigated from global search
  useEffect(() => {
    if (!focusQuestionId) return;
    const parent = ASSIGNMENTS_DATA.find((a) => a.questions.some((q) => q.id === focusQuestionId));
    if (parent) {
      setActiveCode(parent.code);
      setExpandedQuestionId(focusQuestionId);
      if (onClearFocus) onClearFocus();
      setTimeout(() => {
        try {
          const el = document.getElementById(`assignment-question-${focusQuestionId}`);
          if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } catch (e) {}
      }, 140);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusQuestionId]);

  // Keep the active course pill visible in the horizontal picker (mobile)
  useEffect(() => {
    const el = document.getElementById(`assignment-course-pill-${activeAssignment.code}`);
    if (el && el.scrollIntoView) {
      try {
        el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      } catch (e) {}
    }
  }, [activeAssignment.code]);

  const activeStudiedCount = activeAssignment.questions.filter((q) => studied[q.id]).length;
  const activeTotalQuestions = activeAssignment.questions.length;
  const activePercent = activeTotalQuestions
    ? Math.round((activeStudiedCount / activeTotalQuestions) * 100)
    : 0;

  const allStudiedCount = ASSIGNMENTS_DATA.reduce(
    (sum, a) => sum + a.questions.filter((q) => studied[q.id]).length,
    0
  );

  // Build section groups (fallback to a single group if section names don't match)
  const groupedSections = useMemo(() => {
    const sections = activeAssignment.sections || [];
    const matched = sections
      .map((sec) => ({
        ...sec,
        questions: activeAssignment.questions.filter((q) => q.section === sec.title),
      }))
      .filter((sec) => sec.questions.length > 0);

    if (matched.length === 0) {
      return [
        {
          id: 'ALL',
          title: 'All Questions',
          instruction: 'Attempt all questions.',
          questions: activeAssignment.questions,
        },
      ];
    }
    return matched;
  }, [activeAssignment]);

  const tips = [
    {
      title: 'Attempt first, then compare.',
      text: 'Write your own answer in 10–15 minutes before opening the model answer.',
    },
    {
      title: 'Learn the structure, not the words.',
      text: 'Open with a definition, use numbered headings, add examples and close with a conclusion.',
    },
    {
      title: 'Rewrite in your own words.',
      text: 'IGNOU expects original handwritten assignments — use these answers as a study guide.',
    },
    {
      title: 'Submit properly.',
      text: 'On the cover page write your Enrolment No., Name, Programme Code (BCOMAPS), Course Code, Assignment Code and Study Centre. Keep the receipt.',
    },
  ];

  const detailRows = [
    ['Session', activeAssignment.session],
    ['Validity', activeAssignment.validity],
    ['Coverage', activeAssignment.coverage],
    ['Marks', `${activeAssignment.maxMarks} marks · ${activeAssignment.weightage} weightage`],
    ['PDF deadlines', activeAssignment.pdfDeadlines],
    ['Online listing', activeAssignment.listingDeadlines],
  ];

  return (
    <div className="space-y-5 sm:space-y-6 animate-fadeIn">
      <PageHeader
        icon={ClipboardList}
        eyebrow={`${PROGRAMME_META.code} · July 2026 batch`}
        title="Assignments"
        highlight="& Model Answers"
        subtitle="Official questions with student-style answers for all 7 courses."
      >
        <span className="ui-chip">{stats.questions} questions</span>
        <span className="ui-chip ui-chip-accent">30% weightage</span>
      </PageHeader>

      {/* Compact deadline strip */}
      <div className="space-y-2">
        <div className="ui-soft p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-start sm:items-center gap-2.5 min-w-0">
            <AlertTriangle className="w-4 h-4 shrink-0 text-amber-500 mt-0.5 sm:mt-0" />
            <p className="leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              <span className="font-bold" style={{ color: 'var(--text-main)' }}>
                Submit by {SESSION_INFO.dueDatePdf}
              </span>{' '}
              (PDF deadline) · Online listing: {SESSION_INFO.dueDateListing}
            </p>
          </div>
          <button
            onClick={() => setShowDeadlineNote(!showDeadlineNote)}
            className="inline-flex items-center gap-1 text-[11px] font-bold shrink-0 self-start sm:self-auto"
            style={{ color: 'var(--text-accent)' }}
            aria-expanded={showDeadlineNote}
          >
            <span>{showDeadlineNote ? 'Hide details' : 'Details'}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${showDeadlineNote ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
        {showDeadlineNote && (
          <div
            className="ui-soft p-3.5 text-[11px] sm:text-xs leading-relaxed animate-fadeIn"
            style={{ color: 'var(--text-muted)', borderRadius: '0.875rem' }}
          >
            {SESSION_INFO.note}
          </div>
        )}
      </div>

      {/* Course picker */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 px-0.5">
          <span
            className="text-[11px] font-bold uppercase tracking-wider"
            style={{ color: 'var(--text-muted)' }}
          >
            Choose course
          </span>
          <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
            {allStudiedCount}/{stats.questions} studied overall
          </span>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-0.5 px-0.5 pb-1">
          {ASSIGNMENTS_DATA.map((assignment) => {
            const isActive = assignment.code === activeAssignment.code;
            const doneCount = assignment.questions.filter((q) => studied[q.id]).length;
            const totalCount = assignment.questions.length;
            const complete = totalCount > 0 && doneCount === totalCount;

            return (
              <button
                key={assignment.code}
                id={`assignment-course-pill-${assignment.code}`}
                onClick={() => {
                  setActiveCode(assignment.code);
                  setExpandedQuestionId(null);
                  setShowDetails(false);
                }}
                className="shrink-0 flex flex-col items-start gap-0.5 px-3 py-2 rounded-xl border min-w-[126px] text-left transition-all active:scale-[0.98]"
                style={{
                  backgroundColor: isActive ? 'var(--primary-500)' : 'var(--bg-card)',
                  borderColor: isActive ? 'var(--primary-600)' : 'var(--border-color)',
                  boxShadow: isActive ? '0 8px 18px -12px var(--primary-600)' : 'none',
                }}
                aria-pressed={isActive}
              >
                <span className="w-full flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-[11px] font-bold"
                    style={{ color: isActive ? '#ffffff' : 'var(--text-accent)' }}
                  >
                    {assignment.code}
                  </span>
                  {complete ? (
                    <CheckCircle2
                      className="w-3.5 h-3.5 shrink-0"
                      style={{ color: isActive ? '#ffffff' : '#10b981' }}
                    />
                  ) : (
                    <span
                      className="text-[10px] font-mono"
                      style={{ color: isActive ? 'rgba(255,255,255,0.85)' : 'var(--text-muted)' }}
                    >
                      {doneCount}/{totalCount}
                    </span>
                  )}
                </span>
                <span
                  className="text-[11px] font-semibold whitespace-nowrap"
                  style={{ color: isActive ? '#ffffff' : 'var(--text-main)' }}
                >
                  {shortCourseTitle(assignment.code, assignment.title)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active assignment summary */}
      <div className="ui-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="min-w-0 space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="ui-chip ui-chip-accent font-mono">{activeAssignment.code}</span>
              <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                {activeAssignment.assignmentCode}
              </span>
            </div>
            <h2
              className="text-lg sm:text-2xl font-extrabold leading-tight"
              style={{ color: 'var(--text-main)' }}
            >
              {activeAssignment.title}
            </h2>
            <div className="flex flex-wrap gap-2 pt-0.5">
              <span className="ui-chip">{activeAssignment.maxMarks} marks</span>
              <span className="ui-chip">{activeAssignment.weightage} weightage</span>
              <span className="ui-chip hidden sm:inline-flex">{activeAssignment.coverage}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={assetUrl(activeAssignment.pdfPath)}
              target="_blank"
              rel="noopener noreferrer"
              className="ui-btn ui-btn-primary"
            >
              <Download className="w-4 h-4" />
              <span>Official PDF</span>
            </a>
            {onOpenBook && (
              <button
                onClick={() => onOpenBook(activeAssignment.code)}
                className="ui-btn ui-btn-soft"
              >
                <BookOpen className="w-4 h-4" style={{ color: 'var(--text-accent)' }} />
                <span>Read book</span>
              </button>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span style={{ color: 'var(--text-muted)' }}>Questions studied</span>
            <span className="font-bold" style={{ color: 'var(--text-accent)' }}>
              {activeStudiedCount}/{activeTotalQuestions} · {activePercent}%
            </span>
          </div>
          <ProgressBar
            value={activePercent}
            color={activePercent === 100 ? '#10b981' : undefined}
          />
        </div>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="ui-btn ui-btn-soft ui-btn-sm"
            aria-expanded={showDetails}
          >
            <Info className="w-3.5 h-3.5" style={{ color: 'var(--text-accent)' }} />
            <span>{showDetails ? 'Hide details' : 'Assignment details'}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${showDetails ? 'rotate-180' : ''}`}
            />
          </button>
          <button
            onClick={() => setShowTips(!showTips)}
            className="ui-btn ui-btn-ghost ui-btn-sm"
            style={{ color: 'var(--text-muted)' }}
            aria-expanded={showTips}
          >
            <Lightbulb className="w-3.5 h-3.5" style={{ color: 'var(--text-accent)' }} />
            <span>How to use these answers</span>
          </button>
          <a
            href={activeAssignment.officialPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ui-btn ui-btn-ghost ui-btn-sm sm:ml-auto"
            style={{ color: 'var(--text-muted)' }}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>IGNOU source</span>
          </a>
        </div>

        {showDetails && (
          <div className="ui-soft p-3.5 sm:p-4 space-y-3 animate-fadeIn">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
              {detailRows.map(([label, value]) => (
                <div key={label}>
                  <dt
                    className="text-[10px] font-bold uppercase tracking-wider"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {label}
                  </dt>
                  <dd className="mt-0.5 leading-relaxed" style={{ color: 'var(--text-main)' }}>
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <div
              className="flex items-start gap-2 p-2.5 rounded-xl border text-[11px] leading-relaxed"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-muted)',
              }}
            >
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
              <span>{activeAssignment.deadlineNote}</span>
            </div>
          </div>
        )}

        {showTips && (
          <div className="ui-soft p-3.5 sm:p-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px] sm:text-xs leading-relaxed animate-fadeIn">
            {tips.map((tip, idx) => (
              <div key={tip.title} className="flex items-start gap-2.5">
                <span
                  className="w-5 h-5 rounded-md flex items-center justify-center font-mono font-bold text-[10px] shrink-0"
                  style={{ backgroundColor: 'var(--primary-light)', color: 'var(--text-accent)' }}
                >
                  {idx + 1}
                </span>
                <span style={{ color: 'var(--text-muted)' }}>
                  <strong style={{ color: 'var(--text-main)' }}>{tip.title}</strong> {tip.text}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Sections + questions */}
      {groupedSections.map((section) => {
        const sectionMarks = section.questions.reduce((sum, q) => sum + (q.marks || 0), 0);
        return (
          <section key={section.id} className="space-y-2.5">
            <div className="flex items-center justify-between gap-3 px-1 pt-1">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="w-1 h-6 rounded-full shrink-0"
                  style={{ backgroundColor: 'var(--primary-500)' }}
                />
                <div className="min-w-0">
                  <h2
                    className="text-sm sm:text-[15px] font-extrabold"
                    style={{ color: 'var(--text-main)' }}
                  >
                    {section.title}
                  </h2>
                  <p className="text-[11px] leading-snug" style={{ color: 'var(--text-muted)' }}>
                    {section.instruction}
                  </p>
                </div>
              </div>
              <span className="ui-chip shrink-0">
                {section.questions.length} Qs · {sectionMarks} marks
              </span>
            </div>

            {section.questions.map((q) => {
              const isExpanded = expandedQuestionId === q.id;
              const isStudied = !!studied[q.id];
              const shortNumber = String(q.number || '').replace(/^Q/i, '');

              return (
                <div
                  key={q.id}
                  id={`assignment-question-${q.id}`}
                  className="ui-card overflow-hidden"
                  style={{
                    borderColor: isExpanded ? 'var(--border-hover)' : 'var(--border-color)',
                  }}
                >
                  {/* Question header */}
                  <div
                    onClick={() => setExpandedQuestionId(isExpanded ? null : q.id)}
                    className="p-3.5 sm:p-4 cursor-pointer flex items-start gap-3"
                    role="button"
                    tabIndex={0}
                    aria-expanded={isExpanded}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setExpandedQuestionId(isExpanded ? null : q.id);
                      }
                    }}
                  >
                    <span
                      className="w-8 h-8 rounded-lg flex items-center justify-center font-mono text-[11px] font-bold shrink-0 mt-0.5"
                      style={{
                        backgroundColor: isExpanded ? 'var(--primary-500)' : 'var(--primary-light)',
                        color: isExpanded ? '#ffffff' : 'var(--text-accent)',
                      }}
                    >
                      {shortNumber}
                    </span>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="ui-chip ui-chip-accent">{q.marks} marks</span>
                        {isStudied && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="w-3 h-3" />
                            Studied
                          </span>
                        )}
                      </div>
                      <h3
                        className="text-[13px] sm:text-sm font-semibold leading-relaxed break-words"
                        style={{ color: 'var(--text-main)' }}
                      >
                        {q.question}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onToggleAssignmentQuestion) onToggleAssignmentQuestion(q.id);
                        }}
                        className="w-8 h-8 rounded-full flex items-center justify-center border transition-all active:scale-95"
                        style={{
                          backgroundColor: isStudied ? 'rgba(16, 185, 129, 0.12)' : 'var(--bg-input)',
                          borderColor: isStudied ? 'rgba(16, 185, 129, 0.45)' : 'var(--border-color)',
                          color: isStudied ? '#10b981' : 'var(--text-muted)',
                        }}
                        title={isStudied ? 'Mark as not studied' : 'Mark as studied'}
                        aria-label={isStudied ? `Mark ${q.number} as not studied` : `Mark ${q.number} as studied`}
                        aria-pressed={isStudied}
                      >
                        {isStudied ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <Circle className="w-4 h-4" />
                        )}
                      </button>
                      <span
                        className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{
                          backgroundColor: isExpanded ? 'var(--primary-light)' : 'transparent',
                          color: 'var(--text-accent)',
                        }}
                        aria-hidden="true"
                      >
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </span>
                    </div>
                  </div>

                  {/* Answer */}
                  {isExpanded && (
                    <div
                      className="p-3.5 sm:p-5 border-t space-y-3 sm:space-y-4 animate-fadeIn"
                      style={{
                        backgroundColor: 'var(--bg-input)',
                        borderColor: 'var(--border-color)',
                      }}
                    >
                      <div
                        className="flex items-center gap-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider"
                        style={{ color: 'var(--text-accent)' }}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Model answer</span>
                      </div>

                      <div
                        className="p-3.5 sm:p-5 rounded-2xl border"
                        style={{
                          backgroundColor: 'var(--bg-card)',
                          borderColor: 'var(--border-color)',
                        }}
                      >
                        <FormattedAnswer content={q.answer} />
                      </div>

                      {q.tip && (
                        <div
                          className="p-3 rounded-xl border flex items-start gap-2.5 text-[11px] sm:text-xs leading-relaxed"
                          style={{
                            backgroundColor: 'var(--primary-light)',
                            borderColor: 'var(--border-hover)',
                            color: 'var(--text-main)',
                          }}
                        >
                          <Lightbulb
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: 'var(--text-accent)' }}
                          />
                          <span>
                            <strong style={{ color: 'var(--text-accent)' }}>Exam tip:</strong> {q.tip}
                          </span>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          Rewrite this answer in your own words before submitting.
                        </p>
                        <button
                          onClick={() => onToggleAssignmentQuestion && onToggleAssignmentQuestion(q.id)}
                          className="ui-btn ui-btn-sm"
                          style={{
                            backgroundColor: isStudied
                              ? 'rgba(16, 185, 129, 0.12)'
                              : 'var(--bg-card)',
                            borderColor: isStudied
                              ? 'rgba(16, 185, 129, 0.45)'
                              : 'var(--border-color)',
                            color: isStudied ? '#10b981' : 'var(--text-main)',
                          }}
                        >
                          {isStudied ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <Circle className="w-3.5 h-3.5" />
                          )}
                          <span>{isStudied ? 'Studied' : 'Mark as studied'}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </section>
        );
      })}

      {/* Footer note */}
      <div
        className="ui-soft p-3 flex items-start gap-2.5 text-[11px] leading-relaxed"
        style={{ color: 'var(--text-muted)' }}
      >
        <GraduationCap className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--text-accent)' }} />
        <span>
          <strong style={{ color: 'var(--text-main)' }}>Note:</strong> These are study-oriented model
          answers, not official IGNOU solutions. Verify legal provisions, tax rates and numerical
          workings with your latest study material.
        </span>
      </div>
    </div>
  );
}
