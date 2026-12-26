import React, { useState } from 'react';
import { ANSWER_GUIDE_DATA } from '../data/answerGuideData';
import {
  Sparkles,
  Clock,
  PieChart,
  CheckCircle2,
  Award,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react';
import { PageHeader } from './ui';

export default function AnswerGuide() {
  const [activeGuideTab, setActiveGuideTab] = useState('matrix');
  const [selectedModelId, setSelectedModelId] = useState(ANSWER_GUIDE_DATA.modelAnswers[0].id);
  const activeModel =
    ANSWER_GUIDE_DATA.modelAnswers.find((m) => m.id === selectedModelId) ||
    ANSWER_GUIDE_DATA.modelAnswers[0];

  const guideTabs = [
    { id: 'matrix', label: 'Word & Time', icon: Clock },
    { id: 'blueprint', label: '4-Block Formula', icon: PieChart },
    { id: 'modelAnswers', label: 'Model Answers', icon: Award },
    { id: 'checklist', label: 'Exam Checklist', icon: CheckCircle2 },
  ];

  return (
    <div className="space-y-5 sm:space-y-6 animate-fadeIn">
      <PageHeader
        icon={Sparkles}
        eyebrow="Exam Guide"
        title="Answer Writing"
        highlight="Guide"
        subtitle="Word limits, a simple 4-block structure and a model answer that scores."
      />

      {/* Tabs */}
      <div className="ui-card p-1.5 grid grid-cols-2 sm:grid-cols-4 gap-1.5" role="tablist">
        {guideTabs.map((tab) => {
          const Icon = tab.icon;
          const isTabActive = activeGuideTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isTabActive}
              onClick={() => setActiveGuideTab(tab.id)}
              className="py-2 px-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5"
              style={{
                backgroundColor: isTabActive ? 'var(--primary-500)' : 'transparent',
                color: isTabActive ? '#ffffff' : 'var(--text-muted)',
                boxShadow: isTabActive ? '0 8px 18px -12px var(--primary-600)' : 'none',
              }}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Word & time matrix */}
      {activeGuideTab === 'matrix' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 animate-fadeIn">
          {ANSWER_GUIDE_DATA.markingRules.map((rule, idx) => (
            <div key={idx} className="ui-card p-4 sm:p-5 flex flex-col gap-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-2xl font-extrabold font-serif leading-none" style={{ color: 'var(--text-main)' }}>
                    {rule.marks} <span className="text-base font-bold">marks</span>
                  </p>
                  <p className="text-[11px] mt-1.5" style={{ color: 'var(--text-muted)' }}>
                    {rule.type}
                  </p>
                </div>
                <span className="ui-chip ui-chip-accent font-mono shrink-0">{rule.timeAllocation}</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="ui-soft p-2.5 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                    Word count
                  </p>
                  <p className="text-xs font-extrabold mt-1" style={{ color: 'var(--text-main)' }}>
                    {rule.wordLimit}
                  </p>
                </div>
                <div className="ui-soft p-2.5 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                    Target pages
                  </p>
                  <p className="text-xs font-extrabold mt-1" style={{ color: 'var(--text-main)' }}>
                    {rule.recommendedPages}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-muted)' }}>
                  Structure
                </p>
                <ul className="space-y-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                  {rule.structure.map((st, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-[6px] shrink-0"
                        style={{ backgroundColor: 'var(--primary-500)' }}
                      />
                      <span className="leading-relaxed">{st}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="mt-auto pt-2.5 text-[11px] leading-relaxed p-3 rounded-xl flex items-start gap-2"
                style={{
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--text-main)',
                }}
              >
                <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--text-accent)' }} />
                <span>
                  <strong style={{ color: 'var(--text-accent)' }}>Tip:</strong> {rule.proTip}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: 4-block blueprint */}
      {activeGuideTab === 'blueprint' && (
        <div className="space-y-3 animate-fadeIn">
          <p className="text-xs sm:text-sm px-0.5" style={{ color: 'var(--text-muted)' }}>
            Use these four blocks for every 10-mark and 20-mark answer.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {ANSWER_GUIDE_DATA.fourBlockFormula.map((blk) => (
              <div key={blk.step} className="ui-card ui-lift p-4 space-y-2.5 relative overflow-hidden">
                <span
                  className="absolute -right-1 -top-2 text-5xl font-extrabold font-serif select-none pointer-events-none"
                  style={{ color: 'var(--primary-500)', opacity: 0.14 }}
                >
                  {blk.step}
                </span>
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center font-mono font-bold text-xs border"
                  style={{
                    backgroundColor: 'var(--primary-light)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-accent)',
                  }}
                >
                  0{blk.step}
                </span>
                <h3 className="text-sm font-extrabold" style={{ color: 'var(--text-main)' }}>
                  {blk.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {blk.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Model answers */}
      {activeGuideTab === 'modelAnswers' && (
        <div className="ui-card p-4 sm:p-5 space-y-4 animate-fadeIn">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold" style={{ color: 'var(--text-main)' }}>
              Average vs Topper Answer
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Same knowledge — see why one gets 4/10 and the other scores 9.5/10.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {ANSWER_GUIDE_DATA.modelAnswers.map((ma) => {
              const isSelected = selectedModelId === ma.id;
              return (
                <button
                  key={ma.id}
                  onClick={() => setSelectedModelId(ma.id)}
                  className="px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold border transition-all active:scale-95"
                  style={{
                    backgroundColor: isSelected ? 'var(--primary-500)' : 'var(--bg-input)',
                    color: isSelected ? '#ffffff' : 'var(--text-main)',
                    borderColor: isSelected ? 'var(--primary-600)' : 'var(--border-color)',
                  }}
                  aria-pressed={isSelected}
                >
                  {ma.subject} · {ma.marks} marks
                </button>
              );
            })}
          </div>

          <div className="ui-soft p-3.5 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-main)' }}>
            <span className="font-bold" style={{ color: 'var(--text-accent)' }}>
              Question:{' '}
            </span>
            {activeModel.question}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
            {/* Average answer */}
            <div
              className="p-4 rounded-2xl border space-y-3"
              style={{ backgroundColor: 'var(--bg-input)', borderColor: 'rgba(244, 63, 94, 0.35)' }}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
                  <h3 className="text-xs sm:text-sm font-extrabold truncate text-rose-600 dark:text-rose-300">
                    Average answer
                  </h3>
                </div>
                <span className="ui-chip shrink-0 border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-300">
                  {activeModel.averageAnswer.score}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-[11px] sm:text-xs text-rose-700 dark:text-rose-200 leading-relaxed">
                <strong>Why it scores less:</strong> {activeModel.averageAnswer.feedback}
              </div>

              <div
                className="text-xs sm:text-[13px] leading-relaxed whitespace-pre-line p-3.5 rounded-xl border break-words"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-main)',
                }}
              >
                {activeModel.averageAnswer.text}
              </div>
            </div>

            {/* Topper answer */}
            <div
              className="p-4 rounded-2xl border space-y-3"
              style={{ backgroundColor: 'var(--bg-input)', borderColor: 'rgba(16, 185, 129, 0.35)' }}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Award className="w-4 h-4 text-emerald-500 shrink-0" />
                  <h3 className="text-xs sm:text-sm font-extrabold truncate text-emerald-600 dark:text-emerald-300">
                    Topper answer
                  </h3>
                </div>
                <span className="ui-chip shrink-0 border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
                  {activeModel.topperAnswer.score}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[11px] sm:text-xs text-emerald-800 dark:text-emerald-200 leading-relaxed">
                <strong>Why it scores high:</strong> {activeModel.topperAnswer.feedback}
              </div>

              <div
                className="text-xs sm:text-[13px] leading-relaxed whitespace-pre-line p-3.5 rounded-xl border break-words"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-main)',
                }}
              >
                {activeModel.topperAnswer.text}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Checklist */}
      {activeGuideTab === 'checklist' && (
        <div className="ui-card p-4 sm:p-5 animate-fadeIn">
          <div className="mb-3.5">
            <h2 className="text-lg sm:text-xl font-extrabold" style={{ color: 'var(--text-main)' }}>
              Exam Day Checklist
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Quick rules to remember inside the exam hall.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {ANSWER_GUIDE_DATA.examWritingChecklist.map((item, idx) => (
              <div key={idx} className="ui-soft p-3 sm:p-3.5 flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </span>
                <span
                  className="text-xs sm:text-[13px] leading-relaxed break-words"
                  style={{ color: 'var(--text-main)' }}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
