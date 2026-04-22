import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Wallet, CheckCircle, BookOpen, Home } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Web3TaskRegistry } from '@/src/components/web3-tasks/TaskRegistry';
import { cn } from '@/src/utils/utils';

export interface Web3Task {
  type: string;
  title: string;
  description: string;
  steps: string[];
}

export interface TaskStageProps {
  web3Task: Web3Task;
  onComplete: () => void;
  onGoBack: () => void;   // → back to TeachStage (re-read)
  onExit: () => void;     // → back to curriculum
}

export default function TaskStage({ web3Task, onComplete, onGoBack, onExit }: TaskStageProps) {
  const [taskVerified, setTaskVerified] = useState(false);

  const TaskComponent = Web3TaskRegistry[web3Task.type];

  return (
    <div className="space-y-8">
      {/* Header card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-700 p-8 text-white shadow-xl"
      >
        <div className="absolute -right-6 -top-6 h-36 w-36 rounded-full bg-white/10 blur-2xl" />
        <div className="relative z-10 flex items-center gap-3 mb-4 text-violet-200">
          <Sparkles size={24} className="animate-pulse" />
          <span className="text-sm font-bold uppercase tracking-widest">Web3 Mission</span>
        </div>
        <h2 className="relative z-10 text-3xl font-black">{web3Task.title}</h2>
        <p className="relative z-10 mt-2 text-violet-200 leading-relaxed">{web3Task.description}</p>
      </motion.div>

      {/* Interactive task component */}
      {TaskComponent ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-indigo-100 bg-white overflow-hidden shadow-sm"
        >
          <TaskComponent onSuccess={() => setTaskVerified(true)} />
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center text-amber-700"
        >
          <p className="font-semibold">No interactive task available for this mission.</p>
        </motion.div>
      )}

      {/* Execute CTA — only active when task is actually verified */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="rounded-2xl border border-indigo-100 bg-white p-8 text-center shadow-xl"
      >
        <div className={cn(
          'mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full transition-colors',
          taskVerified ? 'bg-green-100 text-green-600' : 'bg-indigo-50 text-indigo-300'
        )}>
          {taskVerified ? <CheckCircle size={28} /> : <Wallet size={28} />}
        </div>

        <p className={cn(
          'mb-6 text-xs font-bold uppercase tracking-widest',
          taskVerified ? 'text-green-600' : 'text-gray-400'
        )}>
          {taskVerified
            ? '✅ Verification Passed — Ready to Complete!'
            : 'Complete the verification above to continue'}
        </p>

        <Button
          size="xl"
          className="w-full px-12 shadow-lg shadow-indigo-200 md:w-auto"
          onClick={onComplete}
          disabled={!taskVerified}
        >
          Complete Mission 🚀
        </Button>
      </motion.div>

      {/* Skip options — shown always so user isn't stuck */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="rounded-2xl border border-gray-100 bg-gray-50 p-6"
      >
        <p className="mb-4 text-center text-xs font-bold uppercase tracking-widest text-gray-400">
          Having trouble? Choose an option below
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={onGoBack}
            className="flex items-center justify-center gap-2 rounded-xl border-2 border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-600 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600"
          >
            <BookOpen size={16} />
            Re-read the Lesson
          </button>
          <button
            onClick={onExit}
            className="flex items-center justify-center gap-2 rounded-xl border-2 border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-500"
          >
            <Home size={16} />
            Back to Curriculum
          </button>
        </div>
      </motion.div>
    </div>
  );
}
