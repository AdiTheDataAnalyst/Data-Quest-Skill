export type SavedAttempt = {
  quizId: string;
  score: number;
  totalQuestions: number;
  createdAt: string;
  completedOn?: string;
  coinsEarned?: number;
  xpEarned?: number;
  dailyChallengeCompleted?: boolean;
};

export type DailyChallengeOption = {
  quizId: string;
  title: string;
  href: string;
};

export type DailyChallenge = DailyChallengeOption & {
  completed: boolean;
};

export type TrophyProgress = {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  unlocked: boolean;
};

export type GameProfile = {
  coins: number;
  xp: number;
  level: number;
  xpInLevel: number;
  currentStreak: number;
  bestStreak: number;
  completedQuizzes: number;
  trophies: TrophyProgress[];
};

export type RecordedAttempt = {
  attempt: SavedAttempt;
  previousAttempts: SavedAttempt[];
  attempts: SavedAttempt[];
};

export const MAX_QUIZ_ATTEMPTS = 3;
export const XP_PER_LEVEL = 100;
export const COINS_PER_QUIZ = 10;

const ATTEMPTS_STORAGE_KEY = "dq-quiz-attempts";
const DAILY_CHALLENGE_STORAGE_KEY = "dq-daily-challenge";

const trophyDefinitions = [
  { id: "first-quiz", title: "First Steps", description: "Complete your first quiz.", target: 1 },
  { id: "five-quizzes", title: "Quiz Regular", description: "Complete 5 quizzes.", target: 5 },
  { id: "ten-quizzes", title: "DataQuest Veteran", description: "Complete 10 quizzes.", target: 10 },
  { id: "three-day-streak", title: "On a Roll", description: "Practice on 3 consecutive days.", target: 3 },
  { id: "perfect-score", title: "Perfect Score", description: "Earn full marks on a quiz.", target: 1 },
] as const;

function isSavedAttempt(value: unknown): value is SavedAttempt {
  if (typeof value !== "object" || value === null) return false;
  const attempt = value as Record<string, unknown>;
  return typeof attempt.quizId === "string"
    && typeof attempt.score === "number"
    && typeof attempt.totalQuestions === "number"
    && typeof attempt.createdAt === "string";
}

export function getLocalDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dayNumber(dateKey: string): number {
  const [year, month, day] = dateKey.split("-").map(Number);
  return Math.floor(Date.UTC(year, month - 1, day) / 86_400_000);
}

export function readSavedAttempts(): SavedAttempt[] {
  try {
    const raw = window.localStorage.getItem(ATTEMPTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isSavedAttempt) : [];
  } catch {
    return [];
  }
}

export function getQuizAttemptCounts(attempts: SavedAttempt[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const attempt of attempts) {
    counts[attempt.quizId] = (counts[attempt.quizId] ?? 0) + 1;
  }
  return counts;
}

function xpForScore(score: number, total: number): number {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  return Math.min(100, Math.max(10, percentage));
}

export function recordQuizAttempt(quizId: string, score: number, total: number, now = new Date()): RecordedAttempt {
  const previousAttempts = readSavedAttempts();
  const completedOn = getLocalDateKey(now);
  let dailyChallengeCompleted = false;

  try {
    const rawChallenge = window.localStorage.getItem(DAILY_CHALLENGE_STORAGE_KEY);
    if (rawChallenge) {
      const challenge: unknown = JSON.parse(rawChallenge);
      if (typeof challenge === "object" && challenge !== null) {
        const saved = challenge as Record<string, unknown>;
        dailyChallengeCompleted = saved.date === completedOn
          && saved.quizId === quizId
          && !previousAttempts.some((attempt) => attempt.dailyChallengeCompleted && attempt.completedOn === completedOn);
      }
    }
  } catch {
    dailyChallengeCompleted = false;
  }

  const attempt: SavedAttempt = {
    quizId,
    score,
    totalQuestions: total,
    createdAt: now.toISOString(),
    completedOn,
    coinsEarned: COINS_PER_QUIZ,
    xpEarned: xpForScore(score, total),
    dailyChallengeCompleted,
  };
  const attempts = [...previousAttempts, attempt];
  window.localStorage.setItem(ATTEMPTS_STORAGE_KEY, JSON.stringify(attempts));
  return { attempt, previousAttempts, attempts };
}

