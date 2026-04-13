import type {
  CardState,
  CardType,
  CloudPayload,
  Direction,
  ExportPayload,
  LocalSnapshot,
  ReviewResult,
  SessionFilters,
  SmartResult,
  SrsLevel,
  StudyStats,
  TestResult,
  VocabularyItem,
} from "./types";

export const DAY = 24 * 60 * 60 * 1000;
export const BASE_SRS_DAYS = [0, 1, 2, 4, 7, 15] as const;
export const STORAGE_KEY = "english-memory-trainer-ios-v11-items";
export const STATS_KEY = "english-memory-trainer-ios-v11-stats";
export const TOPICS_KEY = "english-memory-trainer-ios-v11-topics";
export const SUPABASE_URL = "https://llthyqksyxzjawgnwglb.supabase.co";
export const SUPABASE_ANON_KEY = "sb_publishable_CvBFspfGKPpXx9JAsoi_Hw_2t_jSDvg";

export function createId(): string {
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function formatDayKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function todayKey(): string {
  return formatDayKey(new Date());
}

export function timestampToLocalDayKey(timestamp: number): string {
  return formatDayKey(new Date(timestamp));
}

export function dateDiffInDays(a: string, b: string): number {
  const aDate = new Date(`${a}T00:00:00`);
  const bDate = new Date(`${b}T00:00:00`);
  return Math.round((bDate.getTime() - aDate.getTime()) / DAY);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function registerStudyDay(previous: StudyStats): StudyStats {
  const normalized = normalizeStats(previous);
  const today = todayKey();
  if (normalized.lastStudyDate === today) {
    return {
      ...normalized,
      studyDates: uniqueValues(normalized.studyDates).sort(),
    };
  }

  const nextStudyDates = normalized.studyDates.includes(today)
    ? normalized.studyDates
    : [...normalized.studyDates, today].sort();

  let streakDays = 1;
  if (normalized.lastStudyDate) {
    const diff = dateDiffInDays(normalized.lastStudyDate, today);
    if (diff === 1) {
      streakDays = normalized.streakDays + 1;
    }
  }

  return {
    ...normalized,
    streakDays,
    totalStudyDays: nextStudyDates.length,
    lastStudyDate: today,
    studyDates: nextStudyDates,
    todayMistakeIds: [],
  };
}

export function createDefaultStats(): StudyStats {
  const today = todayKey();
  return {
    streakDays: 1,
    totalStudyDays: 1,
    lastStudyDate: today,
    studyDates: [today],
    dailyGoal: 15,
    todayMistakeIds: [],
  };
}

export function createDefaultTopics(): string[] {
  return ["small-talk", "work", "messages", "daily-life", "travel"];
}

export function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function uniqueValues(values: string[]): string[] {
  return [...new Set(values.map((value) => value.trim()).filter(Boolean))];
}

export function normalize(text: string): string {
  return String(text || "")
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[.,!?;:]/g, "")
    .trim()
    .replace(/\s+/g, " ");
}

export function guessTypeFromFront(front: string): CardType {
  return front.trim().includes(" ") ? "phrase" : "word";
}

export function buildSituation(front: string, example: string, category: string): string {
  if (example.trim()) {
    return `Используй это в ситуации: ${example.trim()}`;
  }
  if (category.trim()) {
    return `Используй это в теме: ${category.trim()}`;
  }
  return `Используй фразу: ${front.trim()}`;
}

type NewItemInput = Omit<
  VocabularyItem,
  | "id"
  | "srsLevel"
  | "state"
  | "dueAt"
  | "mistakes"
  | "hits"
  | "lastReviewedAt"
  | "source"
  | "easeFactor"
  | "consecutiveCorrect"
  | "averageResponseMs"
> & { source?: VocabularyItem["source"] };

export function buildItem(data: NewItemInput): VocabularyItem {
  return {
    id: createId(),
    srsLevel: 0,
    state: "new",
    dueAt: Date.now(),
    mistakes: 0,
    hits: 0,
    lastReviewedAt: null,
    source: data.source ?? "default",
    easeFactor: 2.3,
    consecutiveCorrect: 0,
    averageResponseMs: 0,
    ...data,
  };
}

export function createDefaultWords(): VocabularyItem[] {
  return [
    buildItem({
      type: "phrase",
      front: "What’s going on?",
      back: "Что происходит?",
      example: "Hey, what’s going on here?",
      example2: "What’s going on with this machine?",
      situation: "Ты видишь странную ситуацию и спрашиваешь, что происходит.",
      category: "daily-life",
    }),
    buildItem({
      type: "phrase",
      front: "I’ll get back to you.",
      back: "Я свяжусь с тобой позже.",
      example: "I’ll get back to you after work.",
      example2: "I’m busy now, but I’ll get back to you tonight.",
      situation: "Ты пока не можешь ответить и напишешь позже.",
      category: "messages",
    }),
    buildItem({
      type: "phrase",
      front: "Take your time.",
      back: "Не спеши.",
      example: "Take your time, no rush.",
      example2: "Take your time and read it carefully.",
      situation: "Ты хочешь сказать человеку, что торопиться не нужно.",
      category: "small-talk",
    }),
    buildItem({
      type: "phrase",
      front: "Sounds good.",
      back: "Звучит хорошо.",
      example: "Let’s meet at 6. Sounds good.",
      example2: "Your plan sounds good to me.",
      situation: "Ты соглашаешься с предложенным планом.",
      category: "small-talk",
    }),
    buildItem({
      type: "phrase",
      front: "I’m just kidding.",
      back: "Я просто шучу.",
      example: "Relax, I’m just kidding.",
      example2: "Don’t worry, I’m just kidding.",
      situation: "Ты хочешь показать, что это была шутка.",
      category: "small-talk",
    }),
    buildItem({
      type: "phrase",
      front: "No worries.",
      back: "Без проблем.",
      example: "No worries, I’ll help you.",
      example2: "No worries, it happens.",
      situation: "Ты хочешь успокоить человека.",
      category: "small-talk",
    }),
    buildItem({
      type: "phrase",
      front: "That makes sense.",
      back: "Это имеет смысл.",
      example: "Yeah, that makes sense now.",
      example2: "Your explanation makes sense.",
      situation: "Ты понял объяснение и хочешь это показать.",
      category: "small-talk",
    }),
    buildItem({
      type: "phrase",
      front: "I’m on my way.",
      back: "Я уже в пути.",
      example: "I’m on my way, I’ll be there soon.",
      example2: "Wait for me, I’m on my way.",
      situation: "Ты уже едешь и хочешь сообщить об этом.",
      category: "messages",
    }),
    buildItem({
      type: "phrase",
      front: "Let me check.",
      back: "Дай мне проверить.",
      example: "Let me check the details.",
      example2: "Let me check it first.",
      situation: "Ты хочешь сначала проверить информацию.",
      category: "work",
    }),
    buildItem({
      type: "phrase",
      front: "It depends.",
      back: "Это зависит от ситуации.",
      example: "It depends on the weather.",
      example2: "It depends on how much time we have.",
      situation: "Ответ зависит от условий.",
      category: "small-talk",
    }),
  ];
}

export function getMultipleChoiceOptions(
  items: VocabularyItem[],
  current: VocabularyItem | null,
  direction: Direction,
): string[] {
  if (!current) {
    return [];
  }

  const expected = direction === "en-ru" ? current.back : current.front;
  const pool = items
    .filter((item) => item.id !== current.id)
    .map((item) => (direction === "en-ru" ? item.back : item.front));
  const wrongOptions = shuffle(uniqueValues(pool)).slice(0, 3);
  return shuffle(uniqueValues([...wrongOptions, expected]));
}

export function getSmartReviewResult(ok: boolean, responseMs: number, item: VocabularyItem): SmartResult {
  if (!ok) {
    return { result: "again", label: "Ошибка - покажем снова очень скоро" };
  }
  if (item.mistakes >= 3 && responseMs > 9000) {
    return { result: "hard", label: "Верно, но слово пока нестабильное" };
  }
  if (responseMs > 7000) {
    return { result: "hard", label: "Верно, но слишком медленно" };
  }
  if (responseMs < 2500 && item.consecutiveCorrect >= 1) {
    return { result: "easy", label: "Быстрый уверенный ответ" };
  }
  return { result: "hard", label: "Верно, ещё немного закрепим" };
}

export function getGameFeedback(ok: boolean, mistakes: number, responseMs: number): string {
  if (ok) {
    if (responseMs < 2500) {
      return "Идеально!";
    }
    if (responseMs < 5000) {
      return "Отлично!";
    }
    return "Хорошо, но можно быстрее";
  }
  if (mistakes === 0) {
    return "Нормально, пробуем ещё";
  }
  if (mistakes < 3) {
    return "Ты близко, давай ещё раз";
  }
  return "Это слабое место - сейчас добьём";
}

export function applySmartSrs(item: VocabularyItem, result: ReviewResult, responseMs: number): VocabularyItem {
  const now = Date.now();
  const priorAverage = item.averageResponseMs || responseMs;
  const nextAverage = Math.round(priorAverage * 0.7 + responseMs * 0.3);

  if (result === "again") {
    return {
      ...item,
      srsLevel: 0,
      state: "learning",
      dueAt: now + 15 * 60 * 1000,
      mistakes: item.mistakes + 1,
      hits: item.hits,
      easeFactor: clamp(item.easeFactor - 0.2, 1.3, 3.0),
      consecutiveCorrect: 0,
      averageResponseMs: nextAverage,
      lastReviewedAt: now,
    };
  }

  const speedBonus = responseMs < 2500 ? 0.2 : responseMs < 5000 ? 0.08 : responseMs > 9000 ? -0.15 : -0.05;
  const errorPenalty = item.mistakes >= 4 ? -0.2 : item.mistakes >= 2 ? -0.1 : 0;
  const resultBonus = result === "easy" ? 0.18 : 0.04;
  const nextEaseFactor = clamp(item.easeFactor + speedBonus + resultBonus + errorPenalty, 1.3, 3.0);

  const nextLevel = clamp(item.srsLevel + (result === "easy" ? 2 : 1), 1, 5) as SrsLevel;
  const baseDays = BASE_SRS_DAYS[nextLevel];
  const stabilityBonus = item.consecutiveCorrect >= 4 ? 1.18 : item.consecutiveCorrect >= 2 ? 1.08 : 1;
  const mistakePenalty = item.mistakes >= 3 ? 0.7 : item.mistakes >= 1 ? 0.85 : 1;
  const rawDays = baseDays * nextEaseFactor * stabilityBonus * mistakePenalty;
  const finalDays = Math.max(result === "easy" ? 2 : 1, Math.round(rawDays));

  return {
    ...item,
    srsLevel: nextLevel,
    state: nextLevel >= 3 ? "known" : "learning",
    dueAt: now + finalDays * DAY,
    mistakes: item.mistakes,
    hits: item.hits + 1,
    easeFactor: nextEaseFactor,
    consecutiveCorrect: item.consecutiveCorrect + 1,
    averageResponseMs: nextAverage,
    lastReviewedAt: now,
  };
}

export function getDueLabel(item: VocabularyItem): string {
  const diff = item.dueAt - Date.now();
  if (diff <= 0) {
    return "Сейчас";
  }
  const hours = Math.max(1, Math.round(diff / (60 * 60 * 1000)));
  if (hours < 24) {
    return `Через ${hours} ч`;
  }
  const days = Math.max(1, Math.round(diff / DAY));
  return `Через ${days} д`;
}

export function buildExportPayload(items: VocabularyItem[], topics: string[], stats: StudyStats): ExportPayload {
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    items,
    topics,
    stats,
  };
}

