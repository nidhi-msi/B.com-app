import React, { useMemo, useState } from 'react';
import { SYLLABUS_DATA, getAllTopics } from '../data/books/index.js';
import { ASSIGNMENTS_DATA, getAssignmentStats } from '../data/assignments/index.js';
import { getPyqStats } from '../data/pyqs/index.js';
import {
  PROGRAMME_META,
  PROGRAMME_STRUCTURE,
  SESSION_INFO,
} from '../data/programme.js';
import {
  BookOpen,
  FileText,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Play,
  CheckCircle2,
  ClipboardList,
  Download,
  Calendar,
  ChevronDown,
  GraduationCap,
  ExternalLink,
  Layers,
} from 'lucide-react';
import { ProgressRing, ProgressBar, IconTile } from './ui';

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

export default function Dashboard({
  onSelectSemSubject,
  onOpenTopic,
  setActiveTab,
  userProgress,
  onOpenAssignment,
  onOpenPyq,
}) {
  const allTopics = useMemo(() => getAllTopics(), []);
  const assignmentStats = useMemo(() => getAssignmentStats(), []);
  const pyqStats = useMemo(() => getPyqStats(), []);

  const [showAbout, setShowAbout] = useState(false);
  const [showDeadlineDetails, setShowDeadlineDetails] = useState(false);
  const [semFilter, setSemFilter] = useState('ALL');

  const totalSubjects = SYLLABUS_DATA.reduce((acc, sem) => acc + sem.subjects.length, 0);
  const totalTopics = allTopics.length;
  const totalPdfs = assignmentStats.courses + pyqStats.papers;

  const readTopics = userProgress?.readTopics || {};
  const studiedAssignments = userProgress?.studiedAssignmentQuestions || {};
  const completedTopics = userProgress?.completedTopics || {};
  const readCount = allTopics.filter((item) => readTopics[item.topic.id]).length;
  const studiedCount = ASSIGNMENTS_DATA.reduce(
    (sum, a) => sum + a.questions.filter((q) => studiedAssignments[q.id]).length,
    0
  );

  const validTopicIds = useMemo(() => new Set(allTopics.map((item) => item.topic.id)), [allTopics]);
  const quizDoneCount = Object.keys(completedTopics).filter((key) => validTopicIds.has(key)).length;

  const topicsPercent = totalTopics ? Math.round((readCount / totalTopics) * 100) : 0;
  const assignmentsPercent = assignmentStats.questions
    ? Math.round((studiedCount / assignmentStats.questions) * 100)
    : 0;
  const quizPercent = totalTopics ? Math.round((quizDoneCount / totalTopics) * 100) : 0;
  const overallPercent = Math.round(topicsPercent * 0.45 + assignmentsPercent * 0.35 + quizPercent * 0.2);
  const readinessLabel =
    overallPercent >= 75 ? 'Exam Ready' : overallPercent >= 40 ? 'On Track' : 'Getting Started';

  // Next unread topic across the first-year books
  const nextTopic =
    allTopics.find((item) => !readTopics[item.topic.id]) || allTopics[0] || null;

  const openBook = (semId, code) => {
    onSelectSemSubject(semId, code);
    setActiveTab('syllabus');
  };

  const openAssignment = (code) => {
    if (onOpenAssignment) onOpenAssignment(code);
    else setActiveTab('assignments');
  };

  const openPyq = (code) => {
    if (onOpenPyq) onOpenPyq(code);
    else setActiveTab('pyq');
  };

  const handleContinue = () => {
    if (!nextTopic) {
      setActiveTab('syllabus');
      return;
    }
    if (onOpenTopic) onOpenTopic(nextTopic.topic.id);
    else openBook(nextTopic.semId, nextTopic.subject.code);
  };

  const modes = [
    {
      id: 'books',
      title: 'Study Books',
      desc: 'Short notes, flip flashcards and quick topic quizzes.',
      meta: `${totalSubjects} courses · ${totalTopics} topics`,
      action: 'Open books',
      icon: BookOpen,
      tone: 'primary',
      onClick: () => setActiveTab('syllabus'),
    },
    {
      id: 'assignments',
      title: 'Assignments',
      desc: 'Every July 2026 question with a student-style answer.',
      meta: `${assignmentStats.questions} solved Qs · 30% weightage`,
      action: 'Open assignments',
      icon: ClipboardList,
      tone: 'amber',
      onClick: () => openAssignment('BCOC-131'),
    },
    {
      id: 'pyq',
      title: 'PYQ Bank',
      desc: 'Past TEE questions with model answers and official papers.',
      meta: `${pyqStats.solved} solved · ${pyqStats.papers} official papers`,
      action: 'Open PYQ bank',
      icon: FileText,
      tone: 'violet',
      onClick: () => setActiveTab('pyq'),
    },
  ];

  return (
    <div className="space-y-7 sm:space-y-9 animate-fadeIn">
      {/* Hero */}
      <section
        className="relative overflow-hidden rounded-3xl border p-5 sm:p-7 lg:p-8"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-color)',
          boxShadow: '0 20px 50px -34px rgba(0,0,0,0.45)',
        }}
      >
        <div
          className="absolute -top-24 -right-16 w-72 h-72 rounded-full blur-3xl pointer-events-none"
          style={{ backgroundColor: 'var(--primary-500)', opacity: 0.22 }}
        />
        <div
          className="absolute -bottom-28 -left-16 w-64 h-64 rounded-full blur-3xl pointer-events-none"
          style={{ backgroundColor: 'var(--gradient-mid)', opacity: 0.14 }}
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-8">
          <div className="flex-1 min-w-0 space-y-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="ui-eyebrow">
                <Sparkles className="w-3.5 h-3.5" />
                <span>IGNOU BCOMAPS</span>
              </span>
              <span className="text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>
                July 2026 batch · Semesters 3 &amp; 4
              </span>
            </div>

            <h1
              className="text-2xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight leading-[1.12]"
              style={{ color: 'var(--text-main)' }}
            >
              Learn BCOMAPS, <span className="gradient-text">one step at a time.</span>
            </h1>

            <p className="text-sm max-w-xl leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Short notes, solved assignments and past papers for your first IGNOU year — all in one
              calm place.
            </p>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button onClick={handleContinue} className="ui-btn ui-btn-primary px-5 py-3 text-sm">
                <Play className="w-4 h-4 fill-current" />
                <span>Continue learning</span>
              </button>
              <button
                onClick={() => openAssignment('BCOC-131')}
                className="ui-btn ui-btn-soft px-5 py-3 text-sm"
              >
                <ClipboardList className="w-4 h-4" style={{ color: 'var(--text-accent)' }} />
                <span>July 2026 assignments</span>
              </button>
            </div>

            {nextTopic && (
              <p className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                <span className="font-bold" style={{ color: 'var(--text-main)' }}>
                  Up next:
                </span>{' '}
                {nextTopic.subject.code} · {nextTopic.topic.title}
              </p>
            )}
          </div>

          {/* Readiness panel */}
          <div className="ui-soft p-4 sm:p-5 flex items-center gap-4 lg:w-[19rem] shrink-0">
            <ProgressRing value={overallPercent} size={74} stroke={6} labelClass="text-sm" />
            <div className="min-w-0">
              <p
                className="text-[10px] font-bold uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                Overall readiness
              </p>
              <p className="text-base font-extrabold" style={{ color: 'var(--text-main)' }}>
                {readinessLabel}
              </p>
              <p className="text-[11px] mt-0.5 leading-snug" style={{ color: 'var(--text-muted)' }}>
                {readCount}/{totalTopics} topics · {studiedCount}/{assignmentStats.questions} assignment Qs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Study modes */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
        {modes.map((mode) => {
          const Icon = mode.icon;
          return (
            <button
              key={mode.id}
              onClick={mode.onClick}
              className="ui-card ui-card-hover ui-lift p-4 sm:p-5 text-left group flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <IconTile icon={Icon} tone={mode.tone} className="w-10 h-10 rounded-xl" />
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center border transition-transform group-hover:translate-x-0.5"
                  style={{
                    backgroundColor: 'var(--bg-input)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-accent)',
                  }}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
              <div>
                <h2 className="text-base font-extrabold" style={{ color: 'var(--text-main)' }}>
                  {mode.title}
                </h2>
                <p className="text-xs leading-relaxed mt-1" style={{ color: 'var(--text-muted)' }}>
                  {mode.desc}
                </p>
              </div>
              <p
                className="text-[11px] font-bold mt-auto pt-1"
                style={{ color: 'var(--text-accent)' }}
              >
                {mode.meta}
              </p>
            </button>
          );
        })}
      </section>

      {/* Courses */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3.5">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold" style={{ color: 'var(--text-main)' }}>
              Your Courses
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              First IGNOU year · all 7 assignment courses
            </p>
          </div>

          <div
            className="inline-flex p-1 rounded-xl border self-start sm:self-auto"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
            role="tablist"
            aria-label="Filter courses by semester"
          >
            {[
              { id: 'ALL', label: 'All 7' },
              { id: 3, label: 'Sem 3' },
              { id: 4, label: 'Sem 4' },
            ].map((opt) => {
              const active = semFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSemFilter(opt.id)}
                  className="px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all"
                  style={{
                    backgroundColor: active ? 'var(--primary-500)' : 'transparent',
                    color: active ? '#ffffff' : 'var(--text-muted)',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
          {SYLLABUS_DATA.filter((sem) => semFilter === 'ALL' || sem.semId === semFilter).flatMap((sem) =>
            sem.subjects.map((sub) => {
              const totalTopicsInSub = countSubjectTopics(sub);
              const readInSub = countSubjectRead(sub, readTopics);
              const pct = totalTopicsInSub ? Math.round((readInSub / totalTopicsInSub) * 100) : 0;
              const complete = totalTopicsInSub > 0 && readInSub === totalTopicsInSub;

              return (
                <article key={sub.code} className="ui-card ui-card-hover ui-lift p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="px-2 py-0.5 rounded-md font-mono font-bold text-[11px] border"
                        style={{
                          backgroundColor: 'var(--primary-light)',
                          color: 'var(--text-accent)',
                          borderColor: 'var(--border-color)',
                        }}
                      >
                        {sub.code}
                      </span>
                      <span className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                        Sem {sem.semId} · {sub.credits} credits
                      </span>
                    </div>
                    {complete && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                  </div>

                  <div>
                    <h3
                      className="text-[15px] font-extrabold leading-snug"
                      style={{ color: 'var(--text-main)' }}
                    >
                      {sub.title}
                    </h3>
                    <div
                      className="flex items-center justify-between gap-2 mt-2.5 text-[11px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <span>
                        {readInSub}/{totalTopicsInSub} topics read
                      </span>
                      <span className="font-bold" style={{ color: 'var(--text-accent)' }}>
                        {pct}%
                      </span>
                    </div>
                    <ProgressBar value={pct} className="mt-1.5" />
                  </div>

                  <div className="flex items-center gap-1.5 mt-auto pt-1">
                    <button
                      onClick={() => openBook(sem.semId, sub.code)}
                      className="ui-btn ui-btn-tint ui-btn-sm flex-1"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Open book</span>
                    </button>
                    <button
                      onClick={() => openAssignment(sub.code)}
                      title={`${sub.code} assignments`}
                      aria-label={`Open ${sub.code} assignments`}
                      className="ui-btn ui-btn-soft ui-btn-sm !px-2.5"
                    >
                      <ClipboardList className="w-3.5 h-3.5" style={{ color: 'var(--text-accent)' }} />
                    </button>
                    <button
                      onClick={() => openPyq(sub.code)}
                      title={`${sub.code} PYQs`}
                      aria-label={`Open ${sub.code} PYQs`}
                      className="ui-btn ui-btn-soft ui-btn-sm !px-2.5"
                    >
                      <FileText className="w-3.5 h-3.5" style={{ color: 'var(--text-accent)' }} />
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>

      {/* Programme info + deadlines */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 items-start">
        {/* How BCOMAPS works */}
        <div className="ui-card p-4 sm:p-5">
          <button
            onClick={() => setShowAbout(!showAbout)}
            className="w-full flex items-center justify-between gap-3 text-left"
            aria-expanded={showAbout}
          >
            <span className="flex items-center gap-3 min-w-0">
              <IconTile icon={GraduationCap} tone="primary" className="w-10 h-10 rounded-xl" />
              <span className="min-w-0">
                <span
                  className="block text-sm font-extrabold"
                  style={{ color: 'var(--text-main)' }}
                >
                  How BCOMAPS works
                </span>
                <span className="block text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  Sem 1–2 = defence training · Sem 3–4 = first IGNOU courses
                </span>
              </span>
            </span>
            <ChevronDown
              className={`w-4 h-4 shrink-0 transition-transform ${showAbout ? 'rotate-180' : ''}`}
              style={{ color: 'var(--text-muted)' }}
            />
          </button>

          {showAbout && (
            <div className="mt-4 pt-4 ui-divider space-y-3 animate-fadeIn">
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                BCOMAPS is a 120-credit programme: <strong style={{ color: 'var(--text-main)' }}>60 credits from IGNOU</strong>{' '}
                and <strong style={{ color: 'var(--text-main)' }}>60 credits from defence skill training</strong>. Semesters 1
                &amp; 2 are defence training only — IGNOU commerce courses and assignments start in Semester 3.
              </p>
              <div className="space-y-2">
                {PROGRAMME_STRUCTURE.map((stage) => (
                  <div
                    key={stage.id}
                    className="ui-soft p-2.5 sm:p-3 flex items-center justify-between gap-3"
                    style={{
                      borderColor: stage.includedInApp ? 'var(--border-hover)' : 'var(--border-color)',
                    }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-7 h-7 rounded-lg flex items-center justify-center font-mono text-[10px] font-bold shrink-0"
                        style={{
                          backgroundColor: stage.includedInApp ? 'var(--primary-500)' : 'var(--primary-light)',
                          color: stage.includedInApp ? '#ffffff' : 'var(--text-accent)',
                        }}
                      >
                        S{stage.semester}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold" style={{ color: 'var(--text-main)' }}>
                          {stage.title}
                        </p>
                        <p className="text-[11px] mt-0.5 break-words" style={{ color: 'var(--text-muted)' }}>
                          {stage.summary}
                        </p>
                      </div>
                    </div>
                    <span className={`ui-chip shrink-0 ${stage.includedInApp ? 'ui-chip-accent' : ''}`}>
                      {stage.badge}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                <Layers className="w-3.5 h-3.5" style={{ color: 'var(--text-accent)' }} />
                <span>IGNOU 60 credits + Defence 60 credits = 120 credits</span>
              </p>
            </div>
          )}
        </div>

        <div className="space-y-3 sm:space-y-4">
          {/* Deadlines */}
          <div className="ui-card p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-3 min-w-0">
                <IconTile icon={Calendar} tone="amber" className="w-10 h-10 rounded-xl" />
                <div className="min-w-0">
                  <h2 className="text-sm font-extrabold" style={{ color: 'var(--text-main)' }}>
                    Assignment Deadlines
                  </h2>
                  <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    July 2026 batch · 30% weightage
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div
                className="p-3 rounded-xl border"
                style={{
                  backgroundColor: 'var(--primary-light)',
                  borderColor: 'var(--border-hover)',
                }}
              >
                <p
                  className="text-[10px] font-bold uppercase tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  PDF deadline (safer)
                </p>
                <p className="text-sm font-extrabold mt-1" style={{ color: 'var(--text-accent)' }}>
                  {SESSION_INFO.dueDatePdf}
                </p>
              </div>
              <div className="ui-soft p-3">
                <p
                  className="text-[10px] font-bold uppercase tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Online listing
                </p>
                <p className="text-sm font-extrabold mt-1" style={{ color: 'var(--text-main)' }}>
                  {SESSION_INFO.dueDateListing}
                </p>
              </div>
            </div>

            <p className="text-[11px] mt-2.5" style={{ color: 'var(--text-muted)' }}>
              Target: {SESSION_INFO.targetExam} · Valid {SESSION_INFO.validFrom} – {SESSION_INFO.validTo}
            </p>

            <button
              onClick={() => setShowDeadlineDetails(!showDeadlineDetails)}
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold"
              style={{ color: 'var(--text-accent)' }}
              aria-expanded={showDeadlineDetails}
            >
              <span>{showDeadlineDetails ? 'Hide deadline notes' : 'Read deadline notes'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${showDeadlineDetails ? 'rotate-180' : ''}`}
              />
            </button>

            {showDeadlineDetails && (
              <div
                className="mt-2.5 p-3 rounded-xl border text-[11px] leading-relaxed animate-fadeIn"
                style={{
                  backgroundColor: 'var(--bg-input)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-muted)',
                }}
              >
                {SESSION_INFO.note} BCOC-133, BCOC-134 and BEVAE-181 PDFs carry their own 2026
                validity dates — confirm the final date at your Study Centre.
              </div>
            )}

            <div className="flex items-center gap-2 mt-3.5">
              <button
                onClick={() => openAssignment('BCOC-131')}
                className="ui-btn ui-btn-primary ui-btn-sm flex-1"
              >
                <ClipboardList className="w-3.5 h-3.5" />
                <span>Open assignments</span>
              </button>
              <a
                href={PROGRAMME_META.assignmentPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="ui-btn ui-btn-soft ui-btn-sm"
              >
                <span>IGNOU portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Exam guide strip */}
          <button
            onClick={() => setActiveTab('answer-guide')}
            className="ui-card ui-card-hover w-full p-4 flex items-center justify-between gap-3 text-left group"
          >
            <span className="flex items-center gap-3 min-w-0">
              <IconTile icon={Sparkles} tone="violet" className="w-10 h-10 rounded-xl" />
              <span className="min-w-0">
                <span className="block text-sm font-extrabold" style={{ color: 'var(--text-main)' }}>
                  Exam Answer Guide
                </span>
                <span className="block text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  5, 10 &amp; 20-mark templates · time limits · topper answers
                </span>
              </span>
            </span>
            <ArrowRight
              className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5"
              style={{ color: 'var(--text-accent)' }}
            />
          </button>
        </div>
      </section>

      {/* Tiny footer note */}
      <p
        className="flex items-center justify-center gap-1.5 text-[11px] text-center pb-1"
        style={{ color: 'var(--text-muted)' }}
      >
        <Download className="w-3.5 h-3.5" />
        {totalPdfs} official IGNOU PDFs stored inside the app
      </p>
    </div>
  );
}
