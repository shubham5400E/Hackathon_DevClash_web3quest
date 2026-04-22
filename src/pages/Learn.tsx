import React, { useState } from 'react';
import { lessons, Lesson } from '@/src/utils/lessons';
import { useUser } from '@/src/hooks/useUser';
import LearnCurriculum from './learn/LearnCurriculum';
import LessonFlow from './learn/LessonFlow';

export default function Learn() {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const { user, setUser } = useUser();

  if (selectedLesson) {
    return (
      <LessonFlow
        lesson={selectedLesson}
        onBack={() => setSelectedLesson(null)}
      />
    );
  }

  return (
    <LearnCurriculum
      lessons={lessons}
      user={user}
      setUser={setUser}
      onSelectLesson={setSelectedLesson}
    />
  );
}