function normalizeCardState(value: unknown): CardState {
  return value === "learning" || value === "known" || value === "new" ? value : "new";
}

function normalizeSrsLevel(value: unknown): SrsLevel {
  if (typeof value !== "number") {
    return 0;
  }
  return clamp(Math.round(value), 0, 5) as SrsLevel;
}

function normalizeNumber(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function normalizeNullableNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

export function normalizeItem(input: Partial<VocabularyItem>): VocabularyItem {
  const front = typeof input.front === "string" ? input.front.trim() : "";
  const back = typeof input.back === "string" ? input.back.trim() : "";
  const category = typeof input.category === "string" && input.category.trim() ? input.category.trim() : "general";
  const example = typeof input.example === "string" ? input.example : "";
  const example2 = typeof input.example2 === "string" ? input.example2 : "";
  const type = input.type === "word" || input.type === "phrase" ? input.type : guessTypeFromFront(front);

  return {
    id: typeof input.id === "string" && input.id.trim() ? input.id : createId(),
    type,
    front,
    back,
    example,
    example2,
    situation:
      typeof input.situation === "string" && input.situation.trim()
        ? input.situation
        : buildSituation(front, example, category),
    category,
    srsLevel: normalizeSrsLevel(input.srsLevel),
    state: normalizeCardState(input.state),
    dueAt: normalizeNumber(input.dueAt, Date.now()),
    mistakes: Math.max(0, normalizeNumber(input.mistakes, 0)),
    hits: Math.max(0, normalizeNumber(input.hits, 0)),
    lastReviewedAt: normalizeNullableNumber(input.lastReviewedAt),
    source: input.source === "user" ? "user" : "default",
    easeFactor: clamp(normalizeNumber(input.easeFactor, 2.3), 1.3, 3.0),
    consecutiveCorrect: Math.max(0, normalizeNumber(input.consecutiveCorrect, 0)),
    averageResponseMs: Math.max(0, normalizeNumber(input.averageResponseMs, 0)),
  };
}

export function normalizeItems(input: unknown): VocabularyItem[] {
  if (!Array.isArray(input)) {
    return [];
  }

  return input
    .map((value) => normalizeItem((value ?? {}) as Partial<VocabularyItem>))
    .filter((item) => item.front && item.back);
}

export function normalizeTopics(input: unknown, items: VocabularyItem[] = []): string[] {
  const fromInput = Array.isArray(input) ? input.filter((value): value is string => typeof value === "string") : [];
  const fromItems = items.map((item) => item.category);
  const normalized = uniqueValues([...fromInput, ...fromItems]);
  return normalized.length > 0 ? normalized : createDefaultTopics();
}

export function normalizeStats(input: Partial<StudyStats> | null | undefined): StudyStats {
  const fallback = createDefaultStats();
  if (!input) {
    return fallback;
  }

  const studyDates = Array.isArray(input.studyDates)
    ? uniqueValues(input.studyDates.filter((value): value is string => typeof value === "string")).sort()
    : fallback.studyDates;

  return {
    streakDays: Math.max(1, normalizeNumber(input.streakDays, fallback.streakDays)),
    totalStudyDays: Math.max(studyDates.length, normalizeNumber(input.totalStudyDays, studyDates.length || 1)),
    lastStudyDate: typeof input.lastStudyDate === "string" ? input.lastStudyDate : studyDates[studyDates.length - 1] ?? null,
    studyDates: studyDates.length > 0 ? studyDates : fallback.studyDates,
    dailyGoal: clamp(Math.round(normalizeNumber(input.dailyGoal, fallback.dailyGoal)), 5, 100),
    todayMistakeIds: Array.isArray(input.todayMistakeIds)
      ? uniqueValues(input.todayMistakeIds.filter((value): value is string => typeof value === "string"))
      : [],
  };
}

export function normalizeSnapshot(input: Partial<CloudPayload> | LocalSnapshot | null | undefined): LocalSnapshot {
  const items = Array.isArray(input?.items) ? normalizeItems(input?.items) : createDefaultWords();
  const topics = normalizeTopics(input?.topics, items);
  const stats = registerStudyDay(normalizeStats(input?.stats));
  return { items, topics, stats };
}

export function selectSessionItems(items: VocabularyItem[], filters: SessionFilters, now = Date.now()): VocabularyItem[] {
  const due = items.filter((item) => item.dueAt <= now);
  const fresh = items.filter((item) => item.state === "new");
  let chosen: VocabularyItem[] = [];

  if (filters.sessionPreset === "review") {
    chosen = [...due];
  } else if (filters.sessionPreset === "new") {
    chosen = shuffle(fresh).slice(0, filters.dailyGoal);
  } else if (filters.sessionPreset === "mistakes") {
    chosen = items
      .filter((item) => filters.todayMistakeIds.includes(item.id))
      .sort((a, b) => b.mistakes - a.mistakes)
      .slice(0, Math.max(8, filters.dailyGoal));
  } else {
    const reviewPart = [...due]
      .sort((a, b) => {
        const aPriority = a.mistakes * 12 - a.hits + (a.dueAt <= now ? 100 : 0);
        const bPriority = b.mistakes * 12 - b.hits + (b.dueAt <= now ? 100 : 0);
        return bPriority - aPriority;
      })
      .slice(0, Math.max(8, filters.dailyGoal));

    const hardPart = items
      .filter((item) => item.mistakes >= 2 && !reviewPart.some((reviewItem) => reviewItem.id === item.id))
      .sort((a, b) => b.mistakes - a.mistakes)
      .slice(0, 4);

    const newPart = shuffle(
      fresh.filter(
        (item) => !reviewPart.some((reviewItem) => reviewItem.id === item.id) && !hardPart.some((hardItem) => hardItem.id === item.id),
      ),
    ).slice(0, Math.max(2, Math.round(filters.dailyGoal / 3)));

    chosen = [...reviewPart, ...hardPart, ...newPart];
  }

  chosen = chosen.filter((item) => {
    if (filters.filter !== "all" && item.type !== filters.filter) {
      return false;
    }
    if (filters.categoryFilter !== "all" && item.category !== filters.categoryFilter) {
      return false;
    }
    if (filters.onlyHard && item.mistakes < 2) {
      return false;
    }
    if (filters.onlyDue && filters.sessionPreset !== "new" && item.dueAt > now) {
      return false;
    }
    return true;
  });

  if (filters.mode === "typing" || filters.mode === "situation") {
    return [...chosen].sort((a, b) => {
      const aPriority = a.mistakes * 10 - a.hits + (a.dueAt <= now ? 100 : 0);
      const bPriority = b.mistakes * 10 - b.hits + (b.dueAt <= now ? 100 : 0);
      return bPriority - aPriority;
    });
  }

  return shuffle(chosen);
}

export function runSelfTests(): TestResult[] {
  const items = createDefaultWords();
  const options = getMultipleChoiceOptions(items, items[0], "en-ru");
  const reviewedAgain = applySmartSrs(items[0], "again", 6000);
  const reviewedEasy = applySmartSrs({ ...items[0], consecutiveCorrect: 2 }, "easy", 1800);
  const smartFast = getSmartReviewResult(true, 1800, { ...items[0], consecutiveCorrect: 2 });
  const smartSlow = getSmartReviewResult(true, 9800, items[0]);
  const sameDay = registerStudyDay({
    streakDays: 3,
    totalStudyDays: 3,
    lastStudyDate: todayKey(),
    studyDates: [todayKey()],
    dailyGoal: 15,
    todayMistakeIds: [],
  });
  const oldDay = registerStudyDay({
    streakDays: 5,
    totalStudyDays: 5,
    lastStudyDate: "2000-01-01",
    studyDates: ["2000-01-01"],
    dailyGoal: 15,
    todayMistakeIds: ["x"],
  });
  const payload = buildExportPayload(items, createDefaultTopics(), createDefaultStats());
  const normalizedStats = normalizeStats({ dailyGoal: 300, todayMistakeIds: ["1", "1"] });
  const normalizedItem = normalizeItem({ front: "hello", back: "привет", mistakes: -5 });
  const selectedNew = selectSessionItems(items, {
    sessionPreset: "new",
    filter: "all",
    categoryFilter: "all",
    onlyDue: true,
    onlyHard: false,
    mode: "typing",
    dailyGoal: 3,
    todayMistakeIds: [],
  });

  return [
    { name: "multiple choice includes correct answer", passed: options.includes(items[0].back) },
    { name: "multiple choice keeps options unique", passed: new Set(options).size === options.length },
    { name: "smart again creates short retry", passed: reviewedAgain.dueAt - Date.now() < DAY },
    { name: "smart easy increases level", passed: reviewedEasy.srsLevel >= 2 },
    { name: "fast answer can become easy", passed: smartFast.result === "easy" },
    { name: "slow answer becomes hard", passed: smartSlow.result === "hard" },
    { name: "same-day visit keeps streak", passed: sameDay.streakDays === 3 },
    { name: "missed day resets streak", passed: oldDay.streakDays === 1 },
    { name: "new day clears daily mistakes", passed: oldDay.todayMistakeIds.length === 0 },
    { name: "export payload has version", passed: payload.version === 1 && payload.items.length >= 10 },
    { name: "stats normalization clamps daily goal", passed: normalizedStats.dailyGoal === 100 },
    { name: "item normalization removes negative mistakes", passed: normalizedItem.mistakes === 0 },
    { name: "new session ignores only-due filter", passed: selectedNew.length > 0 },
  ];
}
