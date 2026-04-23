import React from 'react';
import { motion } from 'motion/react';
import { Lock, CheckCircle, ChevronRight, Zap } from 'lucide-react';
import { Lesson } from '@/src/utils/lessons';
import { db } from '@/src/services/firebase';
// @ts-ignore
import { doc, updateDoc } from 'firebase/firestore';
import TrackSection from './components/TrackSection';

interface Props {
  lessons: Lesson[];
  user: any;
  setUser: (u: any) => void;
  onSelectLesson: (lesson: Lesson) => void;
}

const TRACKS = [
  {
    id: 'blockchain' as const,
    label: 'Blockchain & Cryptocurrency',
    emoji: '⛓️',
    description: 'Master the foundations of blockchain technology before moving on.',
    color: 'indigo',
    badge: 'Start Here',
  },
  {
    id: 'smartcontracts' as const,
    label: 'Smart Contracts & dApps',
    emoji: '📜',
    description: 'Build your knowledge of smart contracts and decentralized apps.',
    color: 'violet',
    badge: null,
  },
  {
    id: 'defi-nft' as const,
    label: 'DeFi & NFTs',
    emoji: '🖼️',
    description: 'Explore decentralized finance and the world of NFTs.',
    color: 'emerald',
    badge: null,
  },
];

export default function LearnCurriculum({ lessons, user, setUser, onSelectLesson }: Props) {
  const completedIds: string[] = user?.completed_lessons || [];

  const track1Lessons = lessons.filter((l) => l.track === 'blockchain');
  const track1Done = track1Lessons.every((l) => completedIds.includes(l.id));

  const isTrackLocked = (trackId: string) => {
    if (trackId === 'blockchain') return false;
    return !track1Done;
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-black tracking-tight text-gray-900">Curriculum</h1>
        <p className="mt-2 text-gray-500">Three tracks to master Web3. Complete Track 1 to unlock the rest.</p>
        {user && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
            <Zap size={14} />
            {user.xp} XP earned
          </div>
        )}
      </motion.div>

      <div className="mt-10 space-y-10">
        {TRACKS.map((track, i) => {
          const trackLessons = lessons.filter((l) => l.track === track.id);
          const completedCount = trackLessons.filter((l) => completedIds.includes(l.id)).length;
          const locked = isTrackLocked(track.id);
          return (
            <TrackSection
              key={track.id}
              track={track}
              lessons={trackLessons}
              completedIds={completedIds}
              completedCount={completedCount}
              locked={locked}
              index={i}
              onSelectLesson={onSelectLesson}
            />
          );
        })}
      </div>
    </div>
  );
}
