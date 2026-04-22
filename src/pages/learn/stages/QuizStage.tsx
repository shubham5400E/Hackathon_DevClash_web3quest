import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, ChevronRight, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { cn } from '@/src/utils/utils';

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizStageProps {
  questions: QuizQuestion[];
  onComplete: () => void;
}

export default function QuizStage({ questions, onComplete }: QuizStageProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | undefined>(undefined);
  const [isLocked, setIsLocked] = useState(false);
  const [score, setScore] = useState(0);
  const [showSummary, setShowSummary] = useState(false);

  const question = questions[currentIdx];
  const progress = ((currentIdx + (isLocked ? 1 : 0)) / questions.length) * 100;
  const isCorrect = selectedAnswer === question?.correctIndex;

  const handleSelect = (idx: number) => {
    if (isLocked) return;
    setSelectedAnswer(idx);
    setIsLocked(true);
    if (idx === question.correctIndex) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
      setSelectedAnswer(undefined);
      setIsLocked(false);
    } else {
      setShowSummary(true);
    }
  };

  if (showSummary) {
    const percent = Math.round((score / questions.length) * 100);
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center py-16 text-center"
      >
        <div className={cn(
          'mb-6 flex h-24 w-24 items-center justify-center rounded-full text-white',
          percent >= 60 ? 'bg-green-500' : 'bg-rose-500'
        )}>
          {percent >= 60 ? <CheckCircle size={48} /> : <XCircle size={48} />}
        </div>
        <h2 className="text-4xl font-black text-gray-900">
          {percent >= 60 ? 'Quiz Passed! 🎉' : 'Keep Studying 📚'}
        </h2>
        <p className="mt-2 text-gray-500">
          You got {score} out of {questions.length} correct ({percent}%)
        </p>
        <Button size="xl" className="mt-10 px-12" onClick={onComplete}>
          {percent >= 60 ? 'Continue →' : 'Complete Anyway →'}
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
          <Brain size={20} />
        </div>
        <div className="flex-1">
          <div className="mb-1 flex justify-between text-xs font-semibold text-gray-400">
            <span>Question {currentIdx + 1} of {questions.length}</span>
            <span>{Math.round(progress)}% done</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
            <motion.div
              className="h-full rounded-full bg-violet-500"
              animate={{ width: `${progress}%` }}
              transition={{ type: 'spring', stiffness: 80 }}
            />
          </div>
        </div>
      </div>

      {/* Question card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIdx}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          className="rounded-2xl border-2 border-gray-100 bg-white p-8 shadow-sm"
        >
          <p className="text-xl font-bold text-gray-900">{question.question}</p>

          <div className="mt-6 space-y-3">
            {question.options.map((opt, i) => {
              let style = 'border-gray-200 bg-white hover:border-violet-300 hover:bg-violet-50';
              if (isLocked) {
                if (i === question.correctIndex) style = 'border-green-400 bg-green-50 text-green-800';
                else if (i === selectedAnswer) style = 'border-rose-400 bg-rose-50 text-rose-800';
                else style = 'border-gray-100 bg-gray-50 text-gray-400';
              }

              return (
                <button
                  key={i}
                  onClick={() => handleSelect(i)}
                  disabled={isLocked}
                  className={cn(
                    'flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left text-sm font-medium transition-all duration-200',
                    style,
                    !isLocked && 'cursor-pointer'
                  )}
                >
                  <span className={cn(
                    'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 text-xs font-bold',
                    isLocked && i === question.correctIndex ? 'border-green-500 bg-green-500 text-white' :
                    isLocked && i === selectedAnswer ? 'border-rose-500 bg-rose-500 text-white' :
                    'border-gray-300 text-gray-500'
                  )}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {isLocked && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                'mt-6 rounded-xl p-4 text-sm',
                isCorrect ? 'bg-green-50 text-green-800' : 'bg-rose-50 text-rose-800'
              )}
            >
              <p className="font-bold mb-1">{isCorrect ? '✅ Correct!' : '❌ Not quite'}</p>
              <p>{question.explanation}</p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Next button */}
      {isLocked && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-end"
        >
          <Button size="xl" className="gap-2 px-10" onClick={handleNext}>
            {currentIdx < questions.length - 1 ? 'Next Question' : 'See Results'}{' '}
            <ChevronRight size={18} />
          </Button>
        </motion.div>
      )}
    </div>
  );
}
