import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, ChevronRight, Lightbulb, Sparkles, Zap } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { cn } from '@/src/utils/utils';

export interface TeachSection {
  heading: string;
  body: string;
  icon: string;
}

export interface TeachStageProps {
  title: string;
  description: string;
  content: string;
  sections: TeachSection[];
  keyFacts: string[];
  didYouKnow?: string;
  onComplete: () => void;
  onSkipToTask?: () => void;  // optional: jump directly to task stage
}

export default function TeachStage({
  title,
  description,
  content,
  sections,
  keyFacts,
  didYouKnow,
  onComplete,
  onSkipToTask,
}: TeachStageProps) {
  const [readSections, setReadSections] = useState<number[]>([]);

  const markRead = (idx: number) => {
    if (!readSections.includes(idx)) {
      setReadSections((prev) => [...prev, idx]);
    }
  };

  const allRead = readSections.length >= Math.min(sections.length, 1);

  return (
    <div className="space-y-8">
      {/* Hero intro */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 p-8 text-white shadow-xl"
      >
        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-indigo-400/20 blur-xl" />
        <div className="relative z-10">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-widest backdrop-blur-sm">
            <BookOpen size={12} /> Reading
          </div>
          <h2 className="text-3xl font-black">{title}</h2>
          <p className="mt-2 text-indigo-200">{description}</p>
          <p className="mt-4 text-sm leading-relaxed text-white/80">{content}</p>
        </div>
      </motion.div>

      {/* Sections */}
      {sections.map((sec, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.1 }}
          onClick={() => markRead(idx)}
          className={cn(
            'group cursor-pointer rounded-2xl border-2 p-6 transition-all duration-300',
            readSections.includes(idx)
              ? 'border-indigo-300 bg-indigo-50/60 shadow-md'
              : 'border-gray-200 bg-white hover:border-indigo-200 hover:shadow-sm'
          )}
        >
          <div className="flex items-start gap-4">
            <span className="text-3xl">{sec.icon}</span>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900">{sec.heading}</h3>
              <p className="mt-1 text-sm leading-relaxed text-gray-600">{sec.body}</p>
            </div>
            <div
              className={cn(
                'mt-1 flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all',
                readSections.includes(idx)
                  ? 'border-indigo-500 bg-indigo-500 text-white'
                  : 'border-gray-300 group-hover:border-indigo-300'
              )}
            >
              {readSections.includes(idx) && <ChevronRight size={12} />}
            </div>
          </div>
        </motion.div>
      ))}

      {/* Key facts */}
      {keyFacts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl border border-amber-200 bg-amber-50 p-6"
        >
          <div className="mb-4 flex items-center gap-2 text-amber-700">
            <Lightbulb size={18} />
            <span className="text-sm font-bold uppercase tracking-widest">Key Facts</span>
          </div>
          <ul className="space-y-2">
            {keyFacts.map((fact, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-amber-900">
                <span className="mt-0.5 font-bold text-amber-500">✦</span>
                {fact}
              </li>
            ))}
          </ul>
        </motion.div>
      )}

      {/* Did you know */}
      {didYouKnow && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex items-start gap-4 rounded-2xl border border-violet-200 bg-violet-50 p-6"
        >
          <Sparkles className="mt-0.5 shrink-0 text-violet-500" size={22} />
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-widest text-violet-500">Did You Know?</p>
            <p className="text-sm leading-relaxed text-violet-900">{didYouKnow}</p>
          </div>
        </motion.div>
      )}

      {/* CTA row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex flex-col gap-3 pt-4 sm:flex-row sm:justify-end"
      >
        {/* Skip straight to Task — only shown when a task exists */}
        {onSkipToTask && (
          <button
            onClick={onSkipToTask}
            className="flex items-center justify-center gap-2 rounded-xl border-2 border-indigo-200 bg-indigo-50 px-8 py-3 text-sm font-semibold text-indigo-600 transition hover:border-indigo-400 hover:bg-indigo-100"
          >
            <Zap size={16} /> Skip to Task
          </button>
        )}

        {/* Primary: go to quiz */}
        <Button
          size="xl"
          className="gap-2 px-10"
          onClick={onComplete}
        >
          I'm Ready — Take the Quiz <ChevronRight size={18} />
        </Button>
      </motion.div>
    </div>
  );
}
