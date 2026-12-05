'use client';

import * as React from 'react';

export interface TrainerCommentItem {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface TrainerReactionState {
  likes: number;
  liked: boolean;
  comments: TrainerCommentItem[];
}

export type TrainerEngagementMap = Record<string, TrainerReactionState>;

const STORAGE_KEY = 'smlone-trainer-engagement-v1';

const EMPTY_REACTION: TrainerReactionState = {
  likes: 0,
  liked: false,
  comments: [],
};

/**
 * Shared client-side Likes & Comments state persisted to localStorage safely
 * after mount to prevent SSR hydration mismatches and avoid fake counts.
 */
export function useTrainerEngagement() {
  const [engagementMap, setEngagementMap] =
    React.useState<TrainerEngagementMap>({});
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as TrainerEngagementMap;
        if (parsed && typeof parsed === 'object') {
          setEngagementMap(parsed);
        }
      }
    } catch {
      // Ignore storage read errors in restricted contexts
    } finally {
      setHydrated(true);
    }
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(engagementMap));
    } catch {
      // Ignore storage quota or restricted mode errors
    }
  }, [engagementMap, hydrated]);

  const getReaction = React.useCallback(
    (trainerKey: string): TrainerReactionState =>
      engagementMap[trainerKey] ?? EMPTY_REACTION,
    [engagementMap],
  );

  const toggleLike = React.useCallback((trainerKey: string) => {
    setEngagementMap((prev) => {
      const current = prev[trainerKey] ?? EMPTY_REACTION;
      const nextLiked = !current.liked;
      const nextLikes = Math.max(0, current.likes + (nextLiked ? 1 : -1));
      return {
        ...prev,
        [trainerKey]: {
          ...current,
          liked: nextLiked,
          likes: nextLikes,
        },
      };
    });
  }, []);

  const addComment = React.useCallback(
    (trainerKey: string, authorInput: string, textInput: string) => {
      const trimmedText = textInput.trim();
      if (!trimmedText) return;
      const cleanAuthor = authorInput.trim() || 'Pengunjung';
      const now = new Date();
      const dateStr = now.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });

      const newComment: TrainerCommentItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        author: cleanAuthor,
        text: trimmedText,
        createdAt: dateStr,
      };

      setEngagementMap((prev) => {
        const current = prev[trainerKey] ?? EMPTY_REACTION;
        return {
          ...prev,
          [trainerKey]: {
            ...current,
            comments: [newComment, ...current.comments],
          },
        };
      });
    },
    [],
  );

  return { getReaction, toggleLike, addComment };
}
