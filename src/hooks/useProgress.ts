import { useEffect, useState } from 'react';
import type { BookmarkItem, ExamScoreRecord, UserProgress } from '../types/curriculum';

const STORAGE_KEY = 'it001_uit_prep_progress_v1';

const defaultProgress: UserProgress = {
  completedTaskIds: [],
  solvedProblemIds: [],
  reviewedChapterIds: [],
  userSolutions: {},
  notes: {},
  examScores: {},
  bookmarks: [],
};

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return defaultProgress;
      const parsed = JSON.parse(saved) as Partial<UserProgress>;
      return {
        completedTaskIds: parsed.completedTaskIds ?? [],
        solvedProblemIds: parsed.solvedProblemIds ?? [],
        reviewedChapterIds: parsed.reviewedChapterIds ?? [],
        userSolutions: parsed.userSolutions ?? {},
        notes: parsed.notes ?? {},
        examScores: parsed.examScores ?? {},
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      };
    } catch {
      return defaultProgress;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [progress]);

  const toggleTask = (taskId: string) => {
    setProgress((prev) => {
      const exists = prev.completedTaskIds.includes(taskId);
      return {
        ...prev,
        completedTaskIds: exists
          ? prev.completedTaskIds.filter((id) => id !== taskId)
          : [...prev.completedTaskIds, taskId],
      };
    });
  };

  const markProblemSolved = (problemId: string, solved = true) => {
    setProgress((prev) => {
      const exists = prev.solvedProblemIds.includes(problemId);
      if (solved && !exists) {
        return { ...prev, solvedProblemIds: [...prev.solvedProblemIds, problemId] };
      }
      if (!solved && exists) {
        return { ...prev, solvedProblemIds: prev.solvedProblemIds.filter((id) => id !== problemId) };
      }
      return prev;
    });
  };

  const toggleChapterReviewed = (chapterId: string) => {
    setProgress((prev) => {
      const exists = prev.reviewedChapterIds.includes(chapterId);
      return {
        ...prev,
        reviewedChapterIds: exists
          ? prev.reviewedChapterIds.filter((id) => id !== chapterId)
          : [...prev.reviewedChapterIds, chapterId],
      };
    });
  };

  const saveSolution = (problemId: string, code: string) => {
    setProgress((prev) => ({
      ...prev,
      userSolutions: { ...prev.userSolutions, [problemId]: code },
    }));
  };

  const saveExamScore = (examId: string, record: ExamScoreRecord) => {
    setProgress((prev) => ({
      ...prev,
      examScores: { ...(prev.examScores ?? {}), [examId]: record },
    }));
  };

  const toggleBookmark = (item: BookmarkItem) => {
    setProgress((prev) => {
      const list = prev.bookmarks ?? [];
      const exists = list.some((b) => b.id === item.id);
      return {
        ...prev,
        bookmarks: exists ? list.filter((b) => b.id !== item.id) : [item, ...list],
      };
    });
  };

  const exportProgress = (): string => JSON.stringify(progress, null, 2);

  const importProgress = (rawJson: string): boolean => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<UserProgress>;
      if (!Array.isArray(parsed.completedTaskIds) || !Array.isArray(parsed.solvedProblemIds)) {
        return false;
      }
      setProgress({
        completedTaskIds: parsed.completedTaskIds,
        solvedProblemIds: parsed.solvedProblemIds,
        reviewedChapterIds: parsed.reviewedChapterIds ?? [],
        userSolutions: parsed.userSolutions ?? {},
        notes: parsed.notes ?? {},
        examScores: parsed.examScores ?? {},
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      });
      return true;
    } catch {
      return false;
    }
  };

  const resetProgress = () => setProgress(defaultProgress);

  return {
    progress,
    toggleTask,
    markProblemSolved,
    toggleChapterReviewed,
    saveSolution,
    saveExamScore,
    toggleBookmark,
    exportProgress,
    importProgress,
    resetProgress,
  };
}
