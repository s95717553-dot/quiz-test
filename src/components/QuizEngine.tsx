'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import type { QuizQuestion } from '../data/questions';

type QuizResult = {
  score: number;
  elapsedSeconds: number;
};

type QuizEngineProps = {
  allQuestions: QuizQuestion[];
  userName: string;
  onComplete: (result: QuizResult) => void;
};

function shuffleQuestions(questions: QuizQuestion[]) {
  const shuffled = [...questions];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${minutes}:${remainder.toString().padStart(2, '0')}`;
}

export default function QuizEngine({ allQuestions, userName, onComplete }: QuizEngineProps) {
  const [selectedQuestions, setSelectedQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [penaltyActive, setPenaltyActive] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const shuffled = shuffleQuestions(allQuestions);
    const picked = shuffled.slice(0, 20);
    setSelectedQuestions(picked);
    setAnswers(Array(20).fill(''));
    setCurrentQuestionIndex(0);
    setElapsedSeconds(0);
    setStartTime(Date.now());
  }, [allQuestions]);

  useEffect(() => {
    if (startTime === null) return undefined;

    const timerId = window.setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [startTime]);

  const currentQuestion = selectedQuestions[currentQuestionIndex];
  const selectedAnswer = answers[currentQuestionIndex] ?? '';
  const progress = selectedQuestions.length
    ? ((currentQuestionIndex + 1) / selectedQuestions.length) * 100
    : 0;

  const handleOptionSelect = (option: string) => {
    const correctOption = currentQuestion.options[currentQuestion.correctIndex];
    const isCorrect = option === correctOption;

    setAnswers((prev) => {
      const next = [...prev];
      next[currentQuestionIndex] = option;
      return next;
    });

    if (!isCorrect) {
      setErrorMessage("Noto'g'ri javob berdingiz!");
      setPenaltyActive(true);
      if (currentQuestionIndex > 0) {
        setCurrentQuestionIndex((prev) => prev - 1);
      }
      window.setTimeout(() => {
        setPenaltyActive(false);
        setErrorMessage('');
      }, 700);
      return;
    }

    if (currentQuestionIndex < selectedQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      return;
    }

    const score = selectedQuestions.reduce((acc, question, index) => {
      const selected = index === currentQuestionIndex ? option : answers[index];
      return acc + (selected === question.options[question.correctIndex] ? 1 : 0);
    }, 0);

    onComplete({ score, elapsedSeconds });
  };

  const handleNext = () => {
    if (!selectedAnswer) return;

    if (currentQuestionIndex < selectedQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      return;
    }

    const score = selectedQuestions.reduce((acc, question, index) => {
      const selected = answers[index];
      return acc + (selected === question.options[question.correctIndex] ? 1 : 0);
    }, 0);

    onComplete({ score, elapsedSeconds });
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  if (!currentQuestion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="mx-auto mt-12 w-full max-w-2xl rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-2xl"
      >
        <p className="text-center text-slate-300">Savollar yuklanmoqda...</p>
      </motion.div>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={penaltyActive ? { x: [0, -10, 10, -10, 10, 0], backgroundColor: ['rgba(255,255,255,0.05)', 'rgba(220,38,38,0.14)', 'rgba(255,255,255,0.05)'] } : { opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="mx-auto mt-12 w-full max-w-4xl rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-2xl"
    >
      <div className="mb-6 space-y-4 rounded-[1.75rem] border border-slate-700/70 bg-slate-950/80 p-4 text-slate-300 shadow-inner shadow-slate-950/20">
        {errorMessage ? (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="rounded-3xl border border-rose-400/50 bg-rose-500/10 px-4 py-3 text-sm text-rose-100"
          >
            {errorMessage}
          </motion.div>
        ) : null}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-indigo-500/90">{userName} uchun shaxsiy test</p>
            <h3 className="mt-2 text-xl font-semibold text-slate-50">Savol {currentQuestionIndex + 1} / {selectedQuestions.length}</h3>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-4 py-2 text-sm text-slate-300">
            <Clock className="h-4 w-4 text-indigo-500" /> {formatTime(elapsedSeconds)}
          </div>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-700">
          <motion.div
            className="h-3 rounded-full bg-indigo-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-3xl font-semibold text-slate-50">{currentQuestion.question}</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedAnswer === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => handleOptionSelect(option)}
                className={`w-full rounded-3xl border px-6 py-4 text-left transition ${
                  isSelected
                    ? 'border-indigo-500 bg-indigo-500/20 text-indigo-100'
                    : 'border-slate-700/80 bg-slate-950/70 text-slate-200 hover:border-indigo-500/60 hover:bg-slate-900/80'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={handlePrev}
          disabled={currentQuestionIndex === 0}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-3xl bg-slate-700 px-6 py-3 text-base font-semibold text-slate-300 transition hover:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ChevronLeft className="h-4 w-4" /> Oldingi
        </button>
        <button
          type="button"
          onClick={handleNext}
          disabled={!selectedAnswer}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-3xl bg-indigo-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
        >
          {currentQuestionIndex < selectedQuestions.length - 1 ? 'Keyingi' : 'Natijani ko‘rish'}
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </motion.section>
  );
}
