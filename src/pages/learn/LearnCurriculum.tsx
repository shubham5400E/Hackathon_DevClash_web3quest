import React from 'react';
import { motion } from 'motion/react';
import { Zap } from 'lucide-react';
import { Lesson } from '@/src/utils/lessons';
import { db } from '@/src/services/firebase';
// @ts-ignore
import { doc, updateDoc } from 'firebase/firestore';
import PhaseSection from './components/PhaseSection';

interface Props {
  lessons: Lesson[];
  user: any;
  setUser: (u: any) => void;
  onSelectLesson: (lesson: Lesson) => void;
}

// Phase definitions live here — edit phase groupings in one place
const PHASES = [
  { label: '🧱 Basics',          ids: ['intro-to-web3', 'wallets-101', 'private-keys-security', 'blockchain-networks', 'transactions-tx'] },
  { label: '💰 DeFi',            ids: ['defi-overview', 'tokens-and-swaps', 'liquidity-pools', 'staking-yield', 'stablecoins'] },
  { label: '🖼️ NFTs & Advanced', ids: ['nfts-and-ownership', 'nft-marketplaces', 'smart-contracts-logic', 'governance-daos', 'metaverse-identity'] },
];

export default function LearnCurriculum({ lessons, user, setUser, onSelectLesson }: Props) {
  // Firestore unlock handler — lives here so it has access to setUser
  const handleUnlock = async (lesson: Lesson, cost: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user || user.xp < cost) return;
    try {
      const ref = doc(db, 'users', user.id);
      const newUnlocked = [...(user.unlocked_modules || []), lesson.id];
      const newXp = user.xp - cost;
      await updateDoc(ref, { unlocked_modules: newUnlocked, xp: newXp });
      setUser({ ...user, unlocked_modules: newUnlocked, xp: newXp });
    } catch (err) {
      console.error('Error unlocking:', err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Page header */}
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-black tracking-tight text-gray-900">Curriculum</h1>
        <p className="mt-2 text-gray-500">Master Web3 step by step. Spend XP to unlock advanced topics.</p>
        {user && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
            <Zap size={14} />
            {user.xp} XP available
          </div>
        )}
      </motion.div>

      {/* Phase sections */}
      <div className="mt-10 space-y-10">
        {PHASES.map((phase) => {
          // Compute per-lesson derived state before passing to PhaseSection
          const phaseLessons = lessons
            .filter((l) => phase.ids.includes(l.id))
            .map((lesson) => {
              const globalIdx = lessons.indexOf(lesson);
              return {
                lesson,
                globalIndex: globalIdx,
                isCompleted: user?.completed_lessons?.includes(lesson.id) ?? false,
                isUnlocked:  user?.unlocked_modules?.includes(lesson.id) || globalIdx < 3,
                cost:        25 + globalIdx * 25,
                canAfford:   !!(user && user.xp >= 25 + globalIdx * 25),
              };
            });

          if (!phaseLessons.length) return null;

          return (
            <PhaseSection
              key={phase.label}
              label={phase.label}
              lessons={phaseLessons}
              onSelectLesson={onSelectLesson}
              onUnlock={handleUnlock}
            />
          );
        })}
      </div>
    </div>
  );
}
