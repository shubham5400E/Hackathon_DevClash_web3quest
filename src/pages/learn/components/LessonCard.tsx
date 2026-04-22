import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, Play, Lock, Zap } from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { Lesson } from '@/src/utils/lessons';
import { cn } from '@/src/utils/utils';

interface LessonCardProps {
  lesson: Lesson;
  index: number;
  isCompleted: boolean;
  isUnlocked: boolean;
  cost: number;
  canAfford: boolean;
  onSelect: () => void;
  onUnlock: (e: React.MouseEvent) => void;
}

export default function LessonCard({
  lesson,
  index,
  isCompleted,
  isUnlocked,
  cost,
  canAfford,
  onSelect,
  onUnlock,
}: LessonCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
    >
      <Card
        className={cn(
          'group flex flex-col overflow-hidden p-0 transition-all duration-200 md:flex-row',
          isUnlocked ? 'cursor-pointer hover:border-indigo-400 hover:shadow-md' : 'bg-gray-50/70'
        )}
        onClick={() => isUnlocked && onSelect()}
      >
        {/* Status icon panel */}
        <div
          className={cn(
            'flex w-full items-center justify-center py-8 transition-colors md:w-24 md:py-0',
            isCompleted
              ? 'bg-green-50 text-green-500'
              : !isUnlocked
              ? 'bg-gray-100 text-gray-300'
              : 'bg-gray-50 text-gray-400 group-hover:bg-indigo-50 group-hover:text-indigo-600'
          )}
        >
          {isCompleted ? (
            <CheckCircle size={30} />
          ) : !isUnlocked ? (
            <Lock size={28} />
          ) : (
            <Play size={28} fill="currentColor" />
          )}
        </div>

        {/* Lesson info + unlock button */}
        <div className="flex flex-1 items-center justify-between gap-4 p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className={cn('text-lg font-bold', isUnlocked ? 'text-gray-900' : 'text-gray-400')}>
                {lesson.title}
              </h3>
              {isCompleted && (
                <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-green-700">
                  Finished
                </span>
              )}
              {!isUnlocked && (
                <span className="rounded-full bg-gray-200 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-gray-500">
                  Locked
                </span>
              )}
            </div>
            <p className={cn('mt-1 text-sm', isUnlocked ? 'text-gray-500' : 'text-gray-400')}>
              {lesson.description}
            </p>
            {lesson.web3Task && isUnlocked && (
              <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-indigo-500">
                <Zap size={10} /> Includes Web3 Task
              </span>
            )}
          </div>

          {!isUnlocked && (
            <Button
              variant={canAfford ? 'primary' : 'outline'}
              disabled={!canAfford}
              onClick={onUnlock}
              className="shrink-0 whitespace-nowrap"
            >
              Unlock • {cost} XP
            </Button>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
