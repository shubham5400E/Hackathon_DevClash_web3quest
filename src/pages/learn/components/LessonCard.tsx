import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, Play, Lock, Zap } from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { Lesson } from '@/src/utils/lessons';
import { cn } from '@/src/utils/utils';

interface LessonCardProps {
  lesson: Lesson;
  index: number;
  isCompleted: boolean;
  isUnlocked: boolean;
  onSelect: () => void;
}

export default function LessonCard({ lesson, index, isCompleted, isUnlocked, onSelect }: LessonCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card
        className={cn(
          'group flex flex-col overflow-hidden p-0 transition-all duration-200 md:flex-row',
          isUnlocked ? 'cursor-pointer hover:border-indigo-400 hover:shadow-md' : 'bg-gray-50/70 opacity-60'
        )}
        onClick={onSelect}
      >
        {/* Status icon */}
        <div className={cn(
          'flex w-full items-center justify-center py-6 transition-colors md:w-20 md:py-0',
          isCompleted ? 'bg-green-50 text-green-500'
            : !isUnlocked ? 'bg-gray-100 text-gray-300'
            : 'bg-gray-50 text-gray-400 group-hover:bg-indigo-50 group-hover:text-indigo-600'
        )}>
          {isCompleted ? <CheckCircle size={26} /> : !isUnlocked ? <Lock size={24} /> : <Play size={24} fill="currentColor" />}
        </div>

        {/* Info */}
        <div className="flex flex-1 items-center gap-4 p-5">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className={cn('text-base font-bold', isUnlocked ? 'text-gray-900' : 'text-gray-400')}>
                {lesson.title}
              </h3>
              {isCompleted && (
                <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-green-700">Done</span>
              )}
            </div>
            <p className={cn('mt-0.5 text-sm', isUnlocked ? 'text-gray-500' : 'text-gray-400')}>{lesson.description}</p>
            {lesson.web3Task && isUnlocked && (
              <span className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-indigo-500">
                <Zap size={9} /> Includes Web3 Task
              </span>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
