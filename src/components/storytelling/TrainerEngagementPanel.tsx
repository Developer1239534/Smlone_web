'use client';

import * as React from 'react';
import { Heart, MessageCircle, Send } from 'lucide-react';
import type { TrainerReactionState } from '@/hooks/useTrainerEngagement';
import { scheduleScrollTriggerRefresh } from '@/hooks/useStorytelling';
import { cn } from '@/lib/utils';

interface TrainerEngagementPanelProps {
  trainerName: string;
  reaction: TrainerReactionState;
  onToggleLike: () => void;
  onAddComment: (author: string, text: string) => void;
}

/**
 * Restrained editorial Like & Comment bar shared cleanly between Trainer SMLONE
 * summary items and expanded profile views.
 */
export function TrainerEngagementPanel({
  trainerName,
  reaction,
  onToggleLike,
  onAddComment,
}: TrainerEngagementPanelProps) {
  const [commentsOpen, setCommentsOpen] = React.useState(false);
  const [author, setAuthor] = React.useState('');
  const [commentText, setCommentText] = React.useState('');

  const handleToggleComments = () => {
    setCommentsOpen((prev) => !prev);
    scheduleScrollTriggerRefresh(260);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(author, commentText);
    setCommentText('');
    scheduleScrollTriggerRefresh(260);
  };

  return (
    <div className="space-y-3 border-t border-[var(--color-brand)]/10 pt-3">
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={onToggleLike}
          aria-pressed={reaction.liked}
          aria-label={`Sukai profil ${trainerName}`}
          className={cn(
            'inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-accent)]',
            reaction.liked
              ? 'bg-[var(--color-brand-red)]/10 text-[var(--color-brand-red)]'
              : 'bg-[var(--color-brand)]/[0.04] text-[var(--color-muted)] hover:bg-[var(--color-brand)]/[0.08] hover:text-[var(--color-ink)]',
          )}
        >
          <Heart
            className={cn(
              'h-3.5 w-3.5 transition-transform duration-200',
              reaction.liked
                ? 'scale-110 fill-[var(--color-brand-red)] text-[var(--color-brand-red)]'
                : '',
            )}
            strokeWidth={1.75}
          />
          <span>{reaction.likes}</span>
          <span>Suka</span>
        </button>

        <button
          type="button"
          onClick={handleToggleComments}
          aria-expanded={commentsOpen}
          className={cn(
            'inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-accent)]',
            commentsOpen
              ? 'bg-[var(--color-brand-accent)]/25 text-[var(--color-brand)]'
              : 'bg-[var(--color-brand)]/[0.04] text-[var(--color-muted)] hover:bg-[var(--color-brand)]/[0.08] hover:text-[var(--color-ink)]',
          )}
        >
          <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>{reaction.comments.length}</span>
          <span>Komentar</span>
        </button>
      </div>

      {commentsOpen && (
        <div className="space-y-3 border-l-2 border-[var(--color-brand-accent)] pl-3.5 pt-1">
          <form onSubmit={handleSubmit} className="space-y-2">
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Nama Anda (opsional)"
              maxLength={60}
              className="w-full rounded-xl border border-[var(--color-border)] bg-white px-3 py-2 text-xs text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-brand)] focus:outline-none"
            />
            <div className="flex items-start gap-2">
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder={`Tulis komentar untuk ${trainerName}...`}
                rows={2}
                maxLength={280}
                required
                className="min-w-0 flex-1 resize-none rounded-xl border border-[var(--color-border)] bg-white px-3 py-2 text-xs text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-brand)] focus:outline-none"
              />
              <button
                type="submit"
                aria-label={`Kirim komentar untuk ${trainerName}`}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--color-brand)] text-white transition-colors hover:bg-[var(--color-brand-deep)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-accent)]"
              >
                <Send className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            </div>
          </form>

          {reaction.comments.length === 0 ? (
            <p className="text-[11px] text-[var(--color-muted)]">
              Belum ada komentar. Jadilah yang pertama memberi apresiasi.
            </p>
          ) : (
            <ul className="max-h-48 space-y-2 overflow-y-auto pr-1">
              {reaction.comments.map((item) => (
                <li
                  key={item.id}
                  className="border-b border-[var(--color-border)]/70 pb-2 text-xs last:border-b-0 last:pb-0"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[var(--color-ink)]">
                      {item.author}
                    </span>
                    <span className="text-[10px] text-[var(--color-muted)]">
                      {item.createdAt}
                    </span>
                  </div>
                  <p className="mt-0.5 leading-relaxed text-[var(--color-muted)]">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
