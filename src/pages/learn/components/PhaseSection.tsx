import React from 'react';
import { Lesson } from '@/src/utils/lessons';
import LessonCard from './LessonCard';

export interface PhasedLesson {
  lesson: Lesson;
  globalIndex: number;
  isCompleted: boolean;
  isUnlocked: boolean;
  cost: number;
  canAfford: boolean;
}

interface PhaseSectionProps {
  label: string;
  lessons: PhasedLesson[];
  onSelectLesson: (lesson: Lesson) => void;
  onUnlock: (lesson: Lesson, cost: number, e: React.MouseEvent) => void;
}

export default function PhaseSection({
  label,
  lessons,
  onSelectLesson,
  onUnlock,
}: PhaseSectionProps) {
  return (
    <div>
      <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-gray-400">
        {label}
      </h2>
      <div className="space-y-3">
        {lessons.map(({ lesson, isCompleted, isUnlocked, cost, canAfford }, i) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            index={i}
            isCompleted={isCompleted}
            isUnlocked={isUnlocked}
            cost={cost}
            canAfford={canAfford}
            onSelect={() => onSelectLesson(lesson)}
            onUnlock={(e) => onUnlock(lesson, cost, e)}
          />
        ))}
      </div>
    </div>
  );
}
