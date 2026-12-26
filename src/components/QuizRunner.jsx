import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { HelpCircle, CheckCircle2, XCircle, RotateCcw, Award, ArrowRight, Sparkles } from 'lucide-react';
import { ProgressBar } from './ui';

const shuffleQuestions = (list) => {
  if (!list || list.length === 0) return [];
  return list.map((q) => {
    const optionsWithFlag = q.options.map((opt, idx) => ({
      text: opt,
      isCorrect: idx === q.correctIndex,
    }));

    for (let i = optionsWithFlag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [optionsWithFlag[i], optionsWithFlag[j]] = [optionsWithFlag[j], optionsWithFlag[i]];
    }

    return {
      ...q,
      options: optionsWithFlag.map((item) => item.text),
      correctIndex: optionsWithFlag.findIndex((item) => item.isCorrect),
    };
  });
};

export default function QuizRunner({ quizList, topicTitle, onQuizComplete }) {
  const [activeQuestions, setActiveQuestions] = useState(() => shuffleQuestions(quizList));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    setActiveQuestions(shuffleQuestions(quizList));
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsCompleted(false);
  }, [quizList]);

  if (!activeQuestions || activeQuestions.length === 0) {
    return (
      <div className="ui-card p-6 sm:p-8 text-center space-y-3">
        <span
          className="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center"
          style={{ backgroundColor: 'var(--primary-light)', color: 'var(--text-accent)' }}
        >
          <HelpCircle className="w-6 h-6" />
        </span>
        <h3 className="text-base sm:text-lg font-extrabold" style={{ color: 'var(--text-main)' }}>
          No quiz questions yet
        </h3>
        <p className="text-xs max-w-sm mx-auto leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          This topic doesn&apos;t have a quiz right now. Read the notes and try the linked PYQs instead.
        </p>
      </div>
    );
  }

  const currentQ = activeQuestions[currentIndex];

  const handleSelectOption = (idx) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    if (idx === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < activeQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsCompleted(true);
      if (onQuizComplete) {
        // `score` already includes the current (last) question's result
        onQuizComplete(score, activeQuestions.length);
      }
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 },
        });
      } catch (e) {}
    }
  };

  const handleRestart = () => {
    setActiveQuestions(shuffleQuestions(quizList));
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsCompleted(false);
  };

  if (isCompleted) {
    const finalScore = score;
    const total = activeQuestions.length;
    const percentage = Math.round((finalScore / total) * 100);

    return (
      <div className="ui-card p-6 sm:p-8 text-center space-y-5 animate-fadeIn">
        <span
          className="w-16 h-16 sm:w-18 sm:h-18 mx-auto rounded-2xl flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, var(--primary-light), var(--bg-input))',
            border: '1px solid var(--border-color)',
          }}
        >
          <Award className="w-8 h-8 text-amber-500" />
        </span>

        <div>
          <span className="ui-eyebrow">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Quiz complete</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-2.5" style={{ color: 'var(--text-main)' }}>
            Score: {finalScore} / {total} <span className="gradient-text">({percentage}%)</span>
          </h2>
          <p className="text-xs mt-1 truncate max-w-sm mx-auto" style={{ color: 'var(--text-muted)' }}>
            Topic: {topicTitle}
          </p>
        </div>

        <div className="ui-soft p-3.5 max-w-md mx-auto text-xs leading-relaxed">
          {percentage >= 80 ? (
            <p className="font-bold text-emerald-600 dark:text-emerald-400">
              Outstanding — you&apos;ve mastered this topic.
            </p>
          ) : percentage >= 50 ? (
            <p className="font-bold text-amber-600 dark:text-amber-400">
              Good job — review the notes once more to reach 100%.
            </p>
          ) : (
            <p className="font-semibold" style={{ color: 'var(--text-muted)' }}>
              Keep going — re-read the notes and try again.
            </p>
          )}
        </div>

        <div className="flex justify-center">
          <button onClick={handleRestart} className="ui-btn ui-btn-primary px-6 py-3 text-sm">
            <RotateCcw className="w-4 h-4" />
            <span>Retake quiz</span>
          </button>
        </div>
      </div>
    );
  }

  const progressPercent = ((currentIndex + (isAnswered ? 1 : 0)) / activeQuestions.length) * 100;

  return (
    <div className="ui-card p-4 sm:p-6 space-y-4 sm:space-y-5 animate-fadeIn">
      {/* Header */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p
              className="text-[11px] font-bold uppercase tracking-wider"
              style={{ color: 'var(--text-accent)' }}
            >
              Question {currentIndex + 1} of {activeQuestions.length}
            </p>
            <p className="text-xs truncate mt-0.5" style={{ color: 'var(--text-muted)' }}>
              {topicTitle}
            </p>
          </div>
          <span className="ui-chip ui-chip-accent font-mono shrink-0">Score {score}</span>
        </div>
        <ProgressBar value={progressPercent} />
      </div>

      {/* Question */}
      <div className="ui-soft p-4">
        <h3
          className="text-sm sm:text-base md:text-lg font-bold leading-snug break-words"
          style={{ color: 'var(--text-main)' }}
        >
          {currentQ.question}
        </h3>
      </div>

      {/* Options */}
      <div className="space-y-2.5">
        {currentQ.options.map((opt, idx) => {
          let optionStyle = {
            backgroundColor: 'var(--bg-input)',
            borderColor: 'var(--border-color)',
            color: 'var(--text-main)',
          };

          if (isAnswered) {
            if (idx === currentQ.correctIndex) {
              optionStyle = {
                backgroundColor: 'rgba(16, 185, 129, 0.12)',
                borderColor: 'rgba(16, 185, 129, 0.5)',
                color: 'var(--text-main)',
              };
            } else if (idx === selectedOption) {
              optionStyle = {
                backgroundColor: 'rgba(244, 63, 94, 0.12)',
                borderColor: 'rgba(244, 63, 94, 0.5)',
                color: 'var(--text-main)',
              };
            }
          }

          return (
            <button
              key={idx}
              disabled={isAnswered}
              onClick={() => handleSelectOption(idx)}
              className="w-full text-left p-3 sm:p-3.5 rounded-xl border transition-all flex items-center justify-between gap-2 text-xs sm:text-sm font-medium active:scale-[0.99] disabled:cursor-default"
              style={optionStyle}
            >
              <span className="flex items-center gap-2.5 sm:gap-3 flex-1 min-w-0">
                <span
                  className="w-6 h-6 rounded-lg flex items-center justify-center font-mono text-[11px] font-bold shrink-0 border"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-muted)',
                  }}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="break-words leading-snug">{opt}</span>
              </span>

              {isAnswered && idx === currentQ.correctIndex && (
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500 shrink-0" />
              )}
              {isAnswered && idx === selectedOption && idx !== currentQ.correctIndex && (
                <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-rose-500 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {isAnswered && (
        <div
          className="p-4 rounded-2xl border text-xs sm:text-sm space-y-1.5 animate-fadeIn"
          style={{
            backgroundColor: 'var(--primary-light)',
            borderColor: 'var(--border-hover)',
            color: 'var(--text-main)',
          }}
        >
          <div
            className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px] sm:text-[11px]"
            style={{ color: 'var(--text-accent)' }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Explanation</span>
          </div>
          <p className="leading-relaxed break-words" style={{ color: 'var(--text-main)' }}>
            {currentQ.explanation}
          </p>
        </div>
      )}

      {/* Next */}
      {isAnswered && (
        <div className="flex justify-end">
          <button onClick={handleNext} className="ui-btn ui-btn-primary px-6 py-3 text-sm w-full sm:w-auto">
            <span>{currentIndex === activeQuestions.length - 1 ? 'Finish quiz' : 'Next question'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