export function assignDailyChallenge(
  attempts: SavedAttempt[],
  options: DailyChallengeOption[],
  now = new Date(),
): DailyChallenge | null {
  const today = getLocalDateKey(now);
  const completedAttempt = attempts.find(
    (attempt) => attempt.dailyChallengeCompleted && attempt.completedOn === today,
  );
  const completedOption = completedAttempt && options.find((option) => option.quizId === completedAttempt.quizId);
  if (completedOption) return { ...completedOption, completed: true };

  let savedQuizId: string | null = null;
  try {
    const raw = window.localStorage.getItem(DAILY_CHALLENGE_STORAGE_KEY);
    if (raw) {
      const saved: unknown = JSON.parse(raw);
      if (typeof saved === "object" && saved !== null) {
        const record = saved as Record<string, unknown>;
        if (record.date === today && typeof record.quizId === "string") savedQuizId = record.quizId;
      }
    }
  } catch {
    savedQuizId = null;
  }

  const counts = getQuizAttemptCounts(attempts);
  const savedOption = options.find((option) => option.quizId === savedQuizId);
  if (savedOption && (counts[savedOption.quizId] ?? 0) < MAX_QUIZ_ATTEMPTS) {
    return { ...savedOption, completed: false };
  }

  const availableOptions = options.filter(
    (option) => (counts[option.quizId] ?? 0) < MAX_QUIZ_ATTEMPTS,
  );
  if (availableOptions.length === 0) return null;

  const option = availableOptions[dayNumber(today) % availableOptions.length];
  window.localStorage.setItem(
    DAILY_CHALLENGE_STORAGE_KEY,
    JSON.stringify({ date: today, quizId: option.quizId }),
  );
  return { ...option, completed: false };
}

function getStreaks(attempts: SavedAttempt[], today: string): { current: number; best: number } {
  const days = [...new Set(attempts.map((attempt) => attempt.completedOn ?? getLocalDateKey(new Date(attempt.createdAt))))]
    .sort()
    .reverse();
  if (days.length === 0) return { current: 0, best: 0 };

  let best = 1;
  let run = 1;
  for (let index = 1; index < days.length; index += 1) {
    if (dayNumber(days[index - 1]) - dayNumber(days[index]) === 1) {
      run += 1;
      best = Math.max(best, run);
    } else {
      run = 1;
    }
  }

  let current = 0;
  const newestDay = days[0];
  if (dayNumber(today) - dayNumber(newestDay) <= 1) {
    current = 1;
    for (let index = 1; index < days.length; index += 1) {
      if (dayNumber(days[index - 1]) - dayNumber(days[index]) === 1) current += 1;
      else break;
    }
  }
  return { current, best };
}

export function getGameProfile(attempts: SavedAttempt[], now = new Date()): GameProfile {
  const completedQuizzes = attempts.length;
  const xp = attempts.reduce((sum, attempt) => sum + (attempt.xpEarned ?? xpForScore(attempt.score, attempt.totalQuestions)), 0);
  const coins = attempts.reduce((sum, attempt) => sum + (attempt.coinsEarned ?? COINS_PER_QUIZ), 0);
  const streaks = getStreaks(attempts, getLocalDateKey(now));
  const hasPerfectScore = attempts.some(
    (attempt) => attempt.totalQuestions > 0 && attempt.score === attempt.totalQuestions,
  );
  const trophies: TrophyProgress[] = trophyDefinitions.map((trophy) => {
    const progress = trophy.id === "three-day-streak"
      ? streaks.best
      : trophy.id === "perfect-score"
        ? Number(hasPerfectScore)
        : completedQuizzes;
    return {
      ...trophy,
      progress: Math.min(progress, trophy.target),
      unlocked: progress >= trophy.target,
    };
  });

  return {
    coins,
    xp,
    level: Math.floor(xp / XP_PER_LEVEL) + 1,
    xpInLevel: xp % XP_PER_LEVEL,
    currentStreak: streaks.current,
    bestStreak: streaks.best,
    completedQuizzes,
    trophies,
  };
}

export function getPostQuizMotivation(profile: GameProfile): string {
  if (profile.trophies.every((trophy) => trophy.unlocked)) {
    return "All trophies unlocked! Come back tomorrow to keep your practice streak alive.";
  }

  if (!profile.trophies.find((trophy) => trophy.id === "three-day-streak")?.unlocked
    && profile.currentStreak === 2) {
    return "One more day of practice will unlock your 3-day streak trophy!";
  }

  const nextQuizTrophy = profile.trophies
    .filter((trophy) => ["five-quizzes", "ten-quizzes"].includes(trophy.id) && !trophy.unlocked)
    .sort((left, right) => left.target - right.target)[0];
  if (nextQuizTrophy) {
    const remaining = nextQuizTrophy.target - profile.completedQuizzes;
    if (remaining === 1) return "Just one more quiz to unlock your next trophy!";
    return `${remaining} more quizzes to unlock the ${nextQuizTrophy.title} trophy. Keep going!`;
  }

  return "Great work! Keep practising to get closer to your next trophy.";
}
