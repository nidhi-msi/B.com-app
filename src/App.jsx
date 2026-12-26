import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import MobileTabBar from './components/MobileTabBar';
import Dashboard from './components/Dashboard';
import SyllabusExplorer from './components/SyllabusExplorer';
import Assignments from './components/Assignments';
import PYQBank from './components/PYQBank';
import AnswerGuide from './components/AnswerGuide';
import ProgressTracker from './components/ProgressTracker';
import { SYLLABUS_DATA, getAllTopics } from './data/books/index.js';
import { ASSIGNMENTS_DATA } from './data/assignments/index.js';
import { SOLVED_PYQS, PYQ_PAPERS } from './data/pyqs/index.js';
import { assetUrl } from './utils/assetUrl.js';
import { Search, BookOpen, FileText, ArrowRight, Layers, ClipboardList, Download } from 'lucide-react';

function makeDefaultProgress() {
  return {
    quizCompletedCount: 0,
    completedSubjects: [],
    completedTopics: {},
    readTopics: {},
    studiedAssignmentQuestions: {},
  };
}

function loadProgress() {
  try {
    const saved = localStorage.getItem('ignou_bcom_progress');
    if (!saved) return makeDefaultProgress();
    const parsed = JSON.parse(saved);
    return {
      ...makeDefaultProgress(),
      ...parsed,
      completedSubjects: Array.isArray(parsed.completedSubjects) ? parsed.completedSubjects : [],
      completedTopics: parsed.completedTopics || {},
      readTopics: parsed.readTopics || {},
      studiedAssignmentQuestions: parsed.studiedAssignmentQuestions || {},
    };
  } catch (e) {
    return makeDefaultProgress();
  }
}

