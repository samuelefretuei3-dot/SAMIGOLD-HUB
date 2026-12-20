import { supabase } from './supabase';

const QUEUE_KEY = 'samigold_cbt_sync_queue_v1';

export interface QueuedCbtSubmission {
  id: string;
  userId: string;
  examId: string;
  answers: Record<string, string>;
  score?: number;
  submittedAt: string;
}

export function readCbtQueue(): QueuedCbtSubmission[] {
  try {
    const raw = localStorage.getItem(QUEUE_KEY);
    return raw ? (JSON.parse(raw) as QueuedCbtSubmission[]) : [];
  } catch {
    return [];
  }
}

export function enqueueCbtSubmission(item: QueuedCbtSubmission): void {
  const queue = readCbtQueue();
  queue.push(item);
  localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
}

export async function flushCbtQueue(): Promise<{ synced: number; remaining: number }> {
  const queue = readCbtQueue();
  if (queue.length === 0) return { synced: 0, remaining: 0 };

  const remaining: QueuedCbtSubmission[] = [];
  let synced = 0;

  for (const item of queue) {
    const { error } = await supabase.from('cbt_submissions').upsert(
      {
        id: item.id,
        user_id: item.userId,
        exam_id: item.examId,
        answers: item.answers,
        score: item.score ?? null,
        submitted_at: item.submittedAt,
      },
      { onConflict: 'id' }
    );

    if (error) {
      remaining.push(item);
    } else {
      synced += 1;
    }
  }

  localStorage.setItem(QUEUE_KEY, JSON.stringify(remaining));
  return { synced, remaining: remaining.length };
}

export function subscribeToLiveClasses(onChange: () => void) {
  const channel = supabase
    .channel('samigold-live-classes')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'live_classes' },
      () => onChange()
    )
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
}
