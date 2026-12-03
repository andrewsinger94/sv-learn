import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProgress } from '../types';

const STORAGE_KEY = '@sv_learn_user_progress_v1';

interface ProgressContextType {
  progress: UserProgress;
  markLessonComplete: (lessonId: string) => Promise<void>;
  saveQuizScore: (topicId: string, score: number, total: number) => Promise<void>;
  toggleBookmarkLesson: (lessonId: string) => Promise<void>;
  toggleBookmarkReference: (refId: string) => Promise<void>;
  isLessonCompleted: (lessonId: string) => boolean;
  isLessonBookmarked: (lessonId: string) => boolean;
  isReferenceBookmarked: (refId: string) => boolean;
  resetProgress: () => Promise<void>;
}

const defaultProgress: UserProgress = {
  completedLessonIds: [],
  quizScores: {},
  bookmarkedLessonIds: [],
  bookmarkedReferenceIds: [],
  streakDays: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        const parsed: UserProgress = JSON.parse(data);
        // update streak
        const today = new Date().toISOString().split('T')[0];
        if (parsed.lastActiveDate !== today) {
          parsed.streakDays = (parsed.streakDays || 0) + 1;
          parsed.lastActiveDate = today;
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
        }
        setProgress(parsed);
      }
    } catch (err) {
      console.warn('Failed to load user progress', err);
    }
  };

  const saveProgressState = async (newProgress: UserProgress) => {
    setProgress(newProgress);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newProgress));
    } catch (err) {
      console.warn('Failed to save progress', err);
    }
  };

  const markLessonComplete = async (lessonId: string) => {
    if (progress.completedLessonIds.includes(lessonId)) return;
    const updated: UserProgress = {
      ...progress,
      completedLessonIds: [...progress.completedLessonIds, lessonId],
    };
    await saveProgressState(updated);
  };

  const saveQuizScore = async (topicId: string, score: number, total: number) => {
    const updated: UserProgress = {
      ...progress,
      quizScores: {
        ...progress.quizScores,
        [topicId]: { score, total, completedAt: new Date().toISOString() },
      },
    };
    await saveProgressState(updated);
  };

  const toggleBookmarkLesson = async (lessonId: string) => {
    const exists = progress.bookmarkedLessonIds.includes(lessonId);
    const updated: UserProgress = {
      ...progress,
      bookmarkedLessonIds: exists
        ? progress.bookmarkedLessonIds.filter((id) => id !== lessonId)
        : [...progress.bookmarkedLessonIds, lessonId],
    };
    await saveProgressState(updated);
  };

  const toggleBookmarkReference = async (refId: string) => {
    const exists = progress.bookmarkedReferenceIds.includes(refId);
    const updated: UserProgress = {
      ...progress,
      bookmarkedReferenceIds: exists
        ? progress.bookmarkedReferenceIds.filter((id) => id !== refId)
        : [...progress.bookmarkedReferenceIds, refId],
    };
    await saveProgressState(updated);
  };

  const isLessonCompleted = (lessonId: string) => progress.completedLessonIds.includes(lessonId);
  const isLessonBookmarked = (lessonId: string) => progress.bookmarkedLessonIds.includes(lessonId);
  const isReferenceBookmarked = (refId: string) => progress.bookmarkedReferenceIds.includes(refId);

  const resetProgress = async () => {
    await saveProgressState(defaultProgress);
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        markLessonComplete,
        saveQuizScore,
        toggleBookmarkLesson,
        toggleBookmarkReference,
        isLessonCompleted,
        isLessonBookmarked,
        isReferenceBookmarked,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within a ProgressProvider');
  return ctx;
};
