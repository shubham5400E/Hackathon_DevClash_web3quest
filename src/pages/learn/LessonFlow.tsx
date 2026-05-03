import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, BookOpen, Brain, Zap, CheckCircle, Lock } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { cn } from '@/src/utils/utils';
import { Lesson } from '@/src/utils/lessons';
import { supabase } from '@/src/services/supabase';
import { useUser } from '@/src/hooks/useUser';
import { unlockAchievement } from '@/src/services/achievementsService';
import TeachStage from './stages/TeachStage';
import QuizStage from './stages/QuizStage';
import TaskStage from './stages/TaskStage';

type Stage = 'teach' | 'quiz' | 'task' | 'complete';

interface LessonFlowProps {
  lesson: Lesson;
  onBack: () => void;
}

const STAGE_META = [
  { key: 'teach', label: 'Learn', icon: BookOpen },
  { key: 'quiz',  label: 'Quiz',  icon: Brain },
  { key: 'task',  label: 'Task',  icon: Zap },
] as const;

export default function LessonFlow({ lesson, onBack }: LessonFlowProps) {
  const { user, setUser } = useUser();
  const [stage, setStage] = useState<Stage>('teach');
  const [completedStages, setCompletedStages] = useState<Stage[]>([]);
  const [showExitPopup, setShowExitPopup] = useState(false);

  const hasTask = !!lesson.web3Task;

  // Which stages are visible in the stepper
  const visibleSteps = hasTask
    ? STAGE_META
    : STAGE_META.filter((s) => s.key !== 'task');

  // A step is clickable if already completed, going back, OR jumping from teach→task directly
  const isClickable = (key: string) => {
    if (key === stage) return false; // already here
    if (completedStages.includes(key as Stage)) return true;
    const stageOrder: Stage[] = ['teach', 'quiz', 'task'];
    const currentIdx = stageOrder.indexOf(stage);
    const targetIdx = stageOrder.indexOf(key as Stage);
    if (targetIdx < currentIdx) return true; // can always go back
    // Allow skipping quiz: jump from teach directly to task
    if (stage === 'teach' && key === 'task' && hasTask) return true;
    return false;
  };

  const markComplete = (s: Stage) => {
    setCompletedStages((prev) => (prev.includes(s) ? prev : [...prev, s]));
  };

  const advance = (current: Stage) => {
    markComplete(current);
    if (current === 'teach') setStage('quiz');
    else if (current === 'quiz') {
      if (hasTask) setStage('task');
      else handleFinalComplete();
    } else if (current === 'task') {
      handleFinalComplete();
    }
  };

  const handleFinalComplete = async () => {
    if (!user || !lesson) return;
    const isAlreadyCompleted = user.completed_lessons?.includes(lesson.id) || false;
    const newCompleted = isAlreadyCompleted
      ? user.completed_lessons || []
      : [...(user.completed_lessons || []), lesson.id];
    const xpReward = isAlreadyCompleted ? 0 : 100;
    const newXp = user.xp + xpReward;
    const newLevel = Math.floor(newXp / 1000) + 1;
    try {
      const { error } = await supabase
        .from('users')
        .update({
          completed_lessons: newCompleted,
          xp: newXp,
          level: newLevel
        })
        .eq('id', user.id);
      
      if (error) {
        console.error('Error updating user:', error);
      } else {
        setUser({ ...user, completed_lessons: newCompleted, xp: newXp, level: newLevel });
        if (!isAlreadyCompleted) {
          if (newCompleted.length >= 3) await unlockAchievement(user.id, 'web3-beginner');
          if (newCompleted.length >= 10) await unlockAchievement(user.id, 'streak-7');
          if (lesson.web3Task?.type === 'swap') await unlockAchievement(user.id, 'first-swap');
          if (lesson.web3Task?.type === 'mint') await unlockAchievement(user.id, 'nft-creator');
        }
      }
    } catch (e) { console.error(e); }
    setStage('complete');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">

      {/* ── Top bar: stepper + exit ── */}
      <div className="mb-10 flex items-center gap-4">
        {/* Exit button */}
        <button
          onClick={() => setShowExitPopup(true)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-gray-200 text-gray-400 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-500"
        >
          <X size={16} />
        </button>

        {/* Stage stepper */}
        <div className="flex flex-1 items-center">
          {visibleSteps.map((step, i) => {
            const isDone = completedStages.includes(step.key as Stage);
            const isActive = stage === step.key;
            const clickable = isClickable(step.key);
            const Icon = step.icon;

            return (
              <React.Fragment key={step.key}>
                <button
                  onClick={() => clickable && setStage(step.key as Stage)}
                  disabled={!clickable && !isActive}
                  className={cn(
                    'flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200',
                    isActive
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                      : isDone
                      ? 'cursor-pointer bg-green-100 text-green-700 hover:bg-green-200'
                      : clickable
                      ? 'cursor-pointer bg-gray-100 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'
                      : 'cursor-not-allowed bg-gray-100 text-gray-300'
                  )}
                >
                  {isDone && !isActive
                    ? <CheckCircle size={14} />
                    : !isDone && !isActive && !clickable
                    ? <Lock size={14} />
                    : <Icon size={14} />
                  }
                  <span className="hidden sm:inline">{step.label}</span>
                </button>

                {i < visibleSteps.length - 1 && (
                  <div className={cn(
                    'mx-1 h-0.5 flex-1 rounded-full transition-colors',
                    completedStages.includes(step.key as Stage) ? 'bg-green-300' : 'bg-gray-200'
                  )} />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Lesson title */}
        <span className="hidden md:block max-w-[160px] truncate text-xs font-semibold text-gray-400">
          {lesson.title}
        </span>
      </div>

      {/* ── Stage content ── */}
      <AnimatePresence mode="wait">
        {stage === 'teach' && (
          <motion.div key="teach" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            <TeachStage
              title={lesson.title}
              description={lesson.description}
              content={lesson.content}
              sections={lesson.sections || []}
              keyFacts={lesson.keyFacts || []}
              didYouKnow={lesson.didYouKnow}
              onComplete={() => advance('teach')}
              onSkipToTask={hasTask ? () => setStage('task') : undefined}
            />
          </motion.div>
        )}

        {stage === 'quiz' && (
          <motion.div key="quiz" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            <QuizStage
              questions={lesson.questions}
              onComplete={() => advance('quiz')}
            />
          </motion.div>
        )}

        {stage === 'task' && lesson.web3Task && (
          <motion.div key="task" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            <TaskStage
              web3Task={lesson.web3Task}
              onComplete={() => advance('task')}
              onGoBack={() => setStage('teach')}
              onExit={onBack}
            />
          </motion.div>
        )}


        {stage === 'complete' && (
          <motion.div
            key="complete"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center py-20 text-center"
          >
            <div className="relative mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-green-500">
              <CheckCircle size={48} />
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1.6, opacity: 0 }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-green-200"
              />
            </div>
            <h2 className="text-5xl font-black tracking-tight text-gray-900">Lesson Complete!</h2>
            <p className="mt-3 text-lg text-gray-500">+100 XP awarded to your profile 🎉</p>
            <Button size="xl" className="mt-12 px-12" onClick={onBack}>
              Back to Curriculum
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Exit Confirmation Popup ── */}
      <AnimatePresence>
        {showExitPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="mx-4 w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl"
            >
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-rose-500">
                <X size={24} />
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900">Exit Lesson?</h3>
              <p className="mt-2 text-sm text-gray-500">
                Your progress on this stage will be lost. Are you sure you want to go back to the curriculum?
              </p>
              <div className="mt-8 flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowExitPopup(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="flex-1 bg-rose-500 hover:bg-rose-600"
                  onClick={() => { setShowExitPopup(false); onBack(); }}
                >
                  Yes, Exit
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
