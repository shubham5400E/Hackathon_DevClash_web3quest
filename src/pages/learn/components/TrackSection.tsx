import React from 'react';
import { motion } from 'motion/react';
import { Lock, ChevronDown, ChevronUp } from 'lucide-react';
import { Lesson } from '@/src/utils/lessons';
import { cn } from '@/src/utils/utils';
import LessonCard from './LessonCard';
import { useState } from 'react';

interface TrackDef {
  id: string;
  label: string;
  emoji: string;
  description: string;
  color: string;
  badge: string | null;
}

interface TrackSectionProps {
  track: TrackDef;
  lessons: Lesson[];
  completedIds: string[];
  completedCount: number;
  locked: boolean;
  index: number;
  onSelectLesson: (lesson: Lesson) => void;
}

const COLOR_MAP: Record<string, { ring: string; bg: string; bar: string; badge: string; text: string }> = {
  indigo: { ring: 'border-indigo-200', bg: 'bg-indigo-50', bar: 'bg-indigo-500', badge: 'bg-indigo-600 text-white', text: 'text-indigo-700' },
  violet: { ring: 'border-violet-200', bg: 'bg-violet-50', bar: 'bg-violet-500', badge: 'bg-violet-600 text-white', text: 'text-violet-700' },
  emerald: { ring: 'border-emerald-200', bg: 'bg-emerald-50', bar: 'bg-emerald-500', badge: 'bg-emerald-600 text-white', text: 'text-emerald-700' },
};

export default function TrackSection({ track, lessons, completedIds, completedCount, locked, index, onSelectLesson }: TrackSectionProps) {
  const [expanded, setExpanded] = useState(!locked);
  const colors = COLOR_MAP[track.color] || COLOR_MAP.indigo;
  const pct = lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0;
  const allDone = completedCount === lessons.length && lessons.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={cn('rounded-2xl border-2 overflow-hidden', locked ? 'border-gray-200' : colors.ring)}
    >
      {/* Track header */}
      <button
        onClick={() => setExpanded((p) => !p)}
        className={cn('w-full text-left p-6 flex items-start gap-4 transition-colors', locked ? 'bg-gray-50' : colors.bg)}
      >
        <span className="text-3xl">{track.emoji}</span>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h2 className={cn('text-lg font-black', locked ? 'text-gray-400' : 'text-gray-900')}>{track.label}</h2>
            {track.badge && !locked && (
              <span className={cn('rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest', colors.badge)}>
                {track.badge}
              </span>
            )}
            {locked && (
              <span className="flex items-center gap-1 rounded-full bg-gray-200 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-gray-500">
                <Lock size={9} /> Locked
              </span>
            )}
            {allDone && (
              <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-green-700">
                Completed ✓
              </span>
            )}
          </div>
          <p className={cn('text-sm', locked ? 'text-gray-400' : 'text-gray-500')}>{track.description}</p>

          {/* Progress bar */}
          <div className="mt-3 flex items-center gap-3">
            <div className="flex-1 h-2 rounded-full bg-gray-200 overflow-hidden">
              <motion.div
                className={cn('h-full rounded-full', locked ? 'bg-gray-300' : colors.bar)}
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.8, delay: index * 0.1 + 0.2 }}
              />
            </div>
            <span className={cn('text-xs font-bold whitespace-nowrap', locked ? 'text-gray-400' : colors.text)}>
              {completedCount}/{lessons.length}
            </span>
          </div>
        </div>
        <div className={cn('mt-1 shrink-0', locked ? 'text-gray-300' : 'text-gray-400')}>
          {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </button>

      {/* Lessons list */}
      {expanded && (
        <div className="divide-y divide-gray-100">
          {locked && (
            <div className="px-6 py-4 bg-amber-50 border-b border-amber-100 flex items-center gap-3">
              <Lock size={16} className="text-amber-500 shrink-0" />
              <p className="text-sm text-amber-700 font-medium">Complete all lessons in Track 1 — Blockchain & Cryptocurrency — to unlock this track.</p>
            </div>
          )}
          <div className="p-4 space-y-3">
            {lessons.map((lesson, i) => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                index={i}
                isCompleted={completedIds.includes(lesson.id)}
                isUnlocked={!locked}
                onSelect={() => !locked && onSelectLesson(lesson)}
              />
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
