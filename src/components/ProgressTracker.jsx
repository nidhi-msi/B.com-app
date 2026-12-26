import React, { useMemo } from 'react';
import { SYLLABUS_DATA, getAllTopics } from '../data/books/index.js';
import { ASSIGNMENTS_DATA, getAssignmentStats } from '../data/assignments/index.js';
import { getPyqStats } from '../data/pyqs/index.js';
import {
  Trophy,
  BookOpen,
  TrendingUp,
  ClipboardList,
  FileText,
  CheckCircle2,
  Sparkles,
  Layers,
} from 'lucide-react';
import { PageHeader, ProgressRing, ProgressBar, IconTile, shortCourseTitle } from './ui';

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

export default function ProgressTracker({ userProgress, onSelectSemSubject, setActiveTab, onOpenAssignment }) {
  const allTopics = useMemo(() => getAllTopics(), []);
  const assignmentStats = useMemo(() => getAssignmentStats(), []);
  const pyqStats = useMemo(() => getPyqStats(), []);

  const readTopics = userProgress?.readTopics || {};
  const studiedAssignments = userProgress?.studiedAssignmentQuestions || {};
  const completedTopicsMap = userProgress?.completedTopics || {};

  const totalTopicsCount = allTopics.length;
  const readTopicsCount = allTopics.filter((item) => readTopics[item.topic.id]).length;
  const topicsPercent = totalTopicsCount
    ? Math.min(100, Math.round((readTopicsCount / totalTopicsCount) * 100))
    : 0;

  const validTopicIds = useMemo(() => new Set(allTopics.map((item) => item.topic.id)), [allTopics]);
  // Ignore leftover quiz keys from older course datasets saved in localStorage
  const completedTopicKeys = Object.keys(completedTopicsMap).filter((key) => validTopicIds.has(key));
  const quizAttemptedTopics = completedTopicKeys.length;
  const quizPercent = totalTopicsCount
    ? Math.min(100, Math.round((quizAttemptedTopics / totalTopicsCount) * 100))
    : 0;

  let totalScorePoints = 0;
  let totalMaxScorePoints = 0;
  completedTopicKeys.forEach((key) => {
    const item = completedTopicsMap[key];
    if (item && item.score !== undefined && item.total) {
      totalScorePoints += item.score;
      totalMaxScorePoints += item.total;
    }
  });
  const accuracyPercent =
    totalMaxScorePoints > 0
      ? Math.min(100, Math.round((totalScorePoints / totalMaxScorePoints) * 100))
      : 0;

  const studiedAssignmentCount = ASSIGNMENTS_DATA.reduce(
    (sum, a) => sum + a.questions.filter((q) => studiedAssignments[q.id]).length,
    0
  );
  const assignmentsPercent = assignmentStats.questions
    ? Math.min(100, Math.round((studiedAssignmentCount / assignmentStats.questions) * 100))
    : 0;

  const overallPercent = Math.round(
    topicsPercent * 0.45 + assignmentsPercent * 0.35 + quizPercent * 0.2
  );
  const readinessLabel =
    overallPercent >= 75 ? 'Exam Ready' : overallPercent >= 40 ? 'On Track' : 'Getting Started';

  const metrics = [
    {
      label: 'Topics read',
      icon: BookOpen,
      tone: 'primary',
      value: readTopicsCount,
      suffix: `/ ${totalTopicsCount}`,
      sub: `${topicsPercent}% of first-year books`,
      percent: topicsPercent,
      color: undefined,
    },
    {
      label: 'Quiz accuracy',
      icon: TrendingUp,
      tone: 'emerald',
      value: `${accuracyPercent}%`,
      suffix: '',
      sub: `${totalScorePoints}/${totalMaxScorePoints} points · ${quizAttemptedTopics} topic${
        quizAttemptedTopics === 1 ? '' : 's'
      } quizzed`,
      percent: accuracyPercent,
      color: '#10b981',
    },
    {
      label: 'Assignments studied',
      icon: ClipboardList,
      tone: 'amber',
      value: studiedAssignmentCount,
      suffix: `/ ${assignmentStats.questions} Qs`,
      sub: `${assignmentsPercent}% of July 2026 TMA questions`,
      percent: assignmentsPercent,
      color: '#f59e0b',
    },
  ];

  return (
    <div className="space-y-5 sm:space-y-6 animate-fadeIn">
      <PageHeader
        icon={Trophy}
        eyebrow="Student Analytics"
        title="Your"
        highlight="Progress"
        subtitle="Topics read, quizzes and assignments — saved automatically on this device."
      />

      {/* Overview */}
      <section className="ui-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
        <div className="flex items-center gap-4 min-w-0 flex-1">
          <ProgressRing value={overallPercent} size={78} stroke={6} labelClass="text-sm" />
          <div className="min-w-0">
            <p className="text-[10px] uppercase font-bold tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Overall readiness
            </p>
            <p className="text-lg sm:text-xl font-extrabold" style={{ color: 'var(--text-main)' }}>
              {readinessLabel}
            </p>
            <p className="text-[11px] sm:text-xs mt-0.5 leading-snug" style={{ color: 'var(--text-muted)' }}>
              {readTopicsCount}/{totalTopicsCount} topics · {studiedAssignmentCount}/{assignmentStats.questions}{' '}
              assignment Qs · {userProgress?.quizCompletedCount || 0} quiz attempt
              {(userProgress?.quizCompletedCount || 0) === 1 ? '' : 's'}
            </p>
          </div>
        </div>

        <div
          className="flex flex-wrap sm:flex-col gap-x-4 gap-y-1.5 shrink-0 sm:border-l sm:pl-5"
          style={{ borderColor: 'var(--border-color)' }}
        >
          {[
            ['Reading', '45%', 'var(--primary-500)'],
            ['Assignments', '35%', '#f59e0b'],
            ['Quizzes', '20%', '#10b981'],
          ].map(([label, weight, color]) => (
            <span
              key={label}
              className="inline-flex items-center gap-2 text-[11px]"
              style={{ color: 'var(--text-muted)' }}
            >
              <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: color }} />
              <span>
                {label} <strong style={{ color: 'var(--text-main)' }}>{weight}</strong>
              </span>
            </span>
          ))}
        </div>
      </section>

      {/* Metric cards */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div key={metric.label} className="ui-card p-4 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <IconTile icon={Icon} tone={metric.tone} className="w-8 h-8 rounded-lg" />
                <span
                  className="text-[11px] font-bold uppercase tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {metric.label}
                </span>
              </div>
              <div className="flex items-baseline gap-1.5 flex-wrap">
                <span className="text-2xl font-extrabold font-serif" style={{ color: 'var(--text-main)' }}>
                  {metric.value}
                </span>
                {metric.suffix && (
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {metric.suffix}
                  </span>
                )}
              </div>
              <ProgressBar value={metric.percent} color={metric.color} />
              <p className="text-[11px] leading-snug" style={{ color: 'var(--text-muted)' }}>
                {metric.sub}
              </p>
            </div>
          );
        })}
      </section>

      {/* Course breakdown */}
      <section>
        <div className="flex items-end justify-between gap-2 mb-3">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold" style={{ color: 'var(--text-main)' }}>
              Courses
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Tap a course to keep reading, or the icon to open its assignment.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 items-start">
          {SYLLABUS_DATA.map((sem) => {
            let semTopics = 0;
            let semReadTopics = 0;
            sem.subjects.forEach((sub) => {
              semTopics += countSubjectTopics(sub);
              semReadTopics += countSubjectRead(sub, readTopics);
            });
            const semPercent = semTopics ? Math.min(100, Math.round((semReadTopics / semTopics) * 100)) : 0;

            return (
              <div key={sem.semId} className="ui-card p-4 space-y-3">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-extrabold" style={{ color: 'var(--text-main)' }}>
                        {sem.semTitle}
                      </h3>
                      <span className="ui-chip">{sem.subjects.length} courses</span>
                    </div>
                    <span className="text-xs font-mono font-bold" style={{ color: 'var(--text-accent)' }}>
                      {semPercent}% read
                    </span>
                  </div>
                  <ProgressBar value={semPercent} />
                </div>

                <div className="space-y-1.5">
                  {sem.subjects.map((sub) => {
                    const total = countSubjectTopics(sub);
                    const read = countSubjectRead(sub, readTopics);
                    const subPct = total ? Math.round((read / total) * 100) : 0;
                    const isComplete = total > 0 && read === total;
                    const assignment = ASSIGNMENTS_DATA.find((a) => a.code === sub.code);
                    const assignmentDone = assignment
                      ? assignment.questions.filter((q) => studiedAssignments[q.id]).length
                      : 0;
                    const assignmentTotal = assignment?.questions.length || 0;

                    return (
                      <div key={sub.code} className="ui-soft flex items-center gap-2 p-2.5">
                        <button
                          onClick={() => {
                            onSelectSemSubject(sem.semId, sub.code);
                            setActiveTab('syllabus');
                          }}
                          className="flex-1 min-w-0 text-left"
                          title={`Open ${sub.title}`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="flex items-center gap-2 min-w-0">
                              <span
                                className="font-mono text-[11px] font-bold shrink-0"
                                style={{ color: 'var(--text-accent)' }}
                              >
                                {sub.code}
                              </span>
                              <span
                                className="text-xs font-bold truncate"
                                style={{ color: 'var(--text-main)' }}
                              >
                                {shortCourseTitle(sub.code, sub.title)}
                              </span>
                            </span>
                            <span className="flex items-center gap-1.5 shrink-0">
                              {isComplete && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                              <span className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
                                {read}/{total} read
                              </span>
                            </span>
                          </div>
                          <ProgressBar
                            value={subPct}
                            color={isComplete ? '#10b981' : undefined}
                            className="mt-2 !h-1"
                          />
                        </button>

                        <button
                          onClick={() => {
                            if (onOpenAssignment) onOpenAssignment(sub.code);
                            else setActiveTab('assignments');
                          }}
                          className="shrink-0 w-10 h-10 rounded-lg border flex flex-col items-center justify-center transition-all active:scale-95"
                          style={{
                            backgroundColor: 'var(--bg-card)',
                            borderColor: 'var(--border-color)',
                            color: 'var(--text-accent)',
                          }}
                          title={`${sub.code} assignments (${assignmentDone}/${assignmentTotal} studied)`}
                          aria-label={`Open ${sub.code} assignments`}
                        >
                          <ClipboardList className="w-3.5 h-3.5" />
                          <span
                            className="text-[9px] font-mono font-bold leading-none mt-0.5"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {assignmentDone}/{assignmentTotal}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom row */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 items-start">
        <div className="ui-card p-4 sm:p-5 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <IconTile icon={FileText} tone="violet" className="w-10 h-10 rounded-xl" />
            <div className="min-w-0">
              <h2 className="text-sm font-extrabold" style={{ color: 'var(--text-main)' }}>
                PYQ Practice
              </h2>
              <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                {pyqStats.solved} solved questions · {pyqStats.papers} official papers
              </p>
            </div>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Practise descriptive answers and BEVAE-181 MCQs from Dec 2024, June 2025, Dec 2025 and
            June 2026 TEE sessions.
          </p>
          <button
            onClick={() => setActiveTab('pyq')}
            className="ui-btn ui-btn-primary ui-btn-sm self-start"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Open PYQ bank</span>
          </button>
        </div>

        <div className="ui-card p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-3">
            <IconTile icon={Sparkles} tone="amber" className="w-10 h-10 rounded-xl" />
            <h2 className="text-sm font-extrabold" style={{ color: 'var(--text-main)' }}>
              Quick Study Routine
            </h2>
          </div>
          <ul className="space-y-2 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            <li className="flex items-start gap-2.5">
              <BookOpen className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--text-accent)' }} />
              <span>Read a topic → flip its flashcards → take the quiz → mark it read.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <ClipboardList className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--text-accent)' }} />
              <span>After each unit, practise one matching assignment answer in writing.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Layers className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--text-accent)' }} />
              <span>In the last month, solve PYQs under timed conditions using the Exam Guide.</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
