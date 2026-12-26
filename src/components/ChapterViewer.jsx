import React, { useEffect, useState } from 'react';
import {
  Lightbulb,
  Zap,
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  Layers,
  RotateCcw,
  Eye,
  EyeOff,
  Clock,
  HelpCircle,
} from 'lucide-react';

const FONT_SIZES = [
  { id: 'sm', label: 'A−', className: 'text-xs sm:text-sm' },
  { id: 'md', label: 'A', className: 'text-sm sm:text-[15px] md:text-base' },
  { id: 'lg', label: 'A+', className: 'text-base sm:text-lg md:text-[19px]' },
];

export default function ChapterViewer({
  topic,
  chapter,
  subject,
  pyqCount = 0,
  isRead = false,
  onToggleRead,
  prevItem,
  nextItem,
  onPrevTopic,
  onNextTopic,
  hasPrev = false,
  hasNext = false,
}) {
  const [fontSize, setFontSize] = useState('md');
  const [flippedCards, setFlippedCards] = useState({});

  useEffect(() => {
    setFlippedCards({});
  }, [topic?.id]);

  if (!topic) {
    return (
      <div className="p-6 text-xs" style={{ color: 'var(--text-muted)' }}>
        Select a topic to begin studying.
      </div>
    );
  }

  const activeFont = FONT_SIZES.find((f) => f.id === fontSize) || FONT_SIZES[1];
  const flashcards = topic.flashcards || [];
  const readMinutes = Math.max(1, Math.round(String(topic.content || '').split(/\s+/).length / 180));

  const toggleCard = (index) => {
    setFlippedCards((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <article className="ui-card p-4 sm:p-6 lg:p-7 space-y-5 sm:space-y-6 animate-fadeIn">
      {/* Topic header */}
      <header className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0 text-[11px]">
            <span className="ui-chip ui-chip-accent font-mono shrink-0">
              {subject.code} · Unit {chapter.number}
            </span>
            <span className="truncate hidden sm:inline" style={{ color: 'var(--text-muted)' }}>
              {chapter.title}
            </span>
          </div>

          <div
            className="flex items-center gap-0.5 p-1 rounded-xl border shrink-0"
            style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-color)' }}
            role="group"
            aria-label="Reading font size"
          >
            {FONT_SIZES.map((size) => {
              const active = fontSize === size.id;
              return (
                <button
                  key={size.id}
                  onClick={() => setFontSize(size.id)}
                  className="px-2 py-0.5 rounded-lg text-[11px] font-bold transition-all"
                  style={{
                    backgroundColor: active ? 'var(--primary-500)' : 'transparent',
                    color: active ? '#ffffff' : 'var(--text-muted)',
                  }}
                  title={`Reading text size: ${size.id === 'sm' ? 'Small' : size.id === 'md' ? 'Medium' : 'Large'}`}
                  aria-pressed={active}
                >
                  {size.label}
                </button>
              );
            })}
          </div>
        </div>

        <h2
          className="text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold leading-tight break-words"
          style={{ color: 'var(--text-main)' }}
        >
          {topic.title}
        </h2>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onToggleRead && onToggleRead(topic.id)}
            className="ui-btn ui-btn-sm"
            style={{
              backgroundColor: isRead ? 'rgba(16, 185, 129, 0.12)' : 'var(--bg-input)',
              borderColor: isRead ? 'rgba(16, 185, 129, 0.4)' : 'var(--border-color)',
              color: isRead ? '#10b981' : 'var(--text-main)',
            }}
            aria-pressed={isRead}
          >
            {isRead ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
            <span>{isRead ? 'Read' : 'Mark as read'}</span>
          </button>
          <span className="ui-chip">
            <Clock className="w-3 h-3" />
            {readMinutes} min read
          </span>
          {topic.quiz?.length > 0 && (
            <span className="ui-chip">
              <HelpCircle className="w-3 h-3" />
              {topic.quiz.length} quiz Qs
            </span>
          )}
          {pyqCount > 0 && (
            <span className="ui-chip">
              {pyqCount} PYQ{pyqCount === 1 ? '' : 's'}
            </span>
          )}
        </div>
      </header>

      {/* Notes */}
      <div
        className={`leading-relaxed sm:leading-8 whitespace-pre-line break-words ${activeFont.className}`}
        style={{ color: 'var(--text-main)' }}
      >
        {topic.content}
      </div>

      {/* Memory trick + example */}
      {(topic.mnemonic || topic.example) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {topic.mnemonic && (
            <div
              className="p-4 rounded-2xl border"
              style={{ backgroundColor: 'var(--primary-light)', borderColor: 'var(--border-hover)' }}
            >
              <div
                className="flex items-center gap-1.5 mb-1.5 text-[11px] font-bold uppercase tracking-wider"
                style={{ color: 'var(--text-accent)' }}
              >
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>Memory trick</span>
              </div>
              <p
                className="text-xs sm:text-sm font-semibold leading-relaxed break-words"
                style={{ color: 'var(--text-main)' }}
              >
                {topic.mnemonic}
              </p>
            </div>
          )}

          {topic.example && (
            <div className="ui-soft p-4">
              <div
                className="flex items-center gap-1.5 mb-1.5 text-[11px] font-bold uppercase tracking-wider"
                style={{ color: 'var(--text-accent)' }}
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Real-world example</span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed break-words" style={{ color: 'var(--text-muted)' }}>
                {topic.example}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Key formulas & rules */}
      {topic.keyFormulas && topic.keyFormulas.length > 0 && (
        <section className="ui-soft p-4">
          <h4
            className="text-[11px] font-bold uppercase tracking-wider mb-2.5"
            style={{ color: 'var(--text-accent)' }}
          >
            Key formulas &amp; rules
          </h4>
          <ul className="space-y-1.5">
            {topic.keyFormulas.map((form, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-xs sm:text-[13px] leading-relaxed break-words"
                style={{ color: 'var(--text-main)' }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0 mt-[7px]"
                  style={{ backgroundColor: 'var(--primary-500)' }}
                />
                <span className="font-mono">{form}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Flashcards */}
      {flashcards.length > 0 && (
        <section className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h4
              className="text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5"
              style={{ color: 'var(--text-accent)' }}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Flashcards</span>
              <span className="font-medium normal-case tracking-normal" style={{ color: 'var(--text-muted)' }}>
                · tap to reveal
              </span>
            </h4>
            <button
              onClick={() => setFlippedCards({})}
              className="ui-btn ui-btn-soft ui-btn-sm"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {flashcards.map((card, idx) => {
              const isFlipped = !!flippedCards[idx];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleCard(idx)}
                  className="text-left p-3.5 rounded-2xl border transition-all active:scale-[0.99] flex flex-col gap-2 min-h-[96px]"
                  style={{
                    backgroundColor: isFlipped ? 'var(--primary-light)' : 'var(--bg-input)',
                    borderColor: isFlipped ? 'var(--border-hover)' : 'var(--border-color)',
                  }}
                  aria-expanded={isFlipped}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[10px] font-mono font-bold uppercase tracking-wider"
                      style={{ color: isFlipped ? 'var(--text-accent)' : 'var(--text-muted)' }}
                    >
                      {isFlipped ? 'Answer' : `Question ${idx + 1}`}
                    </span>
                    {isFlipped ? (
                      <EyeOff className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-accent)' }} />
                    ) : (
                      <Eye className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
                    )}
                  </div>
                  <p
                    className="text-xs sm:text-sm font-semibold leading-snug break-words"
                    style={{ color: 'var(--text-main)' }}
                  >
                    {isFlipped ? card.back : card.front}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Previous / Next topic */}
      {(hasPrev || hasNext) && (
        <nav
          className="pt-4 sm:pt-5 ui-divider grid grid-cols-2 gap-2.5 sm:gap-3"
          aria-label="Topic navigation"
        >
          <button
            onClick={onPrevTopic}
            disabled={!hasPrev}
            className="ui-btn ui-btn-soft !justify-start !p-3 text-left disabled:opacity-40 disabled:cursor-not-allowed min-w-0"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" style={{ color: 'var(--text-accent)' }} />
            <span className="min-w-0">
              <span
                className="block text-[10px] uppercase font-bold tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                Previous
              </span>
              <span
                className="block text-[11px] sm:text-xs font-semibold truncate"
                style={{ color: 'var(--text-main)' }}
              >
                {prevItem?.topic?.title || 'Back'}
              </span>
            </span>
          </button>

          <button
            onClick={onNextTopic}
            disabled={!hasNext}
            className="ui-btn ui-btn-soft !justify-end !p-3 text-right disabled:opacity-40 disabled:cursor-not-allowed min-w-0"
            style={{
              backgroundColor: hasNext ? 'var(--primary-light)' : 'var(--bg-input)',
              borderColor: hasNext ? 'var(--border-hover)' : 'var(--border-color)',
            }}
          >
            <span className="min-w-0">
              <span
                className="block text-[10px] uppercase font-bold tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                Next
              </span>
              <span
                className="block text-[11px] sm:text-xs font-bold truncate"
                style={{ color: hasNext ? 'var(--text-accent)' : 'var(--text-main)' }}
              >
                {nextItem?.topic?.title || 'Continue'}
              </span>
            </span>
            <ChevronRight className="w-4 h-4 shrink-0" style={{ color: 'var(--text-accent)' }} />
          </button>
        </nav>
      )}
    </article>
  );
}