const RESULT_META = {
  subject: { label: 'Course', icon: BookOpen },
  topic: { label: 'Book Topic', icon: Layers },
  assignment: { label: 'Assignment', icon: ClipboardList },
  pyq: { label: 'Solved PYQ', icon: FileText },
  paper: { label: 'Official Paper', icon: Download },
};

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedSem, setSelectedSem] = useState(3);
  const [selectedSubject, setSelectedSubject] = useState('BCOC-131');
  const [selectedAssignment, setSelectedAssignment] = useState('BCOC-131');
  const [pyqSubjectFilter, setPyqSubjectFilter] = useState(null);
  const [focusTopicId, setFocusTopicId] = useState(null);
  const [focusAssignmentQuestion, setFocusAssignmentQuestion] = useState(null);
  const [focusPyqId, setFocusPyqId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Theme & Mode Persistence (falcon | toast | asparagus | indigo)
  const [currentTheme, setCurrentTheme] = useState(() => {
    try {
      return localStorage.getItem('ignou_bcom_theme') || 'falcon';
    } catch (e) {
      return 'falcon';
    }
  });

  const [colorMode, setColorMode] = useState(() => {
    try {
      return localStorage.getItem('ignou_bcom_mode') || 'dark';
    } catch (e) {
      return 'dark';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('ignou_bcom_theme', currentTheme);
      localStorage.setItem('ignou_bcom_mode', colorMode);
    } catch (e) {}
  }, [currentTheme, colorMode]);

  // User Progress Persistence
  const [userProgress, setUserProgress] = useState(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem('ignou_bcom_progress', JSON.stringify(userProgress));
    } catch (e) {}
  }, [userProgress]);

  // Jump back to the top whenever the main section changes
  useEffect(() => {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    } catch (e) {}
  }, [activeTab]);

  const handleQuizComplete = (topicId, score, total) => {
    setUserProgress((prev) => ({
      ...prev,
      quizCompletedCount: (prev.quizCompletedCount || 0) + 1,
      completedTopics: {
        ...(prev.completedTopics || {}),
        [topicId]: { score, total, timestamp: Date.now() },
      },
    }));
  };

  const handleToggleTopicRead = (topicId) => {
    setUserProgress((prev) => {
      const readTopics = { ...(prev.readTopics || {}) };
      if (readTopics[topicId]) delete readTopics[topicId];
      else readTopics[topicId] = Date.now();
      return { ...prev, readTopics };
    });
  };

  const handleToggleAssignmentQuestion = (questionId) => {
    setUserProgress((prev) => {
      const studied = { ...(prev.studiedAssignmentQuestions || {}) };
      if (studied[questionId]) delete studied[questionId];
      else studied[questionId] = Date.now();
      return { ...prev, studiedAssignmentQuestions: studied };
    });
  };

  const handleSelectSemSubject = (semId, subCode) => {
    setSelectedSem(semId);
    setSelectedSubject(subCode);
    setFocusTopicId(null);
  };

  const handleNavTab = (tabId) => {
    if (tabId === 'pyq') {
      setPyqSubjectFilter(null);
      setFocusPyqId(null);
    }
    if (tabId === 'syllabus') setFocusTopicId(null);
    if (tabId === 'assignments') setFocusAssignmentQuestion(null);
    setSearchQuery('');
    setActiveTab(tabId);
  };

  const handleOpenBookByCode = (code) => {
    for (const sem of SYLLABUS_DATA) {
      const subject = sem.subjects.find((s) => s.code === code);
      if (subject) {
        setSelectedSem(sem.semId);
        setSelectedSubject(code);
        setFocusTopicId(null);
        setActiveTab('syllabus');
        return;
      }
    }
    setActiveTab('syllabus');
  };

  const handleOpenTopic = (topicId) => {
    const item = getAllTopics().find((entry) => entry.topic.id === topicId);
    if (!item) return;
    setSelectedSem(item.semId);
    setSelectedSubject(item.subject.code);
    setFocusTopicId(topicId);
    setSearchQuery('');
    setActiveTab('syllabus');
  };

  const handleOpenAssignment = (code, questionId = null) => {
    setSelectedAssignment(code || 'BCOC-131');
    setFocusAssignmentQuestion(questionId);
    setSearchQuery('');
    setActiveTab('assignments');
  };

  const handleOpenPyqSubject = (code) => {
    setPyqSubjectFilter(code || null);
    setFocusPyqId(null);
    setSearchQuery('');
    setActiveTab('pyq');
  };

  // Global search across courses, topics, assignments, solved PYQs and official papers
  const searchResults = useMemo(() => {
    const raw = searchQuery.trim().toLowerCase();
    if (raw.length < 2) return [];
    const results = [];

    // Courses
    SYLLABUS_DATA.forEach((sem) => {
      sem.subjects.forEach((sub) => {
        if (
          sub.code.toLowerCase().includes(raw) ||
          sub.title.toLowerCase().includes(raw) ||
          (sub.description || '').toLowerCase().includes(raw)
        ) {
          results.push({
            type: 'subject',
            semId: sem.semId,
            code: sub.code,
            title: `${sub.title} — ${sub.code}`,
            subtitle: `Semester ${sem.semId} course • ${sub.chapters.length} units`,
          });
        }
      });
    });

    // Book topics
    getAllTopics().forEach(({ semId, subject, chapter, topic }) => {
      const hay = `${topic.title} ${topic.content} ${topic.mnemonic || ''} ${(topic.keyFormulas || []).join(' ')} ${
        topic.example || ''
      }`.toLowerCase();
      if (hay.includes(raw)) {
        results.push({
          type: 'topic',
          semId,
          code: subject.code,
          topicId: topic.id,
          title: topic.title,
          subtitle: `${subject.code} • Unit ${chapter.number}: ${chapter.title}`,
        });
      }
    });

    // Assignment questions
    ASSIGNMENTS_DATA.forEach((assignment) => {
      assignment.questions.forEach((q) => {
        const hay = `${assignment.code} ${assignment.title} ${q.question} ${q.answer}`.toLowerCase();
        if (hay.includes(raw)) {
          results.push({
            type: 'assignment',
            code: assignment.code,
            questionId: q.id,
            title: `${assignment.code} • ${assignment.title} — ${q.number} (${q.marks} marks)`,
            subtitle: q.question.length > 190 ? `${q.question.slice(0, 190)}…` : q.question,
          });
        }
      });
    });

    // Solved PYQs
    SOLVED_PYQS.forEach((pyq) => {
      const hay = `${pyq.courseCode} ${pyq.session} ${pyq.question} ${pyq.modelAnswer || ''}`.toLowerCase();
      if (hay.includes(raw)) {
        results.push({
          type: 'pyq',
          code: pyq.courseCode,
          pyqId: pyq.id,
          title: `${pyq.courseCode} • ${pyq.year} ${pyq.questionNo || ''} — ${pyq.question.slice(0, 110)}${
            pyq.question.length > 110 ? '…' : ''
          }`,
          subtitle: `Solved past question • ${pyq.marks} mark${pyq.marks === 1 ? '' : 's'} • ${pyq.session} TEE`,
        });
      }
    });

    // Official question papers
    PYQ_PAPERS.forEach((paper) => {
      const hay = `${paper.courseCode} ${paper.courseTitle} ${paper.session} ${paper.year}`.toLowerCase();
      if (hay.includes(raw)) {
        results.push({
          type: 'paper',
          url: paper.pdfPath,
          title: `${paper.courseCode} — ${paper.year} TEE Question Paper (PDF)`,
          subtitle: `${paper.courseTitle} • Semester ${paper.semId} • Official IGNOU paper`,
        });
      }
    });

    return results.slice(0, 45);
  }, [searchQuery]);

  const handleSearchResultClick = (res) => {
    if (res.type === 'subject') {
      handleSelectSemSubject(res.semId, res.code);
      setSearchQuery('');
      setActiveTab('syllabus');
    } else if (res.type === 'topic') {
      handleOpenTopic(res.topicId);
    } else if (res.type === 'assignment') {
      handleOpenAssignment(res.code, res.questionId);
    } else if (res.type === 'pyq') {
      setPyqSubjectFilter(null);
      setFocusPyqId(res.pyqId);
      setSearchQuery('');
      setActiveTab('pyq');
    } else if (res.type === 'paper') {
      try {
        window.open(assetUrl(res.url), '_blank', 'noopener,noreferrer');
      } catch (e) {}
    }
  };

  return (
    <div
      className={`theme-${currentTheme} ${colorMode} min-h-screen flex flex-col font-sans transition-colors duration-300 relative`}
      style={{ backgroundColor: 'var(--bg-app)', color: 'var(--text-main)' }}
    >
      {/* Soft ambient background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-40 -right-24 w-[30rem] h-[30rem] rounded-full blur-3xl"
          style={{ backgroundColor: 'var(--primary-500)', opacity: 0.1 }}
        />
        <div
          className="absolute top-1/2 -left-32 w-[26rem] h-[26rem] rounded-full blur-3xl"
          style={{ backgroundColor: 'var(--gradient-mid)', opacity: 0.07 }}
        />
      </div>

      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleNavTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        userProgress={userProgress}
        currentTheme={currentTheme}
        setCurrentTheme={setCurrentTheme}
        colorMode={colorMode}
        setColorMode={setColorMode}
      />

      {/* Main Content Workspace */}
      <div className="relative z-10 flex-1 max-w-6xl w-full mx-auto pb-safe md:pb-12 px-3 sm:px-6 lg:px-8 pt-4 sm:pt-7">
        <main className="min-w-0">
          {/* Global Search Results */}
          {searchQuery && searchQuery.trim().length >= 2 ? (
            <div className="space-y-4 sm:space-y-5 animate-fadeIn">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="ui-eyebrow">
                    <Search className="w-3.5 h-3.5" />
                    <span>Search</span>
                  </span>
                  <h1 className="text-xl sm:text-2xl font-extrabold mt-1.5 truncate" style={{ color: 'var(--text-main)' }}>
                    Results for &ldquo;{searchQuery}&rdquo;
                  </h1>
                </div>
                <span className="ui-chip shrink-0" style={{ color: 'var(--text-accent)' }}>
                  {searchResults.length} found
                </span>
              </div>

              {searchResults.length === 0 ? (
                <div className="ui-card p-8 text-center text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                  Nothing matched your search. Try a course code, topic or keyword like &ldquo;gratuity&rdquo;.
                </div>
              ) : (
                <>
                  {searchResults.length >= 45 && (
                    <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      Showing the first 45 results — add more keywords to narrow them down.
                    </p>
                  )}
                  <div className="space-y-2">
                    {searchResults.map((res, i) => {
                      const meta = RESULT_META[res.type] || RESULT_META.topic;
                      const Icon = meta.icon;
                      return (
                        <div
                          key={`${res.type}-${i}`}
                          onClick={() => handleSearchResultClick(res)}
                          className="ui-card ui-card-hover p-3.5 sm:p-4 cursor-pointer flex items-center justify-between gap-3 group"
                        >
                          <div className="flex items-start gap-3 min-w-0 flex-1">
                            <span
                              className="w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 mt-0.5"
                              style={{ backgroundColor: 'var(--primary-light)', borderColor: 'var(--border-color)', color: 'var(--text-accent)' }}
                            >
                              <Icon className="w-4 h-4" />
                            </span>
                            <div className="space-y-0.5 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span
                                  className="px-1.5 py-0.5 rounded font-mono font-bold text-[10px]"
                                  style={{ backgroundColor: 'var(--primary-light)', color: 'var(--text-accent)' }}
                                >
                                  {res.code || meta.label}
                                </span>
                                <span className="text-[10px] uppercase font-bold tracking-wide" style={{ color: 'var(--text-muted)' }}>
                                  {meta.label}
                                </span>
                              </div>
                              <h3 className="text-[13px] sm:text-sm font-bold leading-snug break-words" style={{ color: 'var(--text-main)' }}>
                                {res.title}
                              </h3>
                              {res.subtitle && (
                                <p className="text-[11px] sm:text-xs leading-relaxed break-words line-clamp-2" style={{ color: 'var(--text-muted)' }}>
                                  {res.subtitle}
                                </p>
                              )}
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-all" style={{ color: 'var(--text-accent)' }} />
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              {activeTab === 'dashboard' && (
                <Dashboard
                  onSelectSemSubject={handleSelectSemSubject}
                  onOpenTopic={handleOpenTopic}
                  setActiveTab={handleNavTab}
                  userProgress={userProgress}
                  onOpenAssignment={handleOpenAssignment}
                  onOpenPyq={handleOpenPyqSubject}
                />
              )}

              {activeTab === 'syllabus' && (
                <SyllabusExplorer
                  selectedSem={selectedSem}
                  setSelectedSem={setSelectedSem}
                  selectedSubject={selectedSubject}
                  setSelectedSubject={setSelectedSubject}
                  onQuizComplete={handleQuizComplete}
                  onToggleRead={handleToggleTopicRead}
                  userProgress={userProgress}
                  focusTopicId={focusTopicId}
                  onClearFocus={() => setFocusTopicId(null)}
                  onOpenFullPyq={() => {
                    setPyqSubjectFilter(null);
                    setFocusPyqId(null);
                    setActiveTab('pyq');
                  }}
                />
              )}

              {activeTab === 'assignments' && (
                <Assignments
                  userProgress={userProgress}
                  onToggleAssignmentQuestion={handleToggleAssignmentQuestion}
                  selectedCourse={selectedAssignment}
                  setSelectedCourse={setSelectedAssignment}
                  focusQuestionId={focusAssignmentQuestion}
                  onClearFocus={() => setFocusAssignmentQuestion(null)}
                  onOpenBook={handleOpenBookByCode}
                />
              )}

              {activeTab === 'pyq' && (
                <PYQBank
                  filterSubject={pyqSubjectFilter}
                  focusPyqId={focusPyqId}
                  onClearFocus={() => setFocusPyqId(null)}
                  onOpenTopic={handleOpenTopic}
                />
              )}

              {activeTab === 'answer-guide' && <AnswerGuide />}

              {activeTab === 'progress' && (
                <ProgressTracker
                  userProgress={userProgress}
                  onSelectSemSubject={handleSelectSemSubject}
                  setActiveTab={handleNavTab}
                  onOpenAssignment={handleOpenAssignment}
                />
              )}
            </>
          )}
        </main>
      </div>

      {/* Mobile Sticky Bottom Tab Bar */}
      <MobileTabBar activeTab={activeTab} setActiveTab={handleNavTab} />
    </div>
  );
}
