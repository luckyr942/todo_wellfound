// src/utils/taskSorter.js
// Smart Sort Algorithm: combines priority, deadline proximity, and task age
// to surface the most urgent & important tasks first.

// ─── Priority weights ───────────────────────────────────────────────────────
const PRIORITY_WEIGHT = {
  high: 3,
  medium: 2,
  low: 1,
};

/**
 * Calculates a deadline urgency score (0–1).
 * Tasks due very soon score close to 1; overdue tasks score 1.
 * Tasks with far-off deadlines score closer to 0.
 */
function deadlineScore(deadlineISO) {
  const now = Date.now();
  const deadline = new Date(deadlineISO).getTime();
  const diffMs = deadline - now;

  if (diffMs <= 0) return 1; // Overdue → highest urgency

  const diffDays = diffMs / (1000 * 60 * 60 * 24);

  // Exponential decay: tasks due in 0 days → 1.0, in 7 days → ~0.37, in 30 days → ~0.05
  return Math.exp(-diffDays / 7);
}

/**
 * Calculates an age boost score (0–1).
 * Older tasks get a small boost so they don't stay buried forever.
 */
function ageScore(createdAtISO) {
  const now = Date.now();
  const created = new Date(createdAtISO).getTime();
  const ageDays = (now - created) / (1000 * 60 * 60 * 24);

  // Logarithmic: 1 day → ~0.1, 7 days → ~0.3, 30 days → ~0.5, caps near 1
  return Math.min(Math.log1p(ageDays) / Math.log1p(60), 1);
}

/**
 * SMART SORT — composite weighted score:
 *   score = (priorityWeight × 0.4) + (deadlineScore × 0.4) + (ageScore × 0.2)
 *
 * Completed tasks are always sorted to the bottom.
 */
function smartScore(task) {
  const pScore = PRIORITY_WEIGHT[task.priority] / 3; // normalise to 0–1
  const dScore = deadlineScore(task.deadline);
  const aScore = ageScore(task.createdAt);

  return pScore * 0.4 + dScore * 0.4 + aScore * 0.2;
}

export function sortTasks(tasks, sortType) {
  const active = tasks.filter(t => !t.completed);
  const completed = tasks.filter(t => t.completed);

  switch (sortType) {
    case 'smart':
      // Sort active by smart score descending; completed by completedAt desc
      return [
        ...active.sort((a, b) => smartScore(b) - smartScore(a)),
        ...completed.sort(
          (a, b) =>
            new Date(b.completedAt || 0).getTime() -
            new Date(a.completedAt || 0).getTime(),
        ),
      ];

    case 'deadline':
      return [
        ...active.sort(
          (a, b) =>
            new Date(a.deadline).getTime() - new Date(b.deadline).getTime(),
        ),
        ...completed,
      ];

    case 'priority':
      return [
        ...active.sort(
          (a, b) =>
            PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority],
        ),
        ...completed,
      ];

    case 'created':
      return [
        ...active.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime(),
        ),
        ...completed,
      ];

    default:
      return tasks;
  }
}

/**
 * Returns a human-readable deadline label.
 * e.g. "Overdue", "Today", "Tomorrow", "In 3 days", "Jan 15"
 */
export function deadlineLabel(deadlineISO) {
  const now = new Date();
  const deadline = new Date(deadlineISO);
  const diffMs = deadline.getTime() - now.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMs < 0) return { label: 'Overdue', urgent: true };
  if (diffDays === 0) return { label: 'Due today', urgent: true };
  if (diffDays === 1) return { label: 'Tomorrow', urgent: true };
  if (diffDays <= 3) return { label: `In ${diffDays} days`, urgent: true };
  if (diffDays <= 7) return { label: `In ${diffDays} days`, urgent: false };

  return {
    label: deadline.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    }),
    urgent: false,
  };
}
