import React, { useEffect, useMemo, useRef, useState } from "react";
import { Animated, Modal, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import {
  isSupabaseConfigured,
  loadUserProgress,
  loginWithEmail,
  logoutCurrentUser,
  registerWithEmail,
  saveUserProgress,
  sendPasswordResetEmail,
  subscribeToAuth,
  updateCurrentUserPassword,
} from "./services/supabase";

const translations = {
  ru: {
    home: "Главная",
    training: "Тренировка",
    dictionary: "Словарь",
    settings: "Настройки",
    homeSubtitle: "Статистика изучения слов и фраз.",
    cardsInDictionary: "Карточек в словаре",
    learnedCards: "Изучено карточек",
    knownAnswers: "Правильных ответов",
    needRepeat: "На повторение",
    accuracy: "Точность",
    bestStreak: "Лучшая серия",
    todayProgress: "Прогресс за день",
    totalAttempts: "Всего попыток",
    currentStreak: "Текущая серия",
    streakLabel: "Текущая серия дней",
    lastTraining: "Последняя тренировка",
    notYet: "еще не было",
    todayPlan: "План на сегодня",
    stepWarmup: "Разогрев",
    stepReinforce: "Закрепление",
    stepWeak: "Добивка слабых мест",
    dayClosed: "День закрыт",
    continueTraining: "Продолжить тренировку",
    retention7d: "Удержание 7д",
    stability14d: "Стабильность 14д",
    weakTopics: "Слабые темы",
    freezeIn: "До следующего freeze",
    freezeCharges: "Freeze",
    weeklyQuest: "Недельный квест",
    reward: "Награда",
    trainingsToday: "Тренировок сегодня",
    cardStatus: "Статус",
    cardAttempts: "Попыток",
    cardStateNew: "Новая",
    cardStateLearning: "В процессе",
    cardStateStrong: "Закреплена",
    cardStateHard: "Сложная",
    trainingSubtitle: "Повторяй карточки и отмечай, что знаешь, а что нужно закрепить.",
    modeTitle: "Режим тренировки",
    modeFlashcards: "Карточки",
    modeTyping: "Ввод ответа",
    modeMultiple: "Выбор ответа",
    modeBuilder: "Сборка фразы",
    modeCloze: "Пропуск",
    modeReverse: "Обратный перевод",
    modeSprint: "Спринт 60с",
    modeDifficult: "Сложные слова",
    modeSrs: "Повтор сегодня",
    modeHintBuilder: "Собери фразу из слов в правильном порядке.",
    modeHintCloze: "Вставь пропущенное слово в предложении.",
    modeHintReverse: "Переведи с русского на английский.",
    modeHintSprint: "60 секунд на максимум правильных ответов.",
    modeHintDifficult: "Тренировка карточек, где было больше ошибок.",
    modeHintSrs: "Повтори карточки, которые пора закрепить сегодня.",
    sprintTime: "Осталось времени",
    sprintScore: "Счёт",
    sprintBest: "Рекорд",
    assembledPhrase: "Собранная фраза",
    checkPhrase: "Проверить фразу",
    clear: "Очистить",
    fillGap: "Заполни пропуск",
    enterMissingWord: "Введи пропущенное слово",
    reversePrompt: "Переведи на английский",
    cardsAvailable: "Доступно карточек",
    startTraining: "Начать тренировку",
    trainingComplete: "Тренировка завершена",
    resultsTitle: "Результаты тренировки",
    resultsTotal: "Всего карточек",
    resultsAccuracy: "Точность",
    close: "Закрыть",
    know: "Знаю",
    notKnow: "Не знаю",
    repeat: "Повторить",
    trainAgain: "Пройти еще раз",
    word: "Слово",
    phrase: "Фраза",
    showAnswer: "Показать перевод и примеры",
    checkAnswer: "Проверить",
    nextCard: "Следующая карточка",
    finishTraining: "Завершить тренировку",
    enterTranslation: "Введи перевод",
    chooseOption: "Выбери правильный перевод",
    correct: "Верно",
    incorrect: "Неверно",
    correctAnswer: "Правильный ответ",
    cardProgress: "Карточка",
    of: "из",
    dictionarySubtitle: "Добавляй свои слова и фразы, перевод и два примера.",
    newCard: "Новая карточка",
    termPlaceholder: "Слово или фраза на английском",
    translationPlaceholder: "Перевод",
    addExample: "+ Добавить пример",
    hideExamples: "+ Скрыть примеры",
    example1Placeholder: "Пример 1",
    example2Placeholder: "Пример 2",
    addToDictionary: "Добавить в словарь",
    allCards: "Все карточки",
    searchDictionary: "Поиск по словарю",
    delete: "Удалить",
    edit: "Редактировать",
    save: "Сохранить",
    cancel: "Отмена",
    settingsSubtitle: "Персонализация приложения.",
    languageTitle: "Язык интерфейса",
    languageDescription: "Выбери удобный язык приложения.",
    themeTitle: "Тема",
    themeDescription: "Выбери светлую или темную тему.",
    themeLight: "Светлая",
    themeDark: "Темная",
    languageRussian: "Русский",
    languageEnglish: "English",
  },
  en: {
    home: "Home",
    training: "Training",
    dictionary: "Dictionary",
    settings: "Settings",
    homeSubtitle: "Learning stats for your words and phrases.",
    cardsInDictionary: "Cards in dictionary",
    learnedCards: "Learned cards",
    knownAnswers: "Known answers",
    needRepeat: "Need repeat",
    accuracy: "Accuracy",
    bestStreak: "Best streak",
    todayProgress: "Today progress",
    totalAttempts: "Total attempts",
    currentStreak: "Current streak",
    streakLabel: "Current streak (days)",
    lastTraining: "Last training",
    notYet: "not yet",
    todayPlan: "Today's plan",
    stepWarmup: "Warm-up",
    stepReinforce: "Reinforcement",
    stepWeak: "Weak spots",
    dayClosed: "Day closed",
    continueTraining: "Continue training",
    retention7d: "Retention 7d",
    stability14d: "Stability 14d",
    weakTopics: "Weak topics",
    freezeIn: "To next freeze",
    freezeCharges: "Freeze",
    weeklyQuest: "Weekly quest",
    reward: "Reward",
    trainingsToday: "Trainings today",
    cardStatus: "Status",
    cardAttempts: "Attempts",
    cardStateNew: "New",
    cardStateLearning: "Learning",
    cardStateStrong: "Strong",
    cardStateHard: "Hard",
    trainingSubtitle: "Review cards and mark if you know them or need repetition.",
    modeTitle: "Training mode",
    modeFlashcards: "Flashcards",
    modeTyping: "Type answer",
    modeMultiple: "Multiple choice",
    modeBuilder: "Build phrase",
    modeCloze: "Fill gap",
    modeReverse: "Reverse translation",
    modeSprint: "Sprint 60s",
    modeDifficult: "Difficult words",
    modeSrs: "Review today",
    modeHintBuilder: "Build the phrase from shuffled words.",
    modeHintCloze: "Fill the missing word in the sentence.",
    modeHintReverse: "Translate from Russian to English.",
    modeHintSprint: "60 seconds to get max correct answers.",
    modeHintDifficult: "Practice cards where you made more mistakes.",
    modeHintSrs: "Review cards that should be repeated today.",
    sprintTime: "Time left",
    sprintScore: "Score",
    sprintBest: "Best",
    assembledPhrase: "Built phrase",
    checkPhrase: "Check phrase",
    clear: "Clear",
    fillGap: "Fill the gap",
    enterMissingWord: "Enter missing word",
    reversePrompt: "Translate to English",
    cardsAvailable: "Cards available",
    startTraining: "Start training",
    trainingComplete: "Training complete",
    resultsTitle: "Training results",
    resultsTotal: "Total cards",
    resultsAccuracy: "Accuracy",
    close: "Close",
    know: "Know",
    notKnow: "Don't know",
    repeat: "Repeat",
    trainAgain: "Train again",
    word: "Word",
    phrase: "Phrase",
    showAnswer: "Show translation and examples",
    checkAnswer: "Check answer",
    nextCard: "Next card",
    finishTraining: "Finish training",
    enterTranslation: "Enter translation",
    chooseOption: "Choose the correct translation",
    correct: "Correct",
    incorrect: "Incorrect",
    correctAnswer: "Correct answer",
    cardProgress: "Card",
    of: "of",
    dictionarySubtitle: "Add your words or phrases, translation, and two examples.",
    newCard: "New card",
    termPlaceholder: "Word or phrase in English",
    translationPlaceholder: "Translation",
    addExample: "+ Add example",
    hideExamples: "+ Hide examples",
    example1Placeholder: "Example 1",
    example2Placeholder: "Example 2",
    addToDictionary: "Add to dictionary",
    allCards: "All cards",
    searchDictionary: "Search in dictionary",
    delete: "Delete",
    edit: "Edit",
    save: "Save",
    cancel: "Cancel",
    settingsSubtitle: "Application personalization.",
    languageTitle: "Interface language",
    languageDescription: "Choose your preferred app language.",
    themeTitle: "Theme",
    themeDescription: "Switch between light and dark theme.",
    themeLight: "Light",
    themeDark: "Dark",
    languageRussian: "Русский",
    languageEnglish: "English",
  },
};

function createId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function formatDate(date, language) {
  const locale = language === "ru" ? "ru-RU" : "en-US";
  return date.toLocaleDateString(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

const PROGRESSION_CONFIG = {
  dailyGoalDefault: 15,
  dailyGoalMin: 1,
  dailyGoalMax: 50,
  dailyStepSize: 5,
  xp: {
    baseCorrect: 10,
    overdueBonus: 4,
    hardModeFirstTryBonus: 3,
    fastAnswerBonus: 2,
    knownMistakePenalty: 4,
    weeklyReward: 120,
  },
  antiFarm: {
    newCardsSoftCap: 20,
    newCardMultiplierAfterCap: 0.5,
    freshReviewIntervalMs: 20 * 60 * 1000,
  },
  overdueGraceMs: 12 * 60 * 60 * 1000,
  fastAnswerMs: 4500,
  maxFreezes: 2,
  freezeGrantEveryClosedDays: 7,
  rollingRetentionDays: 7,
  stabilityWindowDays: 14,
  weeklyQuestTargets: {
    daysClosed: 5,
    typingCorrect: 60,
    workAccuracyPercent: 80,
    workMinAttempts: 20,
  },
};

function clampNumber(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function todayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseDayKey(dayKey) {
  if (!dayKey || !/^\d{4}-\d{2}-\d{2}$/.test(dayKey)) {
    return new Date();
  }
  const [y, m, d] = dayKey.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function dayDiff(fromKey, toKey) {
  const from = parseDayKey(fromKey);
  const to = parseDayKey(toKey);
  const fromUtc = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
  const toUtc = Date.UTC(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.round((toUtc - fromUtc) / (24 * 60 * 60 * 1000));
}

function addDays(dayKey, delta) {
  const date = parseDayKey(dayKey);
  date.setDate(date.getDate() + delta);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function weekKeyFromDay(dayKey) {
  const date = parseDayKey(dayKey);
  const day = (date.getDay() + 6) % 7;
  date.setDate(date.getDate() - day);
  const y = date.getFullYear();
  const start = new Date(y, 0, 1);
  const startDay = (start.getDay() + 6) % 7;
  const firstMonday = new Date(y, 0, 1 + ((7 - startDay) % 7));
  const diffDays = Math.floor((date.getTime() - firstMonday.getTime()) / (24 * 60 * 60 * 1000));
  const week = diffDays >= 0 ? Math.floor(diffDays / 7) + 1 : 1;
  return `${y}-W${String(Math.max(1, week)).padStart(2, "0")}`;
}

function pickQuestType(weekKey) {
  const checksum = weekKey.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const quests = ["days", "typing", "work"];
  return quests[checksum % quests.length];
}

function inferTopic(card) {
  const sample = `${card.term || ""} ${card.translation || ""} ${card.example1 || ""} ${card.example2 || ""}`.toLowerCase();
  if (/(meeting|project|deadline|email|office|client|работ|проект|задач|коллег|job)/i.test(sample)) return "work";
  if (/(travel|airport|flight|hotel|taxi|ticket|поездк|путеш|отел|аэропорт)/i.test(sample)) return "travel";
  if (/(message|call|text|phone|сообщ|звон|чат)/i.test(sample)) return "messages";
  if (card.kind === "phrase") return "small-talk";
  return "daily-life";
}

function normalizeCard(card) {
  const normalized = { ...card };
  normalized.kind = normalized.kind === "phrase" ? "phrase" : "word";
  normalized.knownCount = Number.isFinite(normalized.knownCount) ? Math.max(0, normalized.knownCount) : 0;
  normalized.repeatCount = Number.isFinite(normalized.repeatCount) ? Math.max(0, normalized.repeatCount) : 0;
  normalized.source = normalized.source === "default" ? "default" : "user";
  normalized.studyQueued = Boolean(normalized.studyQueued);
  normalized.topic = typeof normalized.topic === "string" && normalized.topic.trim() ? normalized.topic : inferTopic(normalized);
  normalized.lastAnsweredAt = Number.isFinite(normalized.lastAnsweredAt) ? normalized.lastAnsweredAt : null;
  normalized.nextDueAt = Number.isFinite(normalized.nextDueAt) ? normalized.nextDueAt : null;
  return normalized;
}

function normalizeCards(cards) {
  if (!Array.isArray(cards)) return initialCards();
  return cards.map(normalizeCard);
}

function makeRetentionEntry(day) {
  return { day, reviewed: 0, correct: 0 };
}

function ensureWeeklyQuest(weeklyQuest, day) {
  const targetWeekKey = weekKeyFromDay(day);
  if (weeklyQuest && weeklyQuest.weekKey === targetWeekKey) return weeklyQuest;
  return {
    weekKey: targetWeekKey,
    type: pickQuestType(targetWeekKey),
    daysClosed: 0,
    typingCorrect: 0,
    workCorrect: 0,
    workTotal: 0,
    rewardClaimed: false,
  };
}

function normalizeStats(rawStats, language) {
  const nowDay = todayKey();
  const parsed = rawStats || {};
  const rawDailyGoal = Number.isFinite(parsed.dailyGoal) ? Math.round(parsed.dailyGoal) : PROGRESSION_CONFIG.dailyGoalDefault;
  const dailyGoal = clampNumber(rawDailyGoal, PROGRESSION_CONFIG.dailyGoalMin, PROGRESSION_CONFIG.dailyGoalMax);
  const normalized = {
    knownAnswers: Number.isFinite(parsed.knownAnswers) ? Math.max(0, parsed.knownAnswers) : 0,
    repeatAnswers: Number.isFinite(parsed.repeatAnswers) ? Math.max(0, parsed.repeatAnswers) : 0,
    currentStreak: Number.isFinite(parsed.currentStreak) ? Math.max(0, parsed.currentStreak) : 0,
    bestStreak: Number.isFinite(parsed.bestStreak) ? Math.max(0, parsed.bestStreak) : 0,
    lastStudyDate: typeof parsed.lastStudyDate === "string" ? parsed.lastStudyDate : null,
    xp: Number.isFinite(parsed.xp) ? Math.max(0, parsed.xp) : (Number.isFinite(parsed.knownAnswers) ? Math.max(0, parsed.knownAnswers * 10) : 0),
    dailyGoal,
    todayKey: typeof parsed.todayKey === "string" ? parsed.todayKey : nowDay,
    todayQualityAnswers: Number.isFinite(parsed.todayQualityAnswers) ? Math.max(0, parsed.todayQualityAnswers) : 0,
    todayNewCardsLearned: Number.isFinite(parsed.todayNewCardsLearned) ? Math.max(0, parsed.todayNewCardsLearned) : 0,
    todayCompletedTrainings: Number.isFinite(parsed.todayCompletedTrainings) ? Math.max(0, parsed.todayCompletedTrainings) : 0,
    todayTrainingCorrect: Number.isFinite(parsed.todayTrainingCorrect) ? Math.max(0, parsed.todayTrainingCorrect) : 0,
    todayTrainingTotal: Number.isFinite(parsed.todayTrainingTotal) ? Math.max(0, parsed.todayTrainingTotal) : 0,
    todayQualityCardIds: Array.isArray(parsed.todayQualityCardIds) ? [...new Set(parsed.todayQualityCardIds)] : [],
    todayNewCardIds: Array.isArray(parsed.todayNewCardIds) ? [...new Set(parsed.todayNewCardIds)] : [],
    todayReviewedCardIds: Array.isArray(parsed.todayReviewedCardIds) ? [...new Set(parsed.todayReviewedCardIds)] : [],
    todayTypingCorrectIds: Array.isArray(parsed.todayTypingCorrectIds) ? [...new Set(parsed.todayTypingCorrectIds)] : [],
    completedDays: Array.isArray(parsed.completedDays) ? [...new Set(parsed.completedDays)] : [],
    retentionLog: Array.isArray(parsed.retentionLog)
      ? parsed.retentionLog
          .filter((entry) => entry && typeof entry.day === "string")
          .map((entry) => ({
            day: entry.day,
            reviewed: Number.isFinite(entry.reviewed) ? Math.max(0, entry.reviewed) : 0,
            correct: Number.isFinite(entry.correct) ? Math.max(0, entry.correct) : 0,
          }))
      : [],
    freezeCharges: Number.isFinite(parsed.freezeCharges) ? Math.max(0, Math.min(PROGRESSION_CONFIG.maxFreezes, parsed.freezeCharges)) : 0,
    freezeProgressDays: Number.isFinite(parsed.freezeProgressDays) ? Math.max(0, parsed.freezeProgressDays) : 0,
    lastFreezeUseDay: typeof parsed.lastFreezeUseDay === "string" ? parsed.lastFreezeUseDay : null,
    weeklyQuest: ensureWeeklyQuest(parsed.weeklyQuest, nowDay),
  };

  normalized.retentionLog.sort((a, b) => a.day.localeCompare(b.day));
  normalized.completedDays.sort();
  normalized.todayQualityAnswers = Math.max(normalized.todayQualityAnswers, normalized.todayQualityCardIds.length);
  normalized.todayNewCardsLearned = Math.max(normalized.todayNewCardsLearned, normalized.todayNewCardIds.length);
  if (!normalized.retentionLog.some((entry) => entry.day === normalized.todayKey)) {
    normalized.retentionLog.push(makeRetentionEntry(normalized.todayKey));
  }
  normalized.lastStudyDate = normalized.lastStudyDate || formatDate(new Date(), language);
  return normalized;
}

function isDailyGoalClosed(stats) {
  return stats.todayQualityAnswers >= stats.dailyGoal;
}

function rollStatsToToday(rawStats, language) {
  const stats = normalizeStats(rawStats, language);
  const today = todayKey();
  if (stats.todayKey === today) return stats;

  let next = { ...stats };
  const daysMissing = Math.max(1, dayDiff(stats.todayKey, today));
  for (let offset = 1; offset <= daysMissing; offset += 1) {
    const iterDay = addDays(stats.todayKey, offset);
    const previousDay = addDays(iterDay, -1);
    const previousClosed = next.completedDays.includes(previousDay);
    if (!previousClosed && next.currentStreak > 0) {
      if (next.freezeCharges > 0) {
        next.freezeCharges -= 1;
        next.lastFreezeUseDay = iterDay;
      } else {
        next.currentStreak = 0;
      }
    }
  }

  next.todayKey = today;
  next.todayQualityAnswers = 0;
  next.todayNewCardsLearned = 0;
  next.todayCompletedTrainings = 0;
  next.todayTrainingCorrect = 0;
  next.todayTrainingTotal = 0;
  next.todayQualityCardIds = [];
  next.todayNewCardIds = [];
  next.todayReviewedCardIds = [];
  next.todayTypingCorrectIds = [];
  next.weeklyQuest = ensureWeeklyQuest(next.weeklyQuest, today);
  if (!next.retentionLog.some((entry) => entry.day === today)) {
    next.retentionLog = [...next.retentionLog, makeRetentionEntry(today)];
  }
  next.retentionLog = next.retentionLog
    .filter((entry) => dayDiff(entry.day, today) <= 60 && dayDiff(entry.day, today) >= -1)
    .sort((a, b) => a.day.localeCompare(b.day));
  return next;
}

function updateWeeklyQuest(weeklyQuest, context) {
  const next = { ...weeklyQuest };
  if (context.justClosedDay) {
    next.daysClosed += 1;
  }
  if (context.isKnow && context.trainingMode === "typing" && context.countTyping !== false) {
    next.typingCorrect += 1;
  }
  if (context.topic === "work" && context.countWork !== false) {
    next.workTotal += 1;
    if (context.isKnow) {
      next.workCorrect += 1;
    }
  }

  const isCompleted =
    (next.type === "days" && next.daysClosed >= PROGRESSION_CONFIG.weeklyQuestTargets.daysClosed) ||
    (next.type === "typing" && next.typingCorrect >= PROGRESSION_CONFIG.weeklyQuestTargets.typingCorrect) ||
    (next.type === "work" &&
      next.workTotal >= PROGRESSION_CONFIG.weeklyQuestTargets.workMinAttempts &&
      next.workCorrect / Math.max(1, next.workTotal) >= PROGRESSION_CONFIG.weeklyQuestTargets.workAccuracyPercent / 100);

  return { next, isCompleted };
}

function upsertRetention(stats, isReviewCard, isKnow) {
  if (!isReviewCard) return stats.retentionLog;
  return stats.retentionLog.map((entry) => {
    if (entry.day !== stats.todayKey) return entry;
    return {
      ...entry,
      reviewed: entry.reviewed + 1,
      correct: entry.correct + (isKnow ? 1 : 0),
    };
  });
}

function calculateRetention7d(stats) {
  const today = todayKey();
  const recent = stats.retentionLog.filter((entry) => dayDiff(entry.day, today) >= 0 && dayDiff(entry.day, today) < PROGRESSION_CONFIG.rollingRetentionDays);
  const reviewed = recent.reduce((sum, entry) => sum + entry.reviewed, 0);
  const correct = recent.reduce((sum, entry) => sum + entry.correct, 0);
  return reviewed === 0 ? 0 : Math.round((correct / reviewed) * 100);
}

function calculateStability14d(stats) {
  const today = todayKey();
  const count = stats.completedDays.filter((day) => dayDiff(day, today) >= 0 && dayDiff(day, today) < PROGRESSION_CONFIG.stabilityWindowDays).length;
  return count;
}

function freezeDaysToNext(stats) {
  const remaining = PROGRESSION_CONFIG.freezeGrantEveryClosedDays - stats.freezeProgressDays;
  return Math.max(1, remaining);
}

function prettyTopicName(topic, language) {
  const map = {
    work: language === "ru" ? "Работа" : "Work",
    travel: language === "ru" ? "Путешествия" : "Travel",
    messages: language === "ru" ? "Сообщения" : "Messages",
    "small-talk": language === "ru" ? "Small talk" : "Small talk",
    "daily-life": language === "ru" ? "Быт" : "Daily life",
  };
  return map[topic] || topic;
}

function buildWeakTopics(cards) {
  const pointsByTopic = cards.reduce((acc, card) => {
    const topic = card.topic || inferTopic(card);
    const delta = Math.max(0, (card.repeatCount || 0) - (card.knownCount || 0)) + (card.repeatCount >= 2 ? 1 : 0);
    if (!acc[topic]) {
      acc[topic] = 0;
    }
    acc[topic] += delta;
    return acc;
  }, {} as Record<string, number>);
  const entries = Object.entries(pointsByTopic) as Array<[string, number]>;
  return entries
    .filter(([, points]) => points > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);
}

function getWeeklyQuestUi(weeklyQuest, language) {
  const rewardLabel = `${PROGRESSION_CONFIG.xp.weeklyReward} XP`;
  if (weeklyQuest.type === "typing") {
    return {
      title: language === "ru" ? "Недельный квест: typing" : "Weekly quest: typing",
      subtitle: language === "ru" ? "Сделай 60 правильных в режиме ввода" : "Get 60 correct answers in typing mode",
      progress: weeklyQuest.typingCorrect,
      target: PROGRESSION_CONFIG.weeklyQuestTargets.typingCorrect,
      rewardLabel,
    };
  }
  if (weeklyQuest.type === "work") {
    const accuracy = weeklyQuest.workTotal === 0 ? 0 : Math.round((weeklyQuest.workCorrect / weeklyQuest.workTotal) * 100);
    const target = PROGRESSION_CONFIG.weeklyQuestTargets.workAccuracyPercent;
    return {
      title: language === "ru" ? "Недельный квест: тема Work" : "Weekly quest: Work topic",
      subtitle:
        language === "ru"
          ? `Держи точность ${target}% на теме Work (мин. ${PROGRESSION_CONFIG.weeklyQuestTargets.workMinAttempts} попыток)`
          : `Keep ${target}% accuracy in Work topic (min ${PROGRESSION_CONFIG.weeklyQuestTargets.workMinAttempts} attempts)`,
      progress: Math.min(target, accuracy),
      target,
      extraLabel: `${weeklyQuest.workCorrect}/${weeklyQuest.workTotal}`,
      rewardLabel,
    };
  }
  return {
    title: language === "ru" ? "Недельный квест: дисциплина" : "Weekly quest: consistency",
    subtitle: language === "ru" ? "Закрой минимум 5 из 7 дней" : "Close your minimum on 5 of 7 days",
    progress: weeklyQuest.daysClosed,
    target: PROGRESSION_CONFIG.weeklyQuestTargets.daysClosed,
    rewardLabel,
  };
}

function getCardLearningSnapshot(card, language) {
  const known = Math.max(0, Number(card.knownCount) || 0);
  const repeat = Math.max(0, Number(card.repeatCount) || 0);
  const attempts = known + repeat;
  const accuracy = attempts === 0 ? 0 : Math.round((known / attempts) * 100);

  let stateKey = "cardStateNew";
  if (attempts === 0) {
    stateKey = "cardStateNew";
  } else if (known === 0 || (repeat >= known && attempts >= 3)) {
    stateKey = "cardStateHard";
  } else if (accuracy >= 85 && known >= 3) {
    stateKey = "cardStateStrong";
  } else {
    stateKey = "cardStateLearning";
  }

  const statusLabel = translations[language]?.[stateKey] || translations.ru[stateKey];
  return { attempts, accuracy, statusLabel };
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[.,!?;:]/g, "")
    .trim()
    .replace(/\s+/g, " ");
}

function buildMultipleOptions(currentCard, cards) {
  if (!currentCard) return [];
  const expected = currentCard.translation;
  const wrong = shuffle(
    cards
      .filter((card) => card.id !== currentCard.id)
      .map((card) => card.translation)
      .filter(Boolean),
  )
    .filter((value, index, arr) => arr.indexOf(value) === index)
    .slice(0, 3);
  return shuffle([expected, ...wrong]);
}

function splitWords(text) {
  return String(text || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function buildClozeData(card) {
  if (!card) return { sentence: "", expected: "" };
  const source = String(card.example1 || card.term || "").trim();
  const words = splitWords(card.term);
  const expected = words.length > 1
    ? words.slice(0, Math.max(1, words.length - 1)).join(" ")
    : words[0] || "";
  if (!source || !expected) {
    return { sentence: "____", expected };
  }
  const escaped = expected.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`\\b${escaped}\\b`, "i");
  if (pattern.test(source)) {
    return { sentence: source.replace(pattern, "____"), expected };
  }
  return { sentence: `${source} (____)`, expected };
}

function initialCards() {
  return [
    {
      id: createId(),
      kind: "word",
      term: "resilient",
      translation: "стойкий",
      example1: "She is resilient in difficult situations.",
      example2: "Children are often more resilient than adults.",
      knownCount: 0,
      repeatCount: 0,
      source: "user",
      studyQueued: false,
      topic: "work",
      lastAnsweredAt: null,
      nextDueAt: null,
    },
    {
      id: createId(),
      kind: "phrase",
      term: "break the ice",
      translation: "разрядить обстановку",
      example1: "A joke helped break the ice at the meeting.",
      example2: "Small talk is a good way to break the ice.",
      knownCount: 0,
      repeatCount: 0,
      source: "user",
      studyQueued: false,
      topic: "small-talk",
      lastAnsweredAt: null,
      nextDueAt: null,
    },
  ];
}

function formatAuthError(error, language) {
  const code = String(error?.code || "");
  const message = String(error?.message || "");
  const raw = `${code} ${message}`.toLowerCase();

  if (raw.includes("invalid-email") || raw.includes("email_address_invalid")) {
    return language === "ru" ? "Некорректный email." : "Invalid email.";
  }
  if (raw.includes("email-already-in-use") || raw.includes("user already registered")) {
    return language === "ru" ? "Этот email уже зарегистрирован. Попробуйте войти." : "This email is already registered. Try signing in.";
  }
  if (raw.includes("weak-password")) {
    return language === "ru" ? "Пароль слишком простой." : "Password is too weak.";
  }
  if (
    raw.includes("invalid-credential") ||
    raw.includes("wrong-password") ||
    raw.includes("user-not-found") ||
    raw.includes("invalid login credentials")
  ) {
    return language === "ru" ? "Неверный email или пароль." : "Wrong email or password.";
  }
  if (raw.includes("email not confirmed")) {
    return language === "ru" ? "Подтвердите email и затем войдите." : "Please confirm your email, then sign in.";
  }
  if (raw.includes("network-request-failed") || raw.includes("failed to fetch") || raw.includes("network")) {
    return language === "ru" ? "Проблема с сетью. Попробуйте снова." : "Network error. Please try again.";
  }
  if (raw.includes("supabase-not-configured")) {
    return language === "ru"
      ? "Supabase не настроен. Добавьте EXPO_PUBLIC_SUPABASE_* переменные."
      : "Supabase is not configured. Add EXPO_PUBLIC_SUPABASE_* variables.";
  }
  return language === "ru" ? "Не удалось выполнить действие. Попробуйте еще раз." : "Could not complete the action. Please try again.";
}

function NavButton({ label, active, onPress, styles }) {
  return (
    <Pressable style={[styles.navButton, active && styles.navButtonActive]} onPress={onPress}>
      <View pointerEvents="none" style={styles.navButtonGlass} />
      <Text style={[styles.navText, active && styles.navTextActive]}>{label}</Text>
    </Pressable>
  );
}

function StatCard({ label, value, styles }) {
  const rawValue = String(value);
  const isCompact = rawValue.includes(",") || rawValue.length > 22;
  return (
    <View style={styles.statCard}>
      <Text style={[styles.statValue, isCompact && styles.statValueCompact]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function IndexScreen() {
  const [language, setLanguage] = useState("ru");
  const [theme, setTheme] = useState("light");
  const t = translations[language];
  const styles = useMemo(() => createStyles(theme), [theme]);
  const placeholderTextColor = theme === "light" ? "#8E8E93" : "#636366";

  const [tab, setTab] = useState("home");
  const [trainingMode, setTrainingMode] = useState("flashcards");
  const [cards, setCards] = useState(() => normalizeCards(initialCards()));
  const [stats, setStats] = useState(() =>
    normalizeStats(
      {
        knownAnswers: 0,
        repeatAnswers: 0,
        currentStreak: 0,
        bestStreak: 0,
        lastStudyDate: null,
      },
      "ru",
    ),
  );

  const [newKind, setNewKind] = useState("word");
  const [newTerm, setNewTerm] = useState("");
  const [newTranslation, setNewTranslation] = useState("");
  const [newExample1, setNewExample1] = useState("");
  const [newExample2, setNewExample2] = useState("");
  const [showNewCardExamples, setShowNewCardExamples] = useState(false);
  const [search, setSearch] = useState("");
  const [dictionaryPage, setDictionaryPage] = useState("personal");
  const [translatorDirection, setTranslatorDirection] = useState("ru-en");
  const [translatorInput, setTranslatorInput] = useState("");
  const [translatorOutput, setTranslatorOutput] = useState("");
  const [translatorLoading, setTranslatorLoading] = useState(false);
  const [translatorError, setTranslatorError] = useState("");
  const [editingCardId, setEditingCardId] = useState(null);
  const [editTerm, setEditTerm] = useState("");
  const [editTranslation, setEditTranslation] = useState("");
  const [editExample1, setEditExample1] = useState("");
  const [editExample2, setEditExample2] = useState("");
  const [typedAnswer, setTypedAnswer] = useState("");
  const [typedFeedback, setTypedFeedback] = useState(null);
  const [selectedOption, setSelectedOption] = useState("");
  const [multipleFeedback, setMultipleFeedback] = useState(null);
  const [builderSelection, setBuilderSelection] = useState([]);
  const [builderFeedback, setBuilderFeedback] = useState(null);
  const [clozeInput, setClozeInput] = useState("");
  const [clozeFeedback, setClozeFeedback] = useState(null);
  const [sprintTimeLeft, setSprintTimeLeft] = useState(60);
  const [sprintCorrect, setSprintCorrect] = useState(0);
  const [sprintTotal, setSprintTotal] = useState(0);
  const [sprintBest, setSprintBest] = useState(0);
  const [roundStartedAt, setRoundStartedAt] = useState(Date.now());
  const [sessionKnown, setSessionKnown] = useState(0);
  const [sessionRepeat, setSessionRepeat] = useState(0);
  const [showResultModal, setShowResultModal] = useState(false);
  const [pendingTrainingMode, setPendingTrainingMode] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authUser, setAuthUser] = useState(null);
  const [authMode, setAuthMode] = useState("signin");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [showAuthPassword, setShowAuthPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authInfo, setAuthInfo] = useState("");
  const [syncStatus, setSyncStatus] = useState("idle");
  const [accountActionError, setAccountActionError] = useState("");
  const [accountActionInfo, setAccountActionInfo] = useState("");
  const [showChangePasswordForm, setShowChangePasswordForm] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [manualSyncLoading, setManualSyncLoading] = useState(false);
  const [passwordActionLoading, setPasswordActionLoading] = useState(false);
  const [calendarDay, setCalendarDay] = useState(todayKey());
  const [goalSliderWidth, setGoalSliderWidth] = useState(0);
  const [isGoalSliding, setIsGoalSliding] = useState(false);
  const [draftDailyGoal, setDraftDailyGoal] = useState(PROGRESSION_CONFIG.dailyGoalDefault);
  const [slidingGoalValue, setSlidingGoalValue] = useState(PROGRESSION_CONFIG.dailyGoalDefault);
  const correctPulse = useRef(new Animated.Value(1)).current;
  const goalSliderX = useRef(new Animated.Value(0)).current;
  const authExitOpacity = useRef(new Animated.Value(0)).current;
  const authExitTranslateY = useRef(new Animated.Value(0)).current;
  const appEnterOpacity = useRef(new Animated.Value(1)).current;
  const translatorDebounceTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const translatorRequestId = useRef(0);
  const previousSessionFinished = useRef(false);
  const hasHydratedCloudProgress = useRef(false);
  const shouldAnimateAuthSuccess = useRef(false);
  const [showAuthExitAnimation, setShowAuthExitAnimation] = useState(false);

  const [session, setSession] = useState({
    started: false,
    order: [],
    index: 0,
    revealed: false,
    finished: false,
  });

  const liveStats = useMemo(() => rollStatsToToday(stats, language), [stats, language, calendarDay]);
  const totalAttempts = liveStats.knownAnswers + liveStats.repeatAnswers;
  const progressPercent = totalAttempts === 0 ? 0 : Math.round((liveStats.knownAnswers / totalAttempts) * 100);
  const learnedCards = cards.filter((card) => card.knownCount > 0).length;
  const totalXp = liveStats.xp;
  const level = Math.floor(totalXp / 100) + 1;
  const xpInLevel = totalXp % 100;
  const xpToNextLevel = 100 - xpInLevel;
  const dailyQuality = liveStats.todayQualityAnswers;
  const dailyGoal = clampNumber(draftDailyGoal, PROGRESSION_CONFIG.dailyGoalMin, PROGRESSION_CONFIG.dailyGoalMax);
  const freezeInDays = freezeDaysToNext(liveStats);
  const weakTopics = useMemo(() => buildWeakTopics(cards), [cards]);
  const weakTopicsLabel = weakTopics.length > 0
    ? weakTopics.map(([topic]) => prettyTopicName(topic, language)).join(", ")
    : (language === "ru" ? "Нет слабых" : "No weak spots");
  const weeklyQuestUi = getWeeklyQuestUi(liveStats.weeklyQuest, language);
  const weeklyQuestProgressPercent = Math.min(100, Math.round((weeklyQuestUi.progress / Math.max(1, weeklyQuestUi.target)) * 100));
  const displayDailyGoal = isGoalSliding ? slidingGoalValue : dailyGoal;

  const filteredCards = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return cards;
    return cards.filter((card) => {
      const text = `${card.term} ${card.translation} ${card.example1} ${card.example2}`.toLowerCase();
      return text.includes(q);
    });
  }, [cards, search]);
  const currentCard = useMemo(() => {
    if (!session.started || session.finished) return null;
    const cardId = session.order[session.index];
    return cards.find((card) => card.id === cardId) || null;
  }, [cards, session]);

  const multipleOptions = useMemo(
    () => buildMultipleOptions(currentCard, cards),
    [currentCard, cards],
  );
  const builderWordOptions = useMemo(() => {
    if (!currentCard) return [];
    const baseWords = splitWords(currentCard.term);
    return shuffle(baseWords).map((word, index) => ({ id: `${word}-${index}`, word }));
  }, [currentCard]);
  const clozeData = useMemo(() => buildClozeData(currentCard), [currentCard]);
  const sessionCards = useMemo(() => {
    if (trainingMode === "builder") {
      return cards.filter((card) => card.kind === "phrase");
    }
    if (trainingMode === "difficult") {
      const hard = [...cards]
        .filter((card) => card.repeatCount > card.knownCount || card.repeatCount >= 2)
        .sort((a, b) => (b.repeatCount - b.knownCount) - (a.repeatCount - a.knownCount));
      return hard.length > 0 ? hard : cards;
    }
    if (trainingMode === "srs") {
      const due = cards.filter((card) => card.repeatCount > 0 || (card.knownCount === 0 && card.repeatCount === 0));
      return due.length > 0 ? due : cards;
    }
    return cards;
  }, [cards, trainingMode]);
  const cardsAvailableCount = sessionCards.length;
  const canCheckTypedAnswer = typedAnswer.trim().length > 0 && !typedFeedback;
  const hasPasswordMismatch =
    newPassword.trim().length > 0 &&
    confirmNewPassword.trim().length > 0 &&
    newPassword.trim() !== confirmNewPassword.trim();
  const canSubmitPasswordChange =
    newPassword.trim().length > 0 &&
    confirmNewPassword.trim().length > 0;
  const sessionTotal = sessionKnown + sessionRepeat;
  const sessionAccuracy = sessionTotal === 0 ? 0 : Math.round((sessionKnown / sessionTotal) * 100);

  useEffect(() => {
    const unsubscribe = subscribeToAuth(async (nextUser) => {
      setAuthUser(nextUser);
      setAuthLoading(false);
      setAuthError("");
      hasHydratedCloudProgress.current = false;

      if (!nextUser) {
        setSyncStatus("idle");
        return;
      }

      const userId = nextUser.id || nextUser.uid;
      if (!userId) {
        setSyncStatus("error");
        return;
      }

      setSyncStatus("loading");
      try {
        const cloud = await loadUserProgress(userId);
        if (cloud?.cards && Array.isArray(cloud.cards)) {
          setCards(normalizeCards(cloud.cards));
        }
        if (cloud?.stats) {
          setStats(rollStatsToToday(cloud.stats, language));
        }
        if (typeof cloud?.language === "string") {
          setLanguage(cloud.language);
        }
        if (typeof cloud?.theme === "string") {
          setTheme(cloud.theme);
        }
        if (typeof cloud?.sprintBest === "number") {
          setSprintBest(cloud.sprintBest);
        }
        setSyncStatus("saved");
      } catch {
        setSyncStatus("error");
      } finally {
        hasHydratedCloudProgress.current = true;
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!authUser || !hasHydratedCloudProgress.current) return undefined;
    const userId = authUser.id || authUser.uid;
    if (!userId) return undefined;
    setSyncStatus("saving");

    const timeoutId = setTimeout(async () => {
      try {
        await saveUserProgress(userId, {
          cards,
          liveStats,
          language,
          theme,
          sprintBest,
        });
        setSyncStatus("saved");
      } catch {
        setSyncStatus("error");
      }
    }, 900);

    return () => clearTimeout(timeoutId);
  }, [authUser, cards, liveStats, language, theme, sprintBest]);

  useEffect(() => {
    if (!authUser || !shouldAnimateAuthSuccess.current) return;

    shouldAnimateAuthSuccess.current = false;
    setShowAuthExitAnimation(true);
    authExitOpacity.setValue(1);
    authExitTranslateY.setValue(0);
    appEnterOpacity.setValue(0.86);

    Animated.parallel([
      Animated.timing(authExitTranslateY, {
        toValue: -760,
        duration: 520,
        useNativeDriver: true,
      }),
      Animated.timing(authExitOpacity, {
        toValue: 0,
        duration: 460,
        useNativeDriver: true,
      }),
      Animated.timing(appEnterOpacity, {
        toValue: 1,
        duration: 480,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setShowAuthExitAnimation(false);
    });
  }, [appEnterOpacity, authExitOpacity, authExitTranslateY, authUser]);

  useEffect(() => {
    setStats((prev) => rollStatsToToday(prev, language));
    setCards((prev) => normalizeCards(prev));
  }, [language]);

  useEffect(() => {
    setDraftDailyGoal(liveStats.dailyGoal);
    setSlidingGoalValue(liveStats.dailyGoal);
  }, [liveStats.dailyGoal, liveStats.todayKey]);

  useEffect(() => {
    if (goalSliderWidth <= 0 || isGoalSliding) return;
    const ratio = (dailyGoal - PROGRESSION_CONFIG.dailyGoalMin) / (PROGRESSION_CONFIG.dailyGoalMax - PROGRESSION_CONFIG.dailyGoalMin);
    goalSliderX.setValue(clampNumber(ratio, 0, 1) * goalSliderWidth);
  }, [dailyGoal, goalSliderWidth, goalSliderX, isGoalSliding]);

  useEffect(() => {
    const timer = setInterval(() => {
      const nextDay = todayKey();
      setCalendarDay((prev) => (prev === nextDay ? prev : nextDay));
    }, 60 * 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!session.started || session.finished || !currentCard) return;
    setRoundStartedAt(Date.now());
  }, [currentCard?.id, session.finished, session.started]);

  useEffect(() => {
    if (!session.started || session.finished || trainingMode !== "sprint") return undefined;
    const timerId = setInterval(() => {
      setSprintTimeLeft((prev) => {
        if (prev <= 1) {
          setSession((state) => ({ ...state, finished: true, revealed: false }));
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerId);
  }, [session.finished, session.started, trainingMode]);

  useEffect(() => {
    const justFinished = session.started && session.finished && !previousSessionFinished.current;
    if (justFinished) {
      if (trainingMode === "sprint") {
        setSprintBest((prev) => Math.max(prev, sprintCorrect));
      }
      const sessionCorrect = trainingMode === "sprint" ? sprintCorrect : sessionKnown;
      const sessionTotalAnswers = trainingMode === "sprint" ? sprintTotal : sessionKnown + sessionRepeat;
      if (sessionTotalAnswers > 0) {
        setStats((prev) => {
          const normalized = rollStatsToToday(prev, language);
          return {
            ...normalized,
            todayCompletedTrainings: normalized.todayCompletedTrainings + 1,
            todayTrainingCorrect: normalized.todayTrainingCorrect + sessionCorrect,
            todayTrainingTotal: normalized.todayTrainingTotal + sessionTotalAnswers,
          };
        });
      }
      setShowResultModal(true);
    }
    previousSessionFinished.current = session.finished;
  }, [language, session.finished, session.started, sessionKnown, sessionRepeat, sprintCorrect, sprintTotal, trainingMode]);

  useEffect(() => {
    if (translatorDebounceTimeout.current) {
      clearTimeout(translatorDebounceTimeout.current);
      translatorDebounceTimeout.current = null;
    }

    const input = translatorInput.trim();
    if (!input) {
      translatorRequestId.current += 1;
      setTranslatorLoading(false);
      setTranslatorOutput("");
      setTranslatorError("");
      return undefined;
    }

    translatorDebounceTimeout.current = setTimeout(() => {
      translateInputValue(translatorInput);
    }, 350);

    return () => {
      if (translatorDebounceTimeout.current) {
        clearTimeout(translatorDebounceTimeout.current);
        translatorDebounceTimeout.current = null;
      }
    };
  }, [translatorDirection, translatorInput]);

  function getModeHint() {
    if (trainingMode === "builder") return t.modeHintBuilder;
    if (trainingMode === "cloze") return t.modeHintCloze;
    if (trainingMode === "reverse") return t.modeHintReverse;
    if (trainingMode === "sprint") return t.modeHintSprint;
    if (trainingMode === "difficult") return t.modeHintDifficult;
    if (trainingMode === "srs") return t.modeHintSrs;
    return "";
  }

  const trainingModes = useMemo(
    () => [
      { id: "flashcards", label: t.modeFlashcards },
      { id: "typing", label: t.modeTyping },
      { id: "multiple", label: t.modeMultiple },
      { id: "builder", label: t.modeBuilder },
      { id: "cloze", label: t.modeCloze },
      { id: "reverse", label: t.modeReverse },
      { id: "sprint", label: t.modeSprint },
      { id: "difficult", label: t.modeDifficult },
      { id: "srs", label: t.modeSrs },
    ],
    [t],
  );

  function switchTrainingMode(nextMode) {
    if (nextMode === trainingMode) return;
    setTrainingMode(nextMode);
    setShowResultModal(false);
    setPendingTrainingMode(null);
    resetRoundState();
    setSession({
      started: false,
      order: [],
      index: 0,
      revealed: false,
      finished: false,
    });
    previousSessionFinished.current = false;
  }

  function requestTrainingModeSwitch(nextMode) {
    if (nextMode === trainingMode) return;
    if (session.started && !session.finished) {
      setPendingTrainingMode(nextMode);
      return;
    }
    switchTrainingMode(nextMode);
  }

  function confirmTrainingModeSwitch() {
    if (!pendingTrainingMode) return;
    switchTrainingMode(pendingTrainingMode);
  }

  function resetRoundState() {
    setTypedAnswer("");
    setTypedFeedback(null);
    setSelectedOption("");
    setMultipleFeedback(null);
    setBuilderSelection([]);
    setBuilderFeedback(null);
    setClozeInput("");
    setClozeFeedback(null);
    correctPulse.setValue(1);
  }

  function addCard() {
    const term = newTerm.trim();
    const translation = newTranslation.trim();
    const example1 = newExample1.trim();
    const example2 = newExample2.trim();

    // Minimal required data: term + translation.
    if (!term || !translation) {
      return;
    }

    const nextCard = {
      id: createId(),
      kind: newKind,
      term,
      translation,
      example1: example1 || example2,
      example2,
      knownCount: 0,
      repeatCount: 0,
      source: "user",
      studyQueued: false,
      topic: inferTopic({ kind: newKind, term, translation, example1, example2 }),
      lastAnsweredAt: null,
      nextDueAt: null,
    };

    setCards((prev) => [nextCard, ...prev]);
    setNewTerm("");
    setNewTranslation("");
    setNewExample1("");
    setNewExample2("");
    setShowNewCardExamples(false);
  }

  function getTranslatorLangs() {
    return translatorDirection === "ru-en"
      ? { source: "ru", target: "en" }
      : { source: "en", target: "ru" };
  }

  function parseGoogleTranslatePayload(payload) {
    if (!Array.isArray(payload) || !Array.isArray(payload[0])) return "";
    return payload[0]
      .map((chunk) => (Array.isArray(chunk) ? chunk[0] : ""))
      .filter(Boolean)
      .join("")
      .trim();
  }

  async function translateInputValue(rawInput) {
    const input = rawInput.trim();
    if (!input) {
      translatorRequestId.current += 1;
      setTranslatorLoading(false);
      setTranslatorOutput("");
      setTranslatorError("");
      return;
    }

    const { source, target } = getTranslatorLangs();
    const query = encodeURIComponent(input);
    const requestId = translatorRequestId.current + 1;
    translatorRequestId.current = requestId;

    setTranslatorLoading(true);
    setTranslatorError("");
    try {
      const response = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${source}&tl=${target}&dt=t&q=${query}`,
      );
      if (!response.ok) {
        throw new Error(`translator-http-${response.status}`);
      }
      const payload = await response.json();
      const translated = parseGoogleTranslatePayload(payload);
      if (!translated) {
        throw new Error("translator-empty");
      }
      if (requestId !== translatorRequestId.current) return;
      setTranslatorOutput(translated);
    } catch (error) {
      if (requestId !== translatorRequestId.current) return;
      setTranslatorOutput("");
      setTranslatorError(
        language === "ru"
          ? "Не удалось выполнить перевод. Проверьте подключение и попробуйте снова."
          : "Could not translate right now. Please check your connection and try again.",
      );
    } finally {
      if (requestId !== translatorRequestId.current) return;
      setTranslatorLoading(false);
    }
  }

  function translateText() {
    translateInputValue(translatorInput);
  }

  function changeTranslatorDirection(nextDirection) {
    if (nextDirection === translatorDirection) return;
    setTranslatorDirection(nextDirection);
    setTranslatorOutput("");
    setTranslatorError("");
  }

  function switchTranslatorDirection() {
    setTranslatorDirection((prev) => (prev === "ru-en" ? "en-ru" : "ru-en"));
    setTranslatorInput((prev) => translatorOutput || prev);
    setTranslatorOutput("");
    setTranslatorError("");
  }

  function removeCard(id) {
    setCards((prev) => prev.filter((card) => card.id !== id));
    if (editingCardId === id) {
      cancelEditingCard();
    }
  }

  function startEditingCard(card) {
    setEditingCardId(card.id);
    setEditTerm(card.term);
    setEditTranslation(card.translation);
    setEditExample1(card.example1);
    setEditExample2(card.example2);
  }

  function cancelEditingCard() {
    setEditingCardId(null);
    setEditTerm("");
    setEditTranslation("");
    setEditExample1("");
    setEditExample2("");
  }

  function saveEditingCard() {
    if (!editingCardId) return;

    const term = editTerm.trim();
    const translation = editTranslation.trim();
    const example1 = editExample1.trim();
    const example2 = editExample2.trim();

    if (!term || !translation || (!example1 && !example2)) {
      return;
    }

    setCards((prev) =>
      prev.map((card) =>
        card.id === editingCardId
          ? {
              ...card,
              term,
              translation,
              example1: example1 || example2,
              example2,
              topic: inferTopic({
                ...card,
                term,
                translation,
                example1: example1 || example2,
                example2,
              }),
            }
          : card,
      ),
    );
    cancelEditingCard();
  }

  function startTraining() {
    if (sessionCards.length === 0) return;
    resetRoundState();
    setShowResultModal(false);
    previousSessionFinished.current = false;
    setSprintTimeLeft(60);
    setSprintCorrect(0);
    setSprintTotal(0);
    setRoundStartedAt(Date.now());
    setSessionKnown(0);
    setSessionRepeat(0);
    const uniqueSessionCardIds = [...new Set(sessionCards.map((card) => card.id))];
    setSession({
      started: true,
      order: shuffle(uniqueSessionCardIds),
      index: 0,
      revealed: false,
      finished: false,
    });
  }

  function revealAnswer() {
    setSession((prev) => ({ ...prev, revealed: true }));
  }

  function submitAnswer(result) {
    if (!currentCard) return;
    const now = Date.now();
    const isKnow = result === "know";
    const responseMs = Math.max(250, now - roundStartedAt);
    const isReviewCard = currentCard.knownCount + currentCard.repeatCount > 0;
    const isNewCard = !isReviewCard;
    const isKnownCard = currentCard.knownCount > 0;
    const isHardMode = trainingMode === "typing" || trainingMode === "cloze";
    const isHardModeFirstTry = isKnow && isHardMode;
    const hasDue = Number.isFinite(currentCard.nextDueAt);
    const isFreshRepeat = hasDue && now < currentCard.nextDueAt;
    const isOverdue = hasDue && now - currentCard.nextDueAt >= PROGRESSION_CONFIG.overdueGraceMs;
    const hasFastAnswer = isKnow && responseMs <= PROGRESSION_CONFIG.fastAnswerMs;

    setSessionKnown((prev) => prev + (isKnow ? 1 : 0));
    setSessionRepeat((prev) => prev + (isKnow ? 0 : 1));

    setCards((prev) =>
      prev.map((card) => {
        if (card.id !== currentCard.id) return card;
        const nextTopic = card.topic || inferTopic(card);
        const nextDueAt = isKnow
          ? now + (isNewCard ? 45 * 60 * 1000 : 4 * 60 * 60 * 1000)
          : now + 12 * 60 * 1000;
        if (isKnow) {
          return {
            ...card,
            knownCount: card.knownCount + 1,
            topic: nextTopic,
            lastAnsweredAt: now,
            nextDueAt,
          };
        }
        return {
          ...card,
          repeatCount: card.repeatCount + 1,
          topic: nextTopic,
          lastAnsweredAt: now,
          nextDueAt,
        };
      }),
    );

    setStats((prevRaw) => {
      const prev = rollStatsToToday(prevRaw, language);
      const today = prev.todayKey;
      const cardId = currentCard.id;
      const alreadyCountedQuality = prev.todayQualityCardIds.includes(cardId);
      const alreadyCountedNew = prev.todayNewCardIds.includes(cardId);
      const alreadyCountedReview = prev.todayReviewedCardIds.includes(cardId);
      const alreadyCountedTyping = prev.todayTypingCorrectIds.includes(cardId);

      let xpGain = 0;
      let xpPenalty = 0;

      if (isKnow && !isFreshRepeat) {
        xpGain += PROGRESSION_CONFIG.xp.baseCorrect;
        if (isOverdue) xpGain += PROGRESSION_CONFIG.xp.overdueBonus;
        if (isHardModeFirstTry) xpGain += PROGRESSION_CONFIG.xp.hardModeFirstTryBonus;
        if (hasFastAnswer) xpGain += PROGRESSION_CONFIG.xp.fastAnswerBonus;
        if (isNewCard && prev.todayNewCardsLearned >= PROGRESSION_CONFIG.antiFarm.newCardsSoftCap) {
          xpGain = Math.round(xpGain * PROGRESSION_CONFIG.antiFarm.newCardMultiplierAfterCap);
        }
      }
      if (!isKnow && isKnownCard) {
        xpPenalty += PROGRESSION_CONFIG.xp.knownMistakePenalty;
      }

      const next = {
        ...prev,
        knownAnswers: prev.knownAnswers + (isKnow ? 1 : 0),
        repeatAnswers: prev.repeatAnswers + (isKnow ? 0 : 1),
        lastStudyDate: formatDate(new Date(), language),
        xp: Math.max(0, prev.xp + xpGain - xpPenalty),
        todayQualityCardIds: isKnow && !alreadyCountedQuality ? [...prev.todayQualityCardIds, cardId] : prev.todayQualityCardIds,
        todayNewCardIds: isKnow && isNewCard && !alreadyCountedNew ? [...prev.todayNewCardIds, cardId] : prev.todayNewCardIds,
        todayReviewedCardIds: isReviewCard && !alreadyCountedReview ? [...prev.todayReviewedCardIds, cardId] : prev.todayReviewedCardIds,
        todayTypingCorrectIds:
          isKnow && trainingMode === "typing" && !alreadyCountedTyping
            ? [...prev.todayTypingCorrectIds, cardId]
            : prev.todayTypingCorrectIds,
      };
      next.todayQualityAnswers = next.todayQualityCardIds.length;
      next.todayNewCardsLearned = next.todayNewCardIds.length;

      const wasClosed = isDailyGoalClosed(prev);
      const nowClosed = isDailyGoalClosed(next);
      if (nowClosed && !wasClosed) {
        next.completedDays = [...new Set([...prev.completedDays, today])].sort();
        const yesterday = addDays(today, -1);
        next.currentStreak = prev.completedDays.includes(yesterday) ? prev.currentStreak + 1 : Math.max(1, prev.currentStreak || 0);
        next.bestStreak = Math.max(prev.bestStreak, next.currentStreak);
        next.freezeProgressDays = prev.freezeProgressDays + 1;
        if (next.freezeProgressDays >= PROGRESSION_CONFIG.freezeGrantEveryClosedDays) {
          next.freezeCharges = Math.min(PROGRESSION_CONFIG.maxFreezes, prev.freezeCharges + 1);
          next.freezeProgressDays -= PROGRESSION_CONFIG.freezeGrantEveryClosedDays;
        } else {
          next.freezeCharges = prev.freezeCharges;
        }
      }

      next.retentionLog = upsertRetention(next, isReviewCard && !alreadyCountedReview, isKnow);

      const { next: nextWeeklyQuest, isCompleted } = updateWeeklyQuest(next.weeklyQuest, {
        justClosedDay: nowClosed && !wasClosed,
        isKnow,
        trainingMode,
        topic: currentCard.topic || inferTopic(currentCard),
        countTyping: trainingMode !== "typing" || !alreadyCountedTyping,
        countWork: !alreadyCountedReview,
      });
      next.weeklyQuest = nextWeeklyQuest;
      if (isCompleted && !next.weeklyQuest.rewardClaimed) {
        next.weeklyQuest = { ...next.weeklyQuest, rewardClaimed: true };
        next.xp += PROGRESSION_CONFIG.xp.weeklyReward;
      }

      return next;
    });

    setSession((prev) => {
      const nextIndex = prev.index + 1;
      if (nextIndex >= prev.order.length) {
        return { ...prev, finished: true, revealed: false };
      }
      return { ...prev, index: nextIndex, revealed: false };
    });
    resetRoundState();
  }

  function checkTypedAnswer() {
    if (!currentCard) return;
    const user = normalizeText(typedAnswer);
    if (!user) return;
    const expected = normalizeText(
      trainingMode === "reverse"
        ? currentCard.term
        : currentCard.translation,
    );
    const ok = user === expected;
    setTypedFeedback({
      ok,
      expected: trainingMode === "reverse" ? currentCard.term : currentCard.translation,
    });
  }

  function onSelectMultipleOption(option) {
    if (!currentCard || multipleFeedback) return;
    const ok = option === currentCard.translation;
    setSelectedOption(option);
    setMultipleFeedback({ ok, expected: currentCard.translation, selected: option });

    if (ok) {
      Animated.sequence([
        Animated.timing(correctPulse, {
          toValue: 1.05,
          duration: 140,
          useNativeDriver: true,
        }),
        Animated.spring(correctPulse, {
          toValue: 1,
          friction: 4,
          tension: 60,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }

  function onSelectBuilderWord(item) {
    if (builderFeedback) return;
    setBuilderSelection((prev) => [...prev, item]);
  }

  function onRemoveBuilderWord(index) {
    if (builderFeedback) return;
    setBuilderSelection((prev) => prev.filter((_, itemIndex) => itemIndex !== index));
  }

  function clearBuilder() {
    if (builderFeedback) return;
    setBuilderSelection([]);
  }

  function checkBuilderAnswer() {
    if (!currentCard || builderSelection.length === 0) return;
    const built = normalizeText(builderSelection.map((item) => item.word).join(" "));
    const expected = normalizeText(currentCard.term);
    const ok = built === expected;
    setBuilderFeedback({ ok, expected: currentCard.term });
  }

  function checkClozeAnswer() {
    if (!currentCard || !clozeData.expected) return;
    const user = normalizeText(clozeInput);
    if (!user) return;
    const expected = normalizeText(clozeData.expected);
    const ok = user === expected;
    setClozeFeedback({ ok, expected: clozeData.expected });
  }

  function onSprintSelectOption(option) {
    if (!currentCard || session.finished) return;
    const ok = option === currentCard.translation;
    setSelectedOption(option);
    setMultipleFeedback({ ok, expected: currentCard.translation, selected: option });
    setSprintTotal((prev) => prev + 1);
    if (ok) setSprintCorrect((prev) => prev + 1);
    setTimeout(() => {
      submitAnswer(ok ? "know" : "repeat");
    }, 120);
  }

  function finishTrainingEarly() {
    if (trainingMode === "sprint") {
      setSprintBest((prev) => Math.max(prev, sprintCorrect));
    }
    setSession((prev) => ({
      ...prev,
      started: true,
      finished: true,
      revealed: false,
    }));
    resetRoundState();
  }

  async function handleAuthSubmit() {
    const email = authEmail.trim();
    const password = authPassword.trim();

    if (!email || !password) {
      setAuthInfo("");
      setAuthError(language === "ru" ? "Введите email и пароль." : "Enter email and password.");
      return;
    }
    if (password.length < 6) {
      setAuthInfo("");
      setAuthError(language === "ru" ? "Минимум 6 символов в пароле." : "Password should be at least 6 characters.");
      return;
    }

    try {
      setAuthError("");
      setAuthInfo("");
      if (authMode === "signin") {
        await loginWithEmail(email, password);
        shouldAnimateAuthSuccess.current = true;
      } else {
        const signUpResult = await registerWithEmail(email, password);
        const hasSession = Boolean(signUpResult?.session);
        shouldAnimateAuthSuccess.current = hasSession;
        setAuthMode("signin");
        setAuthInfo(
          hasSession
            ? (language === "ru" ? "Аккаунт создан. Теперь войдите." : "Account created. Now sign in.")
            : (language === "ru" ? "Аккаунт создан. Подтвердите email и затем войдите." : "Account created. Confirm your email, then sign in."),
        );
      }
      setAuthPassword("");
      setShowAuthPassword(false);
    } catch (error) {
      setAuthError(formatAuthError(error, language));
    }
  }

  async function handleLogout() {
    try {
      setAuthInfo("");
      setAccountActionError("");
      setAccountActionInfo("");
      setNewPassword("");
      setConfirmNewPassword("");
      setShowNewPassword(false);
      setShowChangePasswordForm(false);
      await logoutCurrentUser();
      setSyncStatus("idle");
    } catch (error) {
      setAuthError(formatAuthError(error, language));
    }
  }

  async function handleManualSync() {
    if (!authUser) return;
    const userId = authUser.id || authUser.uid;
    if (!userId) return;

    try {
      setManualSyncLoading(true);
      setAccountActionError("");
      setAccountActionInfo("");
      setSyncStatus("saving");
      await saveUserProgress(userId, {
        cards,
        liveStats,
        language,
        theme,
        sprintBest,
      });
      setSyncStatus("saved");
      setAccountActionInfo(language === "ru" ? "Успешно!" : "Success!");
    } catch (error) {
      setSyncStatus("error");
      setAccountActionError(formatAuthError(error, language));
    } finally {
      setManualSyncLoading(false);
    }
  }

  async function handleChangePassword() {
    const nextPassword = newPassword.trim();
    const nextPasswordConfirm = confirmNewPassword.trim();

    if (!nextPassword || !nextPasswordConfirm) {
      setAccountActionInfo("");
      setAccountActionError(language === "ru" ? "Введите новый пароль и подтверждение." : "Enter new password and confirmation.");
      return;
    }
    if (nextPassword.length < 6) {
      setAccountActionInfo("");
      setAccountActionError(language === "ru" ? "Минимум 6 символов в пароле." : "Password should be at least 6 characters.");
      return;
    }
    if (nextPassword !== nextPasswordConfirm) {
      setAccountActionInfo("");
      setAccountActionError(language === "ru" ? "Пароли не совпадают." : "Passwords do not match.");
      return;
    }

    try {
      setPasswordActionLoading(true);
      setAccountActionError("");
      setAccountActionInfo("");
      await updateCurrentUserPassword(nextPassword);
      setNewPassword("");
      setConfirmNewPassword("");
      setShowNewPassword(false);
      setShowChangePasswordForm(false);
      setAccountActionInfo(language === "ru" ? "Успешно! Пароль обновлен." : "Success! Password updated.");
    } catch (error) {
      setAccountActionError(formatAuthError(error, language));
    } finally {
      setPasswordActionLoading(false);
    }
  }

  async function handleForgotPassword() {
    const email = authEmail.trim();
    if (!email) {
      setAuthInfo("");
      setAuthError(language === "ru" ? "Введите email, чтобы сбросить пароль." : "Enter email to reset password.");
      return;
    }

    try {
      setAuthError("");
      setAuthInfo("");
      await sendPasswordResetEmail(email);
      setAuthInfo(
        language === "ru"
          ? "Письмо для сброса пароля отправлено."
          : "Password reset email has been sent.",
      );
    } catch (error) {
      setAuthError(formatAuthError(error, language));
    }
  }

  function getSyncStatusLabel() {
    if (syncStatus === "loading") return language === "ru" ? "Загружаем прогресс..." : "Loading progress...";
    if (syncStatus === "saving") return language === "ru" ? "Сохраняем прогресс..." : "Saving progress...";
    if (syncStatus === "saved") return language === "ru" ? "Успешно!" : "Success!";
    if (syncStatus === "error") return language === "ru" ? "Ошибка синхронизации" : "Sync error";
    return language === "ru" ? "Синхронизация отключена" : "Sync is off";
  }

  function updateDailyGoalFromSlider(xPosition) {
    if (goalSliderWidth <= 0) return;
    const clampedX = clampNumber(xPosition, 0, goalSliderWidth);
    goalSliderX.setValue(clampedX);
    const nextGoal = goalFromSliderPosition(clampedX);
    setSlidingGoalValue((prev) => (prev === nextGoal ? prev : nextGoal));
  }

  function goalFromSliderPosition(xPosition) {
    if (goalSliderWidth <= 0) {
      return dailyGoal;
    }
    const ratio = clampNumber(xPosition / goalSliderWidth, 0, 1);
    return clampNumber(
      Math.round(PROGRESSION_CONFIG.dailyGoalMin + ratio * (PROGRESSION_CONFIG.dailyGoalMax - PROGRESSION_CONFIG.dailyGoalMin)),
      PROGRESSION_CONFIG.dailyGoalMin,
      PROGRESSION_CONFIG.dailyGoalMax,
    );
  }

  if (!isSupabaseConfigured || authLoading || !authUser) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View pointerEvents="none" style={styles.bgBaseVeil} />
        <View pointerEvents="none" style={styles.bgGlowTop} />
        <View pointerEvents="none" style={styles.bgGlowCenter} />
        <View pointerEvents="none" style={styles.bgGlowMiddle} />
        <View pointerEvents="none" style={styles.bgGlowBottom} />
        <View pointerEvents="none" style={styles.bgBokehXLLeft} />
        <View pointerEvents="none" style={styles.bgBokehXLRight} />
        <View pointerEvents="none" style={styles.bgBokehLargeTop} />
        <View pointerEvents="none" style={styles.bgBokehLargeBottom} />
        <View pointerEvents="none" style={styles.bgBokehMidLeft} />
        <View pointerEvents="none" style={styles.bgBokehMidRight} />
        <View pointerEvents="none" style={styles.bgBokehSmallTop} />
        <View pointerEvents="none" style={styles.bgBokehSmallMiddle} />
        <View pointerEvents="none" style={styles.bgBokehSmallBottom} />
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>{language === "ru" ? "Авторизация" : "Authorization"}</Text>
          <Text style={styles.subtitle}>
            {language === "ru"
              ? "Войдите в аккаунт перед использованием приложения."
              : "Sign in to your account before using the app."}
          </Text>

          <View style={styles.panel}>
            {!isSupabaseConfigured && (
              <Text style={styles.authErrorText}>
                {language === "ru"
                  ? "Supabase не настроен. Добавь EXPO_PUBLIC_SUPABASE_* переменные в .env."
                  : "Supabase is not configured. Add EXPO_PUBLIC_SUPABASE_* variables to .env."}
              </Text>
            )}

            {isSupabaseConfigured && authLoading && (
              <Text style={styles.panelText}>{language === "ru" ? "Проверяем сессию..." : "Checking session..."}</Text>
            )}

            {isSupabaseConfigured && !authLoading && !authUser && (
              <>
                <Text style={styles.authFieldLabel}>{language === "ru" ? "Электронная почта" : "Email"}</Text>
                <TextInput
                  value={authEmail}
                  onChangeText={setAuthEmail}
                  placeholder="Email"
                  autoCapitalize="none"
                  keyboardType="email-address"
                  placeholderTextColor={placeholderTextColor}
                  style={[styles.input, styles.authEmailInput]}
                />
                <Text style={styles.authFieldLabel}>{language === "ru" ? "Пароль" : "Password"}</Text>
                <View style={styles.passwordInputRow}>
                  <TextInput
                    value={authPassword}
                    onChangeText={setAuthPassword}
                    placeholder={language === "ru" ? "Пароль (минимум 6 символов)" : "Password (min 6 chars)"}
                    placeholderTextColor={placeholderTextColor}
                    secureTextEntry={!showAuthPassword}
                    style={[styles.input, styles.passwordInput]}
                  />
                  <Pressable style={styles.passwordEyeButton} onPress={() => setShowAuthPassword((prev) => !prev)}>
                    <View style={styles.eyeIcon}>
                      <View style={styles.eyePupil} />
                      {!showAuthPassword && <View style={styles.eyeSlash} />}
                    </View>
                  </Pressable>
                </View>
                {authInfo ? <Text style={styles.authInfoText}>{authInfo}</Text> : null}
                {authError ? <Text style={styles.authErrorText}>{authError}</Text> : null}

                <Pressable style={styles.primaryButton} onPress={handleAuthSubmit}>
                  <Text style={styles.primaryButtonText}>
                    {authMode === "signin"
                      ? (language === "ru" ? "Войти" : "Sign in")
                      : (language === "ru" ? "Зарегистрироваться" : "Sign up")}
                  </Text>
                </Pressable>

                <Pressable
                  style={styles.secondaryButton}
                  onPress={() => {
                    setAuthError("");
                    setAuthInfo("");
                    setShowAuthPassword(false);
                    setAuthMode((prev) => (prev === "signin" ? "signup" : "signin"));
                  }}
                >
                  <Text style={[styles.secondaryButtonText, styles.authModeButtonText]}>
                    {authMode === "signin"
                      ? (language === "ru" ? "Зарегистрироваться" : "Register")
                      : (language === "ru" ? "Уже есть аккаунт?" : "Already have an account?")}
                  </Text>
                </Pressable>

                <Pressable style={styles.authForgotPasswordLink} onPress={handleForgotPassword}>
                  <Text style={styles.authForgotPasswordText}>{language === "ru" ? "Забыли пароль?" : "Forgot password?"}</Text>
                </Pressable>
              </>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }
  return (
    <SafeAreaView style={styles.safeArea}>
      <View pointerEvents="none" style={styles.bgBaseVeil} />
      <View pointerEvents="none" style={styles.bgGlowTop} />
      <View pointerEvents="none" style={styles.bgGlowCenter} />
      <View pointerEvents="none" style={styles.bgGlowMiddle} />
      <View pointerEvents="none" style={styles.bgGlowBottom} />
      <View pointerEvents="none" style={styles.bgBokehXLLeft} />
      <View pointerEvents="none" style={styles.bgBokehXLRight} />
      <View pointerEvents="none" style={styles.bgBokehLargeTop} />
      <View pointerEvents="none" style={styles.bgBokehLargeBottom} />
      <View pointerEvents="none" style={styles.bgBokehMidLeft} />
      <View pointerEvents="none" style={styles.bgBokehMidRight} />
      <View pointerEvents="none" style={styles.bgBokehSmallTop} />
      <View pointerEvents="none" style={styles.bgBokehSmallMiddle} />
      <View pointerEvents="none" style={styles.bgBokehSmallBottom} />

      <Animated.View style={[styles.appLayer, { opacity: appEnterOpacity }]}>
      <ScrollView contentContainerStyle={styles.container}>
        {tab === "home" && (
          <>
            <Text style={styles.title}>{t.home}</Text>
            <Text style={styles.subtitle}>{t.homeSubtitle}</Text>

            <View style={styles.heroCard}>
              <Text style={styles.heroTitle}>{language === "ru" ? "Твой прогресс 🏆" : "Your progress 🏆"}</Text>
              <Text style={styles.heroSubtitle}>{language === "ru" ? "Прокачивай словарь каждый день" : "Level up your vocabulary every day"}</Text>
              <View style={styles.heroStatsRow}>
                <View style={styles.heroBadge}>
                  <Text style={styles.heroBadgeLabel}>{language === "ru" ? "Уровень" : "Level"}</Text>
                  <Text style={styles.heroBadgeValue}>{level}</Text>
                </View>
                <View style={styles.heroBadge}>
                  <Text style={styles.heroBadgeLabel}>XP</Text>
                  <Text style={styles.heroBadgeValue}>{totalXp}</Text>
                </View>
              </View>
              <View style={styles.xpTrack}>
                <View style={[styles.xpFill, { width: `${xpInLevel}%` }]} />
              </View>
              <Text style={styles.heroHint}>
                {language === "ru" ? "До следующего уровня" : "To next level"}: {xpToNextLevel} XP 🔥
              </Text>
            </View>

            <View style={styles.statsGrid}>
              <StatCard label={t.cardsInDictionary} value={cards.length} styles={styles} />
              <StatCard label={t.learnedCards} value={learnedCards} styles={styles} />
              <StatCard label={t.streakLabel} value={liveStats.currentStreak} styles={styles} />
              <StatCard label={t.weakTopics} value={weakTopicsLabel} styles={styles} />
              <StatCard label={t.accuracy} value={`${progressPercent}%`} styles={styles} />
              <StatCard label={t.bestStreak} value={liveStats.bestStreak} styles={styles} />
            </View>

            <View style={styles.weeklyQuestCard}>
              <Text style={styles.weeklyQuestTitle}>{weeklyQuestUi.title}</Text>
              <Text style={styles.weeklyQuestSubtitle}>{weeklyQuestUi.subtitle}</Text>
              <View style={styles.weeklyQuestTrack}>
                <View style={[styles.weeklyQuestFill, { width: `${weeklyQuestProgressPercent}%` }]} />
              </View>
              <View style={styles.weeklyQuestMetaRow}>
                <Text style={styles.weeklyQuestMeta}>
                  {weeklyQuestUi.progress}/{weeklyQuestUi.target}
                  {weeklyQuestUi.extraLabel ? ` • ${weeklyQuestUi.extraLabel}` : ""}
                </Text>
                <Text style={styles.weeklyQuestMeta}>
                  {t.reward}: {weeklyQuestUi.rewardLabel}
                </Text>
              </View>
              <Text style={styles.heroHint}>
                {t.freezeCharges}: {liveStats.freezeCharges} • {t.freezeIn}: {freezeInDays}
              </Text>
            </View>

          </>
        )}

        {tab === "training" && (
          <>
            <Text style={styles.title}>{t.training}</Text>
            <Text style={styles.subtitle}>{t.trainingSubtitle}</Text>

            <View style={styles.panel}>
              <Text style={styles.panelTitle}>{t.modeTitle}</Text>
              <View style={styles.modeGrid}>
                {trainingModes.map((mode) => (
                  <Pressable
                    key={mode.id}
                    style={[styles.modeCard, trainingMode === mode.id && styles.modeCardActive]}
                    onPress={() => requestTrainingModeSwitch(mode.id)}
                  >
                    <Text style={[styles.modeText, trainingMode === mode.id && styles.modeTextActive]}>{mode.label}</Text>
                  </Pressable>
                ))}
              </View>
              {!!getModeHint() && <Text style={styles.modeHintText}>{getModeHint()}</Text>}
            </View>

            {!session.started && (
              <View style={styles.panel}>
                <Text style={styles.panelText}>{t.cardsAvailable}: {cardsAvailableCount}</Text>
                <Pressable style={styles.primaryButton} onPress={startTraining}>
                  <Text style={styles.primaryButtonText}>{t.startTraining}</Text>
                </Pressable>
              </View>
            )}

            {session.started && session.finished && (
              <View style={styles.panel}>
                <Text style={styles.panelTitle}>{t.trainingComplete}</Text>
                {trainingMode === "sprint" ? (
                  <>
                    <Text style={styles.panelText}>{t.sprintScore}: {sprintCorrect}/{sprintTotal}</Text>
                    <Text style={styles.panelText}>{t.sprintBest}: {sprintBest}</Text>
                  </>
                ) : (
                  <>
                    <Text style={styles.panelText}>{t.know}: {sessionKnown}</Text>
                    <Text style={styles.panelText}>{t.repeat}: {sessionRepeat}</Text>
                  </>
                )}
                <Pressable style={styles.primaryButton} onPress={startTraining}>
                  <Text style={styles.primaryButtonText}>{t.trainAgain}</Text>
                </Pressable>
              </View>
            )}

            {currentCard && !session.finished && (
              <View style={styles.panel}>
                <Text style={styles.tag}>{currentCard.kind === "word" ? t.word : t.phrase}</Text>
                <Text style={styles.term}>
                  {(trainingMode === "reverse" || trainingMode === "builder" || trainingMode === "cloze")
                    ? currentCard.translation
                    : currentCard.term}
                </Text>
                {trainingMode === "sprint" && (
                  <Text style={styles.sprintMetaText}>
                    {t.sprintTime}: {sprintTimeLeft}s | {t.sprintScore}: {sprintCorrect}/{sprintTotal}
                  </Text>
                )}

                {trainingMode === "flashcards" && !session.revealed && (
                  <Pressable style={styles.secondaryButton} onPress={revealAnswer}>
                    <Text style={styles.secondaryButtonText}>{t.showAnswer}</Text>
                  </Pressable>
                )}

                {trainingMode === "flashcards" && session.revealed && (
                  <>
                    <Text style={styles.translation}>{currentCard.translation}</Text>
                    {String(currentCard.example1 || "").trim().length > 0 ? (
                      <Text style={styles.example}>1. {currentCard.example1}</Text>
                    ) : null}
                    {String(currentCard.example2 || "").trim().length > 0 ? (
                      <Text style={styles.example}>2. {currentCard.example2}</Text>
                    ) : null}
                    <View style={styles.answerRow}>
                      <Pressable style={styles.repeatButton} onPress={() => submitAnswer("repeat")}>
                        <Text style={styles.primaryButtonText}>{t.notKnow}</Text>
                      </Pressable>
                      <Pressable style={styles.knowButton} onPress={() => submitAnswer("know")}>
                        <Text style={styles.primaryButtonText}>{t.know}</Text>
                      </Pressable>
                    </View>
                  </>
                )}

                {trainingMode === "typing" && (
                  <>
                    <Text style={styles.translation}>{t.enterTranslation}</Text>
                    <TextInput
                      value={typedAnswer}
                      onChangeText={setTypedAnswer}
                      editable={!typedFeedback}
                      placeholder={t.enterTranslation}
                      placeholderTextColor={placeholderTextColor}
                      style={styles.input}
                    />
                    {!typedFeedback && (
                      <Pressable
                        style={[styles.checkButton, canCheckTypedAnswer ? styles.checkButtonActive : styles.checkButtonDisabled]}
                        onPress={checkTypedAnswer}
                        disabled={!canCheckTypedAnswer}
                      >
                        <Text style={[styles.checkButtonText, canCheckTypedAnswer ? null : styles.checkButtonTextDisabled]}>{t.checkAnswer}</Text>
                      </Pressable>
                    )}
                    {typedFeedback && (
                      <>
                        <Text style={[styles.feedbackText, typedFeedback.ok ? styles.feedbackOk : styles.feedbackBad]}>
                          {typedFeedback.ok ? t.correct : `${t.incorrect}. ${t.correctAnswer}: ${typedFeedback.expected}`}
                        </Text>
                        <Pressable style={styles.primaryButton} onPress={() => submitAnswer(typedFeedback.ok ? "know" : "repeat")}>
                          <Text style={styles.primaryButtonText}>{t.nextCard}</Text>
                        </Pressable>
                      </>
                    )}
                  </>
                )}

                {(trainingMode === "multiple" || trainingMode === "difficult" || trainingMode === "srs" || trainingMode === "sprint") && (
                  <>
                    <Text style={styles.translation}>{t.chooseOption}</Text>
                    <View style={styles.optionsWrap}>
                      {multipleOptions.map((option) => (
                        <Animated.View
                          key={option}
                          style={[
                            styles.optionAnimatedWrap,
                            multipleFeedback?.ok && option === multipleFeedback.expected
                              ? { transform: [{ scale: correctPulse }] }
                              : null,
                          ]}
                        >
                          <Pressable
                            style={[
                              styles.optionButton,
                              selectedOption === option && styles.optionButtonSelected,
                              multipleFeedback?.ok && option === multipleFeedback.expected && styles.optionButtonCorrect,
                              multipleFeedback && !multipleFeedback.ok && option === multipleFeedback.selected && styles.optionButtonWrong,
                            ]}
                            onPress={() => (trainingMode === "sprint" ? onSprintSelectOption(option) : onSelectMultipleOption(option))}
                          >
                            <Text
                              style={[
                                styles.optionText,
                                (multipleFeedback?.ok && option === multipleFeedback.expected) ||
                                (multipleFeedback && !multipleFeedback.ok && option === multipleFeedback.selected)
                                  ? styles.optionTextOnStrong
                                  : null,
                              ]}
                            >
                              {option}
                            </Text>
                          </Pressable>
                        </Animated.View>
                      ))}
                    </View>
                    {multipleFeedback && (
                      <>
                        <Text style={[styles.feedbackText, multipleFeedback.ok ? styles.feedbackOk : styles.feedbackBad]}>
                          {multipleFeedback.ok ? t.correct : `${t.incorrect}. ${t.correctAnswer}: ${multipleFeedback.expected}`}
                        </Text>
                        {trainingMode !== "sprint" && (
                          <Pressable style={styles.primaryButton} onPress={() => submitAnswer(multipleFeedback.ok ? "know" : "repeat")}>
                            <Text style={styles.primaryButtonText}>{t.nextCard}</Text>
                          </Pressable>
                        )}
                      </>
                    )}
                  </>
                )}

                {trainingMode === "reverse" && (
                  <>
                    <Text style={styles.translation}>{t.reversePrompt}</Text>
                    <TextInput
                      value={typedAnswer}
                      onChangeText={setTypedAnswer}
                      editable={!typedFeedback}
                      placeholder={t.enterTranslation}
                      placeholderTextColor={placeholderTextColor}
                      style={styles.input}
                    />
                    {!typedFeedback && (
                      <Pressable
                        style={[styles.checkButton, canCheckTypedAnswer ? styles.checkButtonActive : styles.checkButtonDisabled]}
                        onPress={checkTypedAnswer}
                        disabled={!canCheckTypedAnswer}
                      >
                        <Text style={[styles.checkButtonText, canCheckTypedAnswer ? null : styles.checkButtonTextDisabled]}>{t.checkAnswer}</Text>
                      </Pressable>
                    )}
                    {typedFeedback && (
                      <>
                        <Text style={[styles.feedbackText, typedFeedback.ok ? styles.feedbackOk : styles.feedbackBad]}>
                          {typedFeedback.ok ? t.correct : `${t.incorrect}. ${t.correctAnswer}: ${typedFeedback.expected}`}
                        </Text>
                        <Pressable style={styles.primaryButton} onPress={() => submitAnswer(typedFeedback.ok ? "know" : "repeat")}>
                          <Text style={styles.primaryButtonText}>{t.nextCard}</Text>
                        </Pressable>
                      </>
                    )}
                  </>
                )}

                {trainingMode === "cloze" && (
                  <>
                    <Text style={styles.translation}>{t.fillGap}</Text>
                    <Text style={styles.example}>{clozeData.sentence}</Text>
                    <TextInput
                      value={clozeInput}
                      onChangeText={setClozeInput}
                      editable={!clozeFeedback}
                      placeholder={t.enterMissingWord}
                      placeholderTextColor={placeholderTextColor}
                      style={styles.input}
                    />
                    {!clozeFeedback && (
                      <Pressable
                        style={[styles.checkButton, clozeInput.trim().length > 0 ? styles.checkButtonActive : styles.checkButtonDisabled]}
                        onPress={checkClozeAnswer}
                        disabled={clozeInput.trim().length === 0}
                      >
                        <Text style={[styles.checkButtonText, clozeInput.trim().length > 0 ? null : styles.checkButtonTextDisabled]}>{t.checkAnswer}</Text>
                      </Pressable>
                    )}
                    {clozeFeedback && (
                      <>
                        <Text style={[styles.feedbackText, clozeFeedback.ok ? styles.feedbackOk : styles.feedbackBad]}>
                          {clozeFeedback.ok ? t.correct : `${t.incorrect}. ${t.correctAnswer}: ${clozeFeedback.expected}`}
                        </Text>
                        <Pressable style={styles.primaryButton} onPress={() => submitAnswer(clozeFeedback.ok ? "know" : "repeat")}>
                          <Text style={styles.primaryButtonText}>{t.nextCard}</Text>
                        </Pressable>
                      </>
                    )}
                  </>
                )}

                {trainingMode === "builder" && (
                  <>
                    <Text style={styles.translation}>{t.modeHintBuilder}</Text>
                    <View style={styles.builderSelectedWrap}>
                      {builderSelection.length > 0 && (
                        builderSelection.map((item, index) => (
                          <Pressable
                            key={`${item.id}-selected`}
                            style={[styles.builderSelectedChip, builderFeedback && !builderFeedback.ok ? styles.builderSelectedChipWrong : null]}
                            onPress={() => onRemoveBuilderWord(index)}
                          >
                            <Text style={[styles.builderSelectedText, builderFeedback && !builderFeedback.ok ? styles.builderSelectedTextWrong : null]}>
                              {item.word}
                            </Text>
                          </Pressable>
                        ))
                      )}
                    </View>

                    <View style={styles.builderOptionsWrap}>
                      {builderWordOptions
                        .filter((item) => !builderSelection.some((selected) => selected.id === item.id))
                        .map((item) => (
                          <Pressable key={item.id} style={styles.builderOptionChip} onPress={() => onSelectBuilderWord(item)}>
                            <Text style={styles.builderOptionText}>{item.word}</Text>
                          </Pressable>
                        ))}
                    </View>

                    {!builderFeedback && (
                      <View style={styles.answerRow}>
                        <Pressable style={styles.builderClearButton} onPress={clearBuilder}>
                          <Text style={styles.builderActionText}>{t.clear}</Text>
                        </Pressable>
                        <Pressable style={styles.builderCheckButton} onPress={checkBuilderAnswer}>
                          <Text style={[styles.builderActionText, styles.builderActionTextOnAccent]}>{t.checkPhrase}</Text>
                        </Pressable>
                      </View>
                    )}
                    {builderFeedback && (
                      <>
                        <Text style={[styles.feedbackText, builderFeedback.ok ? styles.feedbackOk : styles.feedbackBad]}>
                          {builderFeedback.ok ? t.correct : `${t.incorrect}. ${t.correctAnswer}: ${builderFeedback.expected}`}
                        </Text>
                        <Pressable style={styles.primaryButton} onPress={() => submitAnswer(builderFeedback.ok ? "know" : "repeat")}>
                          <Text style={styles.primaryButtonText}>{t.nextCard}</Text>
                        </Pressable>
                      </>
                    )}
                  </>
                )}

                {trainingMode !== "sprint" && (
                  <Text style={styles.progressText}>
                    {t.cardProgress} {session.index + 1} {t.of} {session.order.length}
                  </Text>
                )}

                <Pressable style={styles.finishButton} onPress={finishTrainingEarly}>
                  <Text style={[styles.primaryButtonText, styles.finishButtonText]}>{t.finishTraining}</Text>
                </Pressable>
              </View>
            )}
          </>
        )}

        {tab === "dictionary" && (
          <>
            <Text style={styles.title}>{t.dictionary}</Text>
            <Text style={styles.subtitle}>
              {dictionaryPage === "personal"
                ? t.dictionarySubtitle
                : (language === "ru"
                  ? "Перевод с русского на английский и обратно."
                  : "Translate between Russian and English.")}
            </Text>
            <View style={styles.dictionarySwitchRow}>
              <Pressable
                style={[styles.dictionarySwitchButton, dictionaryPage === "personal" && styles.dictionarySwitchButtonActive]}
                onPress={() => setDictionaryPage("personal")}
              >
                <Text style={[styles.dictionarySwitchText, dictionaryPage === "personal" && styles.dictionarySwitchTextActive]}>
                  {language === "ru" ? "Личный словарь" : "My dictionary"}
                </Text>
              </Pressable>
              <Pressable
                style={[styles.dictionarySwitchButton, dictionaryPage === "translator" && styles.dictionarySwitchButtonActive]}
                onPress={() => setDictionaryPage("translator")}
              >
                <Text style={[styles.dictionarySwitchText, dictionaryPage === "translator" && styles.dictionarySwitchTextActive]}>
                  {language === "ru" ? "Переводчик" : "Translator"}
                </Text>
              </Pressable>
            </View>

            {dictionaryPage === "personal" ? (
              <>
                <View style={styles.panel}>
                  <Text style={styles.panelTitle}>{t.newCard}</Text>
                  <View style={styles.kindRow}>
                    <Pressable style={[styles.kindChip, newKind === "word" && styles.kindChipActive]} onPress={() => setNewKind("word")}>
                      <Text style={[styles.kindText, newKind === "word" && styles.kindTextActive]}>{t.word}</Text>
                    </Pressable>
                    <Pressable style={[styles.kindChip, newKind === "phrase" && styles.kindChipActive]} onPress={() => setNewKind("phrase")}>
                      <Text style={[styles.kindText, newKind === "phrase" && styles.kindTextActive]}>{t.phrase}</Text>
                    </Pressable>
                  </View>

                  <TextInput
                    value={newTerm}
                    onChangeText={setNewTerm}
                    placeholder={t.termPlaceholder}
                    placeholderTextColor={placeholderTextColor}
                    style={styles.input}
                  />
                  <TextInput
                    value={newTranslation}
                    onChangeText={setNewTranslation}
                    placeholder={t.translationPlaceholder}
                    placeholderTextColor={placeholderTextColor}
                    style={styles.input}
                  />
                  {showNewCardExamples ? (
                    <>
                      <TextInput
                        value={newExample1}
                        onChangeText={setNewExample1}
                        placeholder={t.example1Placeholder}
                        placeholderTextColor={placeholderTextColor}
                        style={styles.input}
                      />
                      <TextInput
                        value={newExample2}
                        onChangeText={setNewExample2}
                        placeholder={t.example2Placeholder}
                        placeholderTextColor={placeholderTextColor}
                        style={styles.input}
                      />
                      <Pressable style={styles.addExampleLink} onPress={() => setShowNewCardExamples(false)}>
                        <Text style={styles.addExampleLinkText}>{t.hideExamples}</Text>
                      </Pressable>
                    </>
                  ) : (
                    <Pressable style={styles.addExampleLink} onPress={() => setShowNewCardExamples(true)}>
                      <Text style={styles.addExampleLinkText}>{t.addExample}</Text>
                    </Pressable>
                  )}

                  <Pressable style={styles.primaryButton} onPress={addCard}>
                    <Text style={styles.primaryButtonText}>{t.addToDictionary}</Text>
                  </Pressable>
                </View>

                <View style={styles.panel}>
                  <Text style={styles.panelTitle}>
                    {language === "ru" ? "На изучении" : "Queued for study"}
                  </Text>
                  <TextInput
                    value={search}
                    onChangeText={setSearch}
                    placeholder={t.searchDictionary}
                    placeholderTextColor={placeholderTextColor}
                    style={styles.input}
                  />

                  {filteredCards.map((card) => {
                    const cardExamples = [card.example1, card.example2].reduce((acc, example) => {
                      const normalized = String(example || "").trim();
                      if (normalized.length > 0) acc.push(normalized);
                      return acc;
                    }, []);
                    const cardSnapshot = getCardLearningSnapshot(card, language);
                    return (
                    <View key={card.id} style={styles.cardItem}>
                      {editingCardId === card.id ? (
                        <>
                          <TextInput
                            value={editTerm}
                            onChangeText={setEditTerm}
                            placeholder={t.termPlaceholder}
                            placeholderTextColor={placeholderTextColor}
                            style={styles.input}
                          />
                          <TextInput
                            value={editTranslation}
                            onChangeText={setEditTranslation}
                            placeholder={t.translationPlaceholder}
                            placeholderTextColor={placeholderTextColor}
                            style={styles.input}
                          />
                          <TextInput
                            value={editExample1}
                            onChangeText={setEditExample1}
                            placeholder={t.example1Placeholder}
                            placeholderTextColor={placeholderTextColor}
                            style={styles.input}
                          />
                          <TextInput
                            value={editExample2}
                            onChangeText={setEditExample2}
                            placeholder={t.example2Placeholder}
                            placeholderTextColor={placeholderTextColor}
                            style={styles.input}
                          />

                          <View style={styles.cardActionsRow}>
                            <Pressable style={styles.editButton} onPress={saveEditingCard}>
                              <Text style={styles.editText}>{t.save}</Text>
                            </Pressable>
                            <Pressable style={styles.cancelButton} onPress={cancelEditingCard}>
                              <Text style={styles.cancelText}>{t.cancel}</Text>
                            </Pressable>
                            <Pressable style={styles.deleteButton} onPress={() => removeCard(card.id)}>
                              <Text style={styles.deleteText}>{t.delete}</Text>
                            </Pressable>
                          </View>
                        </>
                      ) : (
                        <>
                          <View style={styles.cardTermRow}>
                            <View style={styles.cardTermLeft}>
                              <Text style={styles.cardTerm}>{card.term}</Text>
                            </View>
                            <View style={styles.cardKindBadge}>
                              <Text style={styles.cardKindText}>{card.kind === "phrase" ? t.phrase : t.word}</Text>
                            </View>
                          </View>
                          <Text style={styles.cardTranslation}>{card.translation}</Text>
                          {cardExamples.map((example, index) => (
                            <Text
                              key={`${card.id}-example-${index}`}
                              style={[
                                styles.cardExample,
                                index === 0 ? styles.cardExampleFirst : null,
                                index === 1 ? styles.cardExampleSecond : null,
                              ]}
                            >
                              {index + 1}. {example}
                            </Text>
                          ))}
                          <View style={styles.cardStatusRow}>
                            <Text style={styles.cardStatusLabel}>{t.cardStatus}: {cardSnapshot.statusLabel}</Text>
                            <Text style={styles.cardMeta}>
                              {t.accuracy}: {cardSnapshot.accuracy}% • {t.cardAttempts}: {cardSnapshot.attempts}
                            </Text>
                          </View>

                          <View style={styles.cardActionsRow}>
                            <Pressable style={styles.editButton} onPress={() => startEditingCard(card)}>
                              <Text style={styles.editText}>{t.edit}</Text>
                            </Pressable>
                          </View>
                        </>
                      )}
                    </View>
                  )})}
                </View>
              </>
            ) : (
              <View style={[styles.panel, styles.translatorPanel]}>
                <Text style={styles.panelTitle}>{language === "ru" ? "Переводчик" : "Translator"}</Text>
                <Text style={styles.panelText}>
                  {language === "ru"
                    ? "Введите слово или текст и получите точный перевод."
                    : "Type a word or text and get a direct translation."}
                </Text>

                <View style={styles.translatorDirectionRow}>
                  <Pressable
                    style={[styles.translatorDirectionChip, translatorDirection === "ru-en" && styles.translatorDirectionChipActive]}
                    onPress={() => changeTranslatorDirection("ru-en")}
                  >
                    <Text style={[styles.translatorDirectionText, translatorDirection === "ru-en" && styles.translatorDirectionTextActive]}>
                      RU → EN
                    </Text>
                  </Pressable>
                  <Pressable style={styles.translatorSwapButton} onPress={switchTranslatorDirection}>
                    <Text style={styles.translatorSwapText}>⇄</Text>
                  </Pressable>
                  <Pressable
                    style={[styles.translatorDirectionChip, translatorDirection === "en-ru" && styles.translatorDirectionChipActive]}
                    onPress={() => changeTranslatorDirection("en-ru")}
                  >
                    <Text style={[styles.translatorDirectionText, translatorDirection === "en-ru" && styles.translatorDirectionTextActive]}>
                      EN → RU
                    </Text>
                  </Pressable>
                </View>

                <TextInput
                  value={translatorInput}
                  onChangeText={(value) => {
                    setTranslatorInput(value);
                    setTranslatorError("");
                  }}
                  placeholder={translatorDirection === "ru-en"
                    ? (language === "ru" ? "Введите текст на русском" : "Type text in Russian")
                    : (language === "ru" ? "Введите текст на английском" : "Type text in English")}
                  placeholderTextColor={placeholderTextColor}
                  style={[styles.input, styles.translatorInput]}
                  multiline
                  textAlignVertical="top"
                />

                <View style={styles.translatorResultCard}>
                  <Text style={[styles.translatorResultText, !translatorOutput && styles.translatorResultPlaceholder]}>
                    {translatorOutput || (language === "ru" ? "Здесь появится перевод" : "Translation will appear here")}
                  </Text>
                </View>

                {translatorError ? <Text style={styles.authErrorText}>{translatorError}</Text> : null}

                {translatorLoading ? (
                  <View style={styles.translatorActionsRow}>
                    <Text style={styles.translatorStatusHint}>Уже переводим</Text>
                  </View>
                ) : null}
              </View>
            )}
          </>
        )}

        {tab === "settings" && (
          <>
            <Text style={styles.title}>{t.settings}</Text>
            <Text style={styles.subtitle}>{t.settingsSubtitle}</Text>

            <View style={styles.panel}>
              <Text style={styles.panelTitle}>{language === "ru" ? "Аккаунт 🏡" : "Account 🏡"}</Text>
              <Text style={styles.panelText}>
                {language === "ru"
                  ? "Прогресс привязан к вашему аккаунту и синхронизируется между устройствами."
                  : "Your progress is linked to your account and synced between devices."}
              </Text>
              <Text style={styles.panelText}>
                {language === "ru" ? "Статус синхронизации" : "Sync status"}:{" "}
                <Text
                  style={[
                    syncStatus === "saved" && styles.syncStatusSuccessText,
                    syncStatus === "error" && styles.syncStatusErrorText,
                  ]}
                >
                  {getSyncStatusLabel()}
                </Text>
              </Text>

              <Pressable
                style={[styles.secondaryButton, styles.accountActionButton, manualSyncLoading && styles.primaryButtonDisabled]}
                onPress={handleManualSync}
                disabled={manualSyncLoading}
              >
                <Text style={styles.secondaryButtonText}>
                  {manualSyncLoading
                    ? (language === "ru" ? "Синхронизируем..." : "Syncing...")
                    : (language === "ru" ? "Синхронизировать вручную" : "Sync manually")}
                </Text>
              </Pressable>

              <Pressable style={[styles.secondaryButton, styles.accountActionButton, styles.logoutButton]} onPress={handleLogout}>
                <Text style={[styles.secondaryButtonText, styles.logoutButtonText]}>{language === "ru" ? "Выйти" : "Sign out"}</Text>
              </Pressable>

              <Pressable
                style={styles.passwordLink}
                onPress={() => {
                  setAccountActionError("");
                  setAccountActionInfo("");
                  setShowChangePasswordForm((prev) => !prev);
                }}
              >
                <Text style={styles.passwordLinkText}>{language === "ru" ? "Изменить пароль" : "Change password"}</Text>
              </Pressable>

              {showChangePasswordForm && (
                <>
                  <View style={styles.passwordInputRow}>
                    <TextInput
                      value={newPassword}
                      onChangeText={setNewPassword}
                      placeholder={language === "ru" ? "Новый пароль" : "New password"}
                      placeholderTextColor={placeholderTextColor}
                      secureTextEntry={!showNewPassword}
                      style={[styles.input, styles.passwordInput]}
                    />
                    <Pressable style={styles.passwordEyeButton} onPress={() => setShowNewPassword((prev) => !prev)}>
                      <View style={styles.eyeIcon}>
                        <View style={styles.eyePupil} />
                        {!showNewPassword && <View style={styles.eyeSlash} />}
                      </View>
                    </Pressable>
                  </View>
                  <View style={styles.passwordInputRow}>
                    <TextInput
                      value={confirmNewPassword}
                      onChangeText={setConfirmNewPassword}
                      placeholder={language === "ru" ? "Повторите новый пароль" : "Confirm new password"}
                      placeholderTextColor={placeholderTextColor}
                      secureTextEntry={!showNewPassword}
                      style={[styles.input, styles.passwordInput]}
                    />
                    <View style={styles.passwordEyeSpacer} />
                  </View>
                  {hasPasswordMismatch ? (
                    <Text style={styles.passwordMismatchText}>
                      {language === "ru" ? "Пароли не совпадают" : "Passwords do not match"}
                    </Text>
                  ) : null}
                  <Pressable
                    style={[
                      styles.secondaryButton,
                      styles.accountActionButton,
                      canSubmitPasswordChange && styles.passwordSaveButtonActive,
                      (passwordActionLoading || !canSubmitPasswordChange) && styles.primaryButtonDisabled,
                    ]}
                    onPress={handleChangePassword}
                    disabled={passwordActionLoading || !canSubmitPasswordChange}
                  >
                    <Text style={[styles.secondaryButtonText, canSubmitPasswordChange && styles.passwordSaveButtonTextActive]}>
                      {passwordActionLoading
                        ? (language === "ru" ? "Обновляем..." : "Updating...")
                        : (language === "ru" ? "Сохранить новый пароль" : "Save new password")}
                    </Text>
                  </Pressable>
                </>
              )}

              {accountActionInfo ? <Text style={styles.authInfoText}>{accountActionInfo}</Text> : null}
              {accountActionError ? <Text style={styles.authErrorText}>{accountActionError}</Text> : null}
            </View>

            <View style={styles.panel}>
              <Text style={styles.panelTitle}>{t.languageTitle}</Text>
              <Text style={styles.panelText}>{t.languageDescription}</Text>

              <View style={styles.languageRow}>
                <Pressable
                  style={[styles.languageButton, language === "ru" && styles.languageButtonActive]}
                  onPress={() => setLanguage("ru")}
                >
                  <Text style={[styles.languageButtonText, language === "ru" && styles.languageButtonTextActive]}>{t.languageRussian}</Text>
                </Pressable>

                <Pressable
                  style={[styles.languageButton, language === "en" && styles.languageButtonActive]}
                  onPress={() => setLanguage("en")}
                >
                  <Text style={[styles.languageButtonText, language === "en" && styles.languageButtonTextActive]}>{t.languageEnglish}</Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.panel}>
              <Text style={styles.panelTitle}>{t.themeTitle}</Text>
              <Text style={styles.panelText}>{t.themeDescription}</Text>

              <View style={styles.languageRow}>
                <Pressable
                  style={[styles.languageButton, theme === "light" && styles.languageButtonActive]}
                  onPress={() => setTheme("light")}
                >
                  <Text style={[styles.languageButtonText, theme === "light" && styles.languageButtonTextActive]}>{t.themeLight}</Text>
                </Pressable>

                <Pressable
                  style={[styles.languageButton, theme === "dark" && styles.languageButtonActive]}
                  onPress={() => setTheme("dark")}
                >
                  <Text style={[styles.languageButtonText, theme === "dark" && styles.languageButtonTextActive]}>{t.themeDark}</Text>
                </Pressable>
              </View>
            </View>
          </>
        )}
      </ScrollView>

      <Modal
        visible={showResultModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowResultModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{t.resultsTitle}</Text>
            {trainingMode === "sprint" ? (
              <>
                <Text style={styles.modalText}>{t.sprintScore}: {sprintCorrect}/{sprintTotal}</Text>
                <Text style={styles.modalText}>{t.sprintBest}: {sprintBest}</Text>
              </>
            ) : (
              <>
                <Text style={styles.modalText}>{t.resultsTotal}: {sessionTotal}</Text>
                <Text style={styles.modalText}>{t.know}: {sessionKnown}</Text>
                <Text style={styles.modalText}>{t.repeat}: {sessionRepeat}</Text>
                <Text style={styles.modalText}>{t.resultsAccuracy}: {sessionAccuracy}%</Text>
              </>
            )}
            <View style={styles.modalActions}>
              <Pressable style={styles.primaryButton} onPress={() => setShowResultModal(false)}>
                <Text style={styles.primaryButtonText}>{t.close}</Text>
              </Pressable>
              <Pressable style={styles.primaryButton} onPress={startTraining}>
                <Text style={styles.primaryButtonText}>{t.trainAgain}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        visible={Boolean(pendingTrainingMode)}
        transparent
        animationType="fade"
        onRequestClose={() => setPendingTrainingMode(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{language === "ru" ? "Сменить режим?" : "Switch mode?"}</Text>
            <Text style={styles.modalText}>
              {language === "ru"
                ? "Текущая тренировка будет сброшена. Продолжить?"
                : "Current training progress will be reset. Continue?"}
            </Text>
            <View style={styles.modalActionsCompact}>
              <Pressable style={[styles.secondaryButton, styles.modalButtonCompact]} onPress={() => setPendingTrainingMode(null)}>
                <Text style={styles.secondaryButtonText}>{t.cancel}</Text>
              </Pressable>
              <Pressable style={[styles.primaryButton, styles.modalButtonCompact]} onPress={confirmTrainingModeSwitch}>
                <Text style={styles.primaryButtonText}>{language === "ru" ? "Сменить" : "Switch"}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      <View style={styles.bottomNav}>
        <NavButton label={t.home} active={tab === "home"} onPress={() => setTab("home")} styles={styles} />
        <NavButton label={t.training} active={tab === "training"} onPress={() => setTab("training")} styles={styles} />
        <NavButton label={t.dictionary} active={tab === "dictionary"} onPress={() => setTab("dictionary")} styles={styles} />
        <NavButton label={t.settings} active={tab === "settings"} onPress={() => setTab("settings")} styles={styles} />
      </View>
      </Animated.View>

      {showAuthExitAnimation && (
        <Animated.View
          style={[
            styles.authExitOverlay,
            {
              opacity: authExitOpacity,
              transform: [{ translateY: authExitTranslateY }],
            },
          ]}
        >
          <View pointerEvents="none" style={styles.bgBaseVeil} />
          <View pointerEvents="none" style={styles.bgGlowTop} />
          <View pointerEvents="none" style={styles.bgGlowCenter} />
          <View pointerEvents="none" style={styles.bgGlowMiddle} />
          <View pointerEvents="none" style={styles.bgGlowBottom} />
          <View pointerEvents="none" style={styles.bgBokehXLLeft} />
          <View pointerEvents="none" style={styles.bgBokehXLRight} />
          <View pointerEvents="none" style={styles.bgBokehLargeTop} />
          <View pointerEvents="none" style={styles.bgBokehLargeBottom} />
          <View pointerEvents="none" style={styles.bgBokehMidLeft} />
          <View pointerEvents="none" style={styles.bgBokehMidRight} />
          <View pointerEvents="none" style={styles.bgBokehSmallTop} />
          <View pointerEvents="none" style={styles.bgBokehSmallMiddle} />
          <View pointerEvents="none" style={styles.bgBokehSmallBottom} />
          <View style={styles.authExitContent}>
            <Text style={styles.authExitTitle}>{language === "ru" ? "Авторизация" : "Authorization"}</Text>
            <Text style={styles.authExitSubtitle}>
              {language === "ru" ? "Вход выполнен. Открываем приложение..." : "Signed in. Opening the app..."}
            </Text>
            <View style={styles.authExitCard}>
              <Text style={styles.authExitCardText}>
                {language === "ru"
                  ? "Секунду, загружаем ваши данные."
                  : "One moment, loading your data."}
              </Text>
            </View>
          </View>
        </Animated.View>
      )}
    </SafeAreaView>
  );
}

function createStyles(theme) {
  const isLight = theme === "light";
  const accent = isLight ? "#FF8A3D" : "#FFB36B";
  const accentBorder = isLight ? "rgba(255,138,61,0.55)" : "rgba(255,179,107,0.5)";
  const accentBorderSoft = isLight ? "rgba(255,138,61,0.48)" : "rgba(255,179,107,0.42)";
  const accentTint = isLight ? "rgba(255,138,61,0.16)" : "rgba(255,179,107,0.28)";
  const accentBgSoft = isLight ? "rgba(255,138,61,0.12)" : "rgba(255,138,61,0.22)";
  const accentText = isLight ? "#B45309" : "#FFD7A8";
  const accentTextStrong = isLight ? "#C95F16" : "#FFC38A";
  const syncActionBg = accent;
  const syncActionBorder = accentBorder;
  const syncActionText = "#FFFFFF";
  const warningBg = isLight ? "#FFF1E9" : "rgba(255,122,90,0.24)";
  const warningBorder = isLight ? "rgba(255,138,107,0.45)" : "rgba(255,164,130,0.5)";
  const warningText = isLight ? "#B5451A" : "#FFE6D7";

  return StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: isLight ? "#F8F3EA" : "#0C0A08", position: "relative" },
    bgBaseVeil: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: isLight ? "rgba(255,250,244,0.34)" : "rgba(255,245,232,0.02)",
    },
    bgGlowTop: {
      position: "absolute",
      top: -170,
      right: -140,
      width: 520,
      height: 520,
      borderRadius: 260,
      backgroundColor: isLight ? "rgba(255,183,120,0.22)" : "rgba(168,106,56,0.2)",
    },
    bgGlowCenter: {
      position: "absolute",
      top: 170,
      right: -40,
      width: 320,
      height: 320,
      borderRadius: 160,
      backgroundColor: isLight ? "rgba(255,213,164,0.2)" : "rgba(134,92,58,0.18)",
    },
    bgGlowMiddle: {
      position: "absolute",
      top: 300,
      left: -210,
      width: 460,
      height: 460,
      borderRadius: 230,
      backgroundColor: isLight ? "rgba(255,232,205,0.28)" : "rgba(102,74,52,0.2)",
    },
    bgGlowBottom: {
      position: "absolute",
      bottom: -220,
      right: -180,
      width: 520,
      height: 520,
      borderRadius: 260,
      backgroundColor: isLight ? "rgba(255,156,96,0.16)" : "rgba(182,112,66,0.18)",
    },
    bgBokehXLLeft: {
      position: "absolute",
      bottom: 120,
      left: -120,
      width: 260,
      height: 260,
      borderRadius: 130,
      backgroundColor: isLight ? "rgba(255,248,238,0.34)" : "rgba(255,212,170,0.06)",
      borderWidth: 1,
      borderColor: isLight ? "rgba(255,239,221,0.56)" : "rgba(255,219,181,0.1)",
    },
    bgBokehXLRight: {
      position: "absolute",
      bottom: 40,
      right: -120,
      width: 290,
      height: 290,
      borderRadius: 145,
      backgroundColor: isLight ? "rgba(255,246,233,0.24)" : "rgba(255,204,156,0.05)",
      borderWidth: 1,
      borderColor: isLight ? "rgba(255,236,214,0.48)" : "rgba(255,216,174,0.09)",
    },
    bgBokehLargeTop: {
      position: "absolute",
      top: 110,
      left: -40,
      width: 130,
      height: 130,
      borderRadius: 65,
      backgroundColor: isLight ? "rgba(255,246,233,0.24)" : "rgba(255,208,164,0.04)",
    },
    bgBokehLargeBottom: {
      position: "absolute",
      bottom: 190,
      right: 46,
      width: 110,
      height: 110,
      borderRadius: 55,
      backgroundColor: isLight ? "rgba(255,243,227,0.2)" : "rgba(255,200,150,0.04)",
    },
    bgBokehMidLeft: {
      position: "absolute",
      bottom: 60,
      left: 94,
      width: 78,
      height: 78,
      borderRadius: 39,
      backgroundColor: isLight ? "rgba(255,247,235,0.26)" : "rgba(255,210,166,0.05)",
    },
    bgBokehMidRight: {
      position: "absolute",
      top: 280,
      right: 18,
      width: 84,
      height: 84,
      borderRadius: 42,
      backgroundColor: isLight ? "rgba(255,244,229,0.2)" : "rgba(255,202,152,0.04)",
    },
    bgBokehSmallTop: {
      position: "absolute",
      top: 72,
      right: 58,
      width: 34,
      height: 34,
      borderRadius: 17,
      backgroundColor: isLight ? "rgba(255,250,242,0.34)" : "rgba(255,214,175,0.08)",
    },
    bgBokehSmallMiddle: {
      position: "absolute",
      top: 418,
      left: 32,
      width: 26,
      height: 26,
      borderRadius: 13,
      backgroundColor: isLight ? "rgba(255,248,238,0.28)" : "rgba(255,208,164,0.07)",
    },
    bgBokehSmallBottom: {
      position: "absolute",
      bottom: 248,
      right: 96,
      width: 30,
      height: 30,
      borderRadius: 15,
      backgroundColor: isLight ? "rgba(255,246,233,0.24)" : "rgba(255,198,145,0.05)",
    },
    container: { padding: 16, paddingBottom: 130 },
    title: { color: isLight ? "#111111" : "#FFFFFF", fontSize: 36, fontWeight: "900", marginBottom: 8 },
    subtitle: { color: isLight ? "#3A3A3C" : "#AEAEB2", lineHeight: 24, marginBottom: 14, fontSize: 16, fontWeight: "500" },
    heroCard: {
      backgroundColor: isLight ? "#FFFFFF" : "#1C1C1E",
      borderRadius: 22,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.12)" : "rgba(255,255,255,0.1)",
      padding: 16,
      marginBottom: 14,
      shadowColor: "#000000",
      shadowOpacity: isLight ? 0.08 : 0.28,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 6 },
    },
    heroTitle: { color: isLight ? "#111111" : "#FFFFFF", fontSize: 26, fontWeight: "900" },
    heroSubtitle: { color: isLight ? "#3A3A3C" : "#C7C7CC", marginTop: 4, marginBottom: 12, fontWeight: "600" },
    heroStatsRow: { flexDirection: "row", justifyContent: "space-between" },
    heroBadge: {
      width: "48%",
      backgroundColor: isLight ? "#F9F9FB" : "#2C2C2E",
      borderRadius: 14,
      padding: 12,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.12)" : "rgba(255,255,255,0.08)",
    },
    heroBadgeLabel: { color: isLight ? "#636366" : "#98989D", fontSize: 12, marginBottom: 4, fontWeight: "700" },
    heroBadgeValue: { color: isLight ? "#111111" : "#FFFFFF", fontSize: 22, fontWeight: "900" },
    xpTrack: {
      marginTop: 12,
      height: 10,
      borderRadius: 999,
      backgroundColor: isLight ? "rgba(120,120,128,0.22)" : "rgba(84,84,88,0.6)",
      overflow: "hidden",
    },
    xpFill: { height: 10, borderRadius: 999, backgroundColor: accent },
    heroHint: { marginTop: 8, color: isLight ? "#636366" : "#AEAEB2", fontWeight: "700", fontSize: 12 },
    dailyProgressCard: {
      backgroundColor: isLight ? "#FFFFFF" : "#1C1C1E",
      borderRadius: 18,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.12)" : "rgba(255,255,255,0.1)",
      padding: 14,
      marginBottom: 12,
    },
    dailyProgressHeaderRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    dailyProgressTitle: { color: isLight ? "#111111" : "#FFFFFF", fontSize: 18, fontWeight: "900" },
    dailyProgressValue: { color: accentTextStrong, fontSize: 16, fontWeight: "900" },
    dailyTrack: {
      marginTop: 10,
      height: 14,
      borderRadius: 999,
      backgroundColor: isLight ? "rgba(120,120,128,0.2)" : "rgba(84,84,88,0.55)",
      overflow: "hidden",
      justifyContent: "center",
    },
    dailyFill: { height: 14, borderRadius: 999, backgroundColor: accent },
    goalSliderThumb: {
      position: "absolute",
      top: "50%",
      width: 24,
      height: 24,
      borderRadius: 999,
      backgroundColor: "#FFFFFF",
      borderWidth: 2,
      borderColor: accent,
      transform: [{ translateX: -12 }, { translateY: -12 }],
      shadowColor: "#000000",
      shadowOpacity: isLight ? 0.16 : 0.28,
      shadowRadius: 4,
      shadowOffset: { width: 0, height: 2 },
      elevation: 2,
    },
    goalSliderCounter: { marginTop: 8, color: accentTextStrong, fontSize: 12, fontWeight: "800" },
    dailyStatusText: { marginTop: 8, color: isLight ? "#3A3A3C" : "#D1D1D6", fontSize: 12, fontWeight: "700" },
    dailyMetaText: { marginTop: 4, color: isLight ? "#636366" : "#AEAEB2", fontSize: 12, fontWeight: "600" },
    goalSwitchRow: { flexDirection: "row", marginTop: 6, justifyContent: "space-between" },
    goalSwitchText: { color: isLight ? "#636366" : "#AEAEB2", fontWeight: "700", fontSize: 12 },
    statsGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginBottom: 12 },
    statCard: {
      width: "48%",
      backgroundColor: isLight ? "#FFFFFF" : "#1C1C1E",
      borderRadius: 18,
      padding: 14,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.12)" : "rgba(255,255,255,0.1)",
      marginBottom: 10,
      shadowColor: "#000000",
      shadowOpacity: isLight ? 0.07 : 0.2,
      shadowRadius: 9,
      shadowOffset: { width: 0, height: 4 },
    },
    statValue: { color: isLight ? "#111111" : "#FFFFFF", fontSize: 24, fontWeight: "900" },
    statValueCompact: { fontSize: 16, lineHeight: 20 },
    statLabel: { color: isLight ? "#636366" : "#AEAEB2", marginTop: 4, fontWeight: "600" },
    weeklyQuestCard: {
      backgroundColor: isLight ? "#FFFFFF" : "#1C1C1E",
      borderRadius: 18,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.12)" : "rgba(255,255,255,0.1)",
      padding: 14,
      marginBottom: 12,
    },
    weeklyQuestTitle: { color: isLight ? "#111111" : "#FFFFFF", fontSize: 18, fontWeight: "900" },
    weeklyQuestSubtitle: { color: isLight ? "#3A3A3C" : "#C7C7CC", marginTop: 8, fontSize: 13, fontWeight: "600" },
    weeklyQuestTrack: {
      marginTop: 6,
      height: 8,
      borderRadius: 999,
      backgroundColor: isLight ? "rgba(120,120,128,0.2)" : "rgba(84,84,88,0.55)",
      overflow: "hidden",
    },
    weeklyQuestFill: { height: 8, borderRadius: 999, backgroundColor: accent },
    weeklyQuestMetaRow: { marginTop: 8, flexDirection: "row", justifyContent: "space-between", gap: 10 },
    weeklyQuestMeta: { color: isLight ? "#636366" : "#AEAEB2", fontSize: 12, fontWeight: "700" },
    panel: {
      backgroundColor: isLight ? "#FFFFFF" : "#1C1C1E",
      borderRadius: 22,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.1)" : "rgba(255,255,255,0.1)",
      padding: 16,
      marginBottom: 14,
      shadowColor: "#000000",
      shadowOpacity: isLight ? 0.06 : 0.2,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 5 },
    },
    panelTitle: { color: isLight ? "#111111" : "#FFFFFF", fontSize: 26, fontWeight: "900", marginBottom: 10 },
    panelText: { color: isLight ? "#3A3A3C" : "#C7C7CC", marginBottom: 7, fontSize: 14 },
    primaryButton: {
      backgroundColor: accent,
      borderRadius: 14,
      paddingVertical: 14,
      alignItems: "center",
      marginTop: 10,
      borderWidth: 1,
      borderColor: accentBorder,
      shadowColor: accent,
      shadowOpacity: isLight ? 0.22 : 0.3,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 4 },
    },
    secondaryButton: {
      backgroundColor: isLight ? "#F2F2F7" : "#2C2C2E",
      borderRadius: 14,
      paddingVertical: 14,
      alignItems: "center",
      marginTop: 10,
      marginBottom: 10,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.16)" : "rgba(255,255,255,0.12)",
    },
    primaryButtonText: { color: "#FFFFFF", fontWeight: "900", fontSize: 17, textAlign: "center" },
    secondaryButtonText: { color: isLight ? "#1F2937" : "#F2F2F7", fontWeight: "800", fontSize: 15, textAlign: "center" },
    primaryButtonDisabled: {
      opacity: 0.55,
    },
    authModeButtonText: {
      fontSize: 17,
      fontWeight: "900",
    },
    authForgotPasswordLink: {
      alignSelf: "center",
      marginTop: 2,
      marginBottom: 2,
      paddingVertical: 4,
      paddingHorizontal: 6,
      opacity: 0.86,
    },
    authForgotPasswordText: {
      color: isLight ? "#8E8E93" : "#9A9AA0",
      fontSize: 13,
      fontWeight: "600",
      textAlign: "center",
    },
    authErrorText: {
      marginTop: 8,
      color: warningText,
      fontSize: 13,
      fontWeight: "700",
      textAlign: "center",
    },
    authInfoText: {
      marginTop: 8,
      color: syncActionBg,
      fontSize: 13,
      fontWeight: "700",
      textAlign: "center",
    },
    syncStatusSuccessText: {
      color: syncActionBg,
      fontWeight: "800",
    },
    syncStatusErrorText: {
      color: warningText,
      fontWeight: "800",
    },
    authFieldLabel: {
      color: isLight ? "#636366" : "#AEAEB2",
      fontSize: 13,
      fontWeight: "700",
      textAlign: "left",
      marginLeft: 2,
      marginBottom: 6,
    },
    appLayer: {
      flex: 1,
    },
    authExitOverlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: isLight ? "#F8F3EA" : "#0C0A08",
      zIndex: 99,
    },
    authExitContent: {
      paddingHorizontal: 16,
      paddingTop: 36,
    },
    authExitTitle: {
      color: isLight ? "#111111" : "#FFFFFF",
      fontSize: 36,
      fontWeight: "900",
      marginBottom: 10,
    },
    authExitSubtitle: {
      color: isLight ? "#3A3A3C" : "#AEAEB2",
      lineHeight: 24,
      marginBottom: 14,
      fontSize: 16,
      fontWeight: "500",
    },
    authExitCard: {
      backgroundColor: isLight ? "#FFFFFF" : "#1C1C1E",
      borderRadius: 22,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.12)" : "rgba(255,255,255,0.1)",
      paddingHorizontal: 16,
      paddingVertical: 14,
      shadowColor: "#000000",
      shadowOpacity: isLight ? 0.08 : 0.28,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 6 },
      marginTop: 8,
    },
    authExitCardText: {
      color: isLight ? "#3A3A3C" : "#C7C7CC",
      fontSize: 14,
      fontWeight: "700",
    },
    accountActionButton: {
      marginTop: 6,
      marginBottom: 0,
    },
    logoutButton: {
      marginTop: 8,
      marginBottom: 0,
      backgroundColor: warningBg,
      borderColor: warningBorder,
      shadowColor: isLight ? "#F19072" : "#FF9E78",
      shadowOpacity: isLight ? 0.12 : 0.18,
      shadowRadius: 7,
      shadowOffset: { width: 0, height: 3 },
    },
    logoutButtonText: {
      color: warningText,
      fontWeight: "900",
      fontSize: 16,
    },
    passwordLink: {
      alignSelf: "center",
      marginTop: 10,
      marginBottom: 6,
      paddingVertical: 4,
      paddingHorizontal: 6,
      opacity: 0.85,
    },
    passwordLinkText: {
      color: isLight ? "#8E8E93" : "#9A9AA0",
      fontSize: 14,
      fontWeight: "600",
      textAlign: "center",
      textDecorationLine: "underline",
      textDecorationColor: isLight ? "#8E8E93" : "#9A9AA0",
    },
    passwordInputRow: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 8,
    },
    authEmailInput: {
      marginRight: 50,
    },
    passwordInput: {
      flex: 1,
      marginBottom: 0,
    },
    passwordEyeButton: {
      width: 42,
      height: 42,
      marginLeft: 8,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.2)" : "rgba(255,255,255,0.14)",
      backgroundColor: isLight ? "#F2F2F7" : "#2C2C2E",
      alignItems: "center",
      justifyContent: "center",
    },
    passwordEyeSpacer: {
      width: 42,
      height: 42,
      marginLeft: 8,
    },
    eyeIcon: {
      width: 18,
      height: 12,
      borderWidth: 2,
      borderColor: isLight ? "#1F2937" : "#F2F2F7",
      borderRadius: 9,
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
    },
    eyePupil: {
      width: 5,
      height: 5,
      borderRadius: 999,
      backgroundColor: isLight ? "#1F2937" : "#F2F2F7",
    },
    eyeSlash: {
      position: "absolute",
      width: 18,
      height: 2,
      backgroundColor: isLight ? "#1F2937" : "#F2F2F7",
      transform: [{ rotate: "-30deg" }],
    },
    passwordMismatchText: {
      marginTop: -1,
      marginBottom: 2,
      color: isLight ? "#B42318" : "#FFB4A4",
      fontSize: 12,
      fontWeight: "700",
    },
    passwordSaveButtonActive: {
      backgroundColor: syncActionBg,
      borderColor: syncActionBorder,
      shadowColor: syncActionBg,
      shadowOpacity: isLight ? 0.2 : 0.28,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 4 },
    },
    passwordSaveButtonTextActive: {
      color: syncActionText,
      fontWeight: "900",
    },
    checkButton: {
      borderRadius: 14,
      paddingVertical: 14,
      alignItems: "center",
      marginTop: 10,
      marginBottom: 10,
    },
    checkButtonActive: {
      backgroundColor: accent,
      borderWidth: 1,
      borderColor: accentBorderSoft,
      shadowColor: accent,
      shadowOpacity: isLight ? 0.18 : 0.25,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 4 },
    },
    checkButtonDisabled: {
      backgroundColor: isLight ? "#E5E5EA" : "#3A3A3C",
      opacity: 0.55,
    },
    checkButtonText: {
      color: "#FFFFFF",
      fontWeight: "800",
      fontSize: 15,
      textAlign: "center",
    },
    checkButtonTextDisabled: {
      color: isLight ? "#636366" : "#8E8E93",
    },
    tag: {
      alignSelf: "flex-start",
      backgroundColor: accentBgSoft,
      borderRadius: 999,
      paddingHorizontal: 12,
      paddingVertical: 7,
      color: accentText,
      fontSize: 12,
      fontWeight: "800",
      marginBottom: 12,
    },
    term: { color: isLight ? "#111111" : "#FFFFFF", fontSize: 30, fontWeight: "900", marginBottom: 6 },
    translation: { color: isLight ? "#1F2937" : "#D1D1D6", fontSize: 17, fontWeight: "800", marginBottom: 8 },
    example: { color: isLight ? "#3A3A3C" : "#AEAEB2", lineHeight: 22, marginBottom: 5, fontSize: 14 },
    answerRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 8 },
    repeatButton: {
      width: "48%",
      backgroundColor: isLight ? "#636366" : "#48484A",
      borderRadius: 14,
      paddingVertical: 10,
      alignItems: "center",
      borderWidth: 1,
      borderColor: isLight ? "rgba(99,99,102,0.5)" : "rgba(142,142,147,0.42)",
    },
    knowButton: {
      width: "48%",
      backgroundColor: accent,
      borderRadius: 14,
      paddingVertical: 10,
      alignItems: "center",
      borderWidth: 1,
      borderColor: accentBorderSoft,
    },
    progressText: { color: isLight ? "#636366" : "#AEAEB2", marginTop: 10, fontSize: 12, fontWeight: "600" },
    kindRow: { flexDirection: "row", marginBottom: 10 },
    dictionarySwitchRow: {
      flexDirection: "row",
      marginBottom: 12,
      gap: 8,
    },
    dictionarySwitchButton: {
      flex: 1,
      backgroundColor: isLight ? "#F2F2F7" : "#2C2C2E",
      borderRadius: 14,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.16)" : "rgba(255,255,255,0.12)",
      paddingVertical: 12,
      alignItems: "center",
      justifyContent: "center",
    },
    dictionarySwitchButtonActive: {
      backgroundColor: accent,
      borderColor: accent,
      shadowColor: accent,
      shadowOpacity: isLight ? 0.2 : 0.28,
      shadowRadius: 9,
      shadowOffset: { width: 0, height: 4 },
    },
    dictionarySwitchText: {
      color: isLight ? "#3A3A3C" : "#D1D1D6",
      fontWeight: "700",
      fontSize: 14,
      textAlign: "center",
    },
    dictionarySwitchTextActive: {
      color: "#FFFFFF",
    },
    translatorDirectionRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      marginBottom: 10,
    },
    translatorDirectionChip: {
      flex: 1,
      backgroundColor: isLight ? "#F2F2F7" : "#2C2C2E",
      borderRadius: 12,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.16)" : "rgba(255,255,255,0.12)",
      paddingVertical: 10,
      alignItems: "center",
      justifyContent: "center",
    },
    translatorDirectionChipActive: {
      backgroundColor: accentBgSoft,
      borderColor: accentBorderSoft,
    },
    translatorDirectionText: {
      color: isLight ? "#3A3A3C" : "#D1D1D6",
      fontWeight: "700",
      fontSize: 13,
    },
    translatorDirectionTextActive: {
      color: accentTextStrong,
    },
    translatorSwapButton: {
      width: 42,
      height: 42,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.16)" : "rgba(255,255,255,0.12)",
      backgroundColor: isLight ? "#FFFFFF" : "#1C1C1E",
      alignItems: "center",
      justifyContent: "center",
    },
    translatorSwapText: {
      color: isLight ? "#1F2937" : "#F2F2F7",
      fontSize: 18,
      fontWeight: "800",
      lineHeight: 20,
    },
    translatorInput: {
      minHeight: 108,
      paddingTop: 12,
      lineHeight: 20,
      marginBottom: 4,
    },
    translatorActionsRow: {
      alignItems: "center",
      marginTop: 18,
      marginBottom: 2,
    },
    translatorPanel: {
      paddingHorizontal: 14,
      paddingVertical: 12,
    },
    translatorPrimaryAction: {
      minWidth: 220,
      width: "72%",
      alignSelf: "center",
      marginTop: 0,
      marginBottom: 0,
    },
    translatorStatusHint: {
      color: accentTextStrong,
      fontSize: 18,
      fontWeight: "700",
      textAlign: "center",
      opacity: 0.9,
    },
    translatorResultCard: {
      marginTop: 2,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.14)" : "rgba(255,255,255,0.12)",
      backgroundColor: isLight ? "#FAFAFC" : "#2C2C2E",
      paddingHorizontal: 12,
      paddingVertical: 10,
    },
    translatorResultText: {
      color: isLight ? "#111111" : "#FFFFFF",
      fontSize: 16,
      fontWeight: "700",
      lineHeight: 22,
    },
    translatorResultPlaceholder: {
      color: isLight ? "#8E8E93" : "#636366",
      fontSize: 14,
      fontWeight: "400",
      lineHeight: 20,
    },
    kindChip: {
      backgroundColor: isLight ? "#F2F2F7" : "#2C2C2E",
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.16)" : "rgba(255,255,255,0.12)",
      marginRight: 8,
    },
    kindChipActive: { backgroundColor: accent, borderColor: accent },
    kindText: { color: isLight ? "#3A3A3C" : "#D1D1D6", fontWeight: "800", fontSize: 15, textAlign: "center" },
    kindTextActive: { color: "#FFFFFF" },
    input: {
      backgroundColor: isLight ? "#FFFFFF" : "#2C2C2E",
      borderRadius: 14,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.2)" : "rgba(255,255,255,0.14)",
      color: isLight ? "#111111" : "#FFFFFF",
      paddingHorizontal: 14,
      paddingVertical: 10,
      marginBottom: 8,
      fontSize: 14,
    },
    addExampleLink: {
      alignSelf: "flex-start",
      marginTop: 2,
      marginBottom: 8,
      paddingVertical: 4,
      paddingHorizontal: 2,
      opacity: 0.9,
    },
    addExampleLinkText: {
      color: isLight ? "#8E8E93" : "#8E8E93",
      fontSize: 14,
      fontWeight: "600",
    },
    cardItem: {
      backgroundColor: isLight ? "#FFFFFF" : "#1C1C1E",
      borderRadius: 16,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.14)" : "rgba(255,255,255,0.1)",
      padding: 10,
      marginTop: 8,
    },
    cardTermRow: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 4, gap: 8 },
    cardTermLeft: { flexDirection: "row", alignItems: "flex-end", flexShrink: 1 },
    cardTerm: { color: isLight ? "#111111" : "#FFFFFF", fontSize: 24, fontWeight: "900", marginBottom: 4 },
    cardKindBadge: {
      alignSelf: "flex-start",
      backgroundColor: accentBgSoft,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: accentBorderSoft,
      paddingHorizontal: 10,
      paddingVertical: 4,
    },
    cardKindText: {
      color: accentTextStrong,
      fontSize: 12,
      fontWeight: "800",
    },
    cardTranslation: { color: isLight ? "#3A3A3C" : "#D1D1D6", fontWeight: "800", marginBottom: 3, fontSize: 20 },
    cardExampleFirst: { marginTop: 6 },
    cardExampleSecond: { marginTop: 4 },
    cardExample: { color: isLight ? "#3A3A3C" : "#AEAEB2", fontSize: 14, marginBottom: 1, lineHeight: 16 },
    cardStatusRow: { marginTop: 6, gap: 5 },
    cardStatusLabel: { color: accentTextStrong, fontSize: 13, fontWeight: "800" },
    cardMeta: { color: isLight ? "#636366" : "#8E8E93", fontSize: 13, marginTop: 0, fontWeight: "700" },
    cardActionsRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      marginTop: 8,
    },
    editButton: {
      alignSelf: "flex-start",
      backgroundColor: accent,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: accentBorderSoft,
    },
    editText: { color: "#FFFFFF", fontWeight: "800", fontSize: 13, textAlign: "center" },
    cancelButton: {
      alignSelf: "flex-start",
      backgroundColor: isLight ? "#F2F2F7" : "#2C2C2E",
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.18)" : "rgba(255,255,255,0.12)",
    },
    cancelText: { color: isLight ? "#3A3A3C" : "#D1D1D6", fontWeight: "800", fontSize: 13, textAlign: "center" },
    deleteButton: {
      alignSelf: "flex-start",
      backgroundColor: isLight ? "#FFF1E9" : "rgba(255,122,90,0.24)",
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: isLight ? "rgba(255,138,107,0.45)" : "rgba(255,164,130,0.5)",
    },
    deleteText: { color: isLight ? "#B5451A" : "#FFE6D7", fontWeight: "800", fontSize: 13, textAlign: "center" },
    studyButton: {
      alignSelf: "flex-start",
      backgroundColor: accent,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: accentBorderSoft,
    },
    studyButtonText: { color: "#FFFFFF", fontWeight: "800", fontSize: 13, textAlign: "center" },
    languageRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: 10,
    },
    languageButton: {
      width: "48%",
      backgroundColor: isLight ? "#F2F2F7" : "#2C2C2E",
      borderRadius: 14,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.16)" : "rgba(255,255,255,0.12)",
      paddingVertical: 13,
      alignItems: "center",
    },
    languageButtonActive: {
      backgroundColor: accent,
      borderColor: accent,
    },
    languageButtonText: {
      color: isLight ? "#3A3A3C" : "#D1D1D6",
      fontWeight: "700",
      fontSize: 14,
      textAlign: "center",
    },
    languageButtonTextActive: {
      color: "#FFFFFF",
    },
    modeGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      rowGap: 10,
      columnGap: 8,
      marginTop: 8,
    },
    modeHintText: {
      marginTop: 10,
      color: isLight ? "#636366" : "#AEAEB2",
      fontSize: 12,
      lineHeight: 16,
      fontWeight: "600",
    },
    modeCard: {
      width: "48.5%",
      minHeight: 52,
      backgroundColor: isLight ? "#F2F2F7" : "#2C2C2E",
      borderRadius: 14,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.16)" : "rgba(255,255,255,0.12)",
      paddingHorizontal: 10,
      paddingVertical: 10,
      alignItems: "center",
      justifyContent: "center",
    },
    modeCardActive: {
      backgroundColor: accent,
      borderColor: accent,
      shadowColor: accent,
      shadowOpacity: isLight ? 0.2 : 0.28,
      shadowRadius: 9,
      shadowOffset: { width: 0, height: 4 },
    },
    modeText: {
      color: isLight ? "#3A3A3C" : "#D1D1D6",
      fontWeight: "700",
      fontSize: 14,
      textAlign: "center",
    },
    modeTextActive: {
      color: "#FFFFFF",
    },
    sprintMetaText: {
      color: isLight ? "#636366" : "#AEAEB2",
      fontSize: 12,
      fontWeight: "700",
      marginBottom: 8,
    },
    builderSelectedWrap: {
      minHeight: 42,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.2)" : "rgba(255,255,255,0.12)",
      backgroundColor: isLight ? "#FAFAFC" : "#2C2C2E",
      padding: 8,
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 6,
      alignItems: "center",
      marginBottom: 8,
    },
    builderSelectedChip: {
      backgroundColor: accentTint,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: accentBorderSoft,
      paddingHorizontal: 10,
      paddingVertical: 5,
    },
    builderSelectedChipWrong: {
      backgroundColor: warningBg,
      borderColor: warningBorder,
    },
    builderSelectedText: {
      color: accentTextStrong,
      fontWeight: "700",
      fontSize: 14,
      textAlign: "center",
    },
    builderSelectedTextWrong: {
      color: warningText,
    },
    builderOptionsWrap: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 6,
      marginBottom: 8,
    },
    builderClearButton: {
      width: "48%",
      backgroundColor: isLight ? "#F2F2F7" : "#3A3A3C",
      borderRadius: 14,
      paddingVertical: 11,
      paddingHorizontal: 12,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.24)" : "rgba(255,255,255,0.14)",
      shadowColor: "#000000",
      shadowOpacity: isLight ? 0.08 : 0.16,
      shadowRadius: 7,
      shadowOffset: { width: 0, height: 3 },
    },
    builderCheckButton: {
      width: "48%",
      backgroundColor: accent,
      borderRadius: 14,
      paddingVertical: 11,
      paddingHorizontal: 12,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: accentBorder,
      shadowColor: accent,
      shadowOpacity: isLight ? 0.24 : 0.3,
      shadowRadius: 9,
      shadowOffset: { width: 0, height: 4 },
    },
    builderActionText: {
      color: isLight ? "#1F2937" : "#FFFFFF",
      fontWeight: "800",
      fontSize: 15,
      textAlign: "center",
    },
    builderActionTextOnAccent: {
      color: "#FFFFFF",
    },
    builderOptionChip: {
      backgroundColor: isLight ? "#F2F2F7" : "#2C2C2E",
      borderRadius: 999,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.16)" : "rgba(255,255,255,0.12)",
      minHeight: 42,
      paddingHorizontal: 14,
      paddingVertical: 9,
      justifyContent: "center",
    },
    builderOptionText: {
      color: isLight ? "#3A3A3C" : "#D1D1D6",
      fontWeight: "700",
      fontSize: 16,
      textAlign: "center",
    },
    optionsWrap: {
      marginTop: 6,
    },
    optionAnimatedWrap: {
      marginTop: 10,
    },
    optionButton: {
      backgroundColor: isLight ? "#F9F9FB" : "#2C2C2E",
      borderRadius: 14,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.18)" : "rgba(255,255,255,0.12)",
      minHeight: 50,
      paddingVertical: 10,
      paddingHorizontal: 12,
      justifyContent: "center",
      alignItems: "center",
      shadowColor: "#000000",
      shadowOpacity: isLight ? 0.08 : 0.16,
      shadowRadius: 5,
      shadowOffset: { width: 0, height: 2 },
    },
    optionButtonSelected: {
      borderColor: accent,
      backgroundColor: accentTint,
      shadowColor: accent,
      shadowOpacity: 0.14,
      shadowRadius: 5,
      shadowOffset: { width: 0, height: 2 },
    },
    optionButtonCorrect: {
      borderColor: isLight ? "#15803D" : "#10B981",
      backgroundColor: isLight ? "#16A34A" : "#0E3A33",
      shadowColor: "#16A34A",
      shadowOpacity: 0.26,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 4 },
    },
    optionButtonWrong: {
      borderColor: isLight ? "#B91C1C" : "#EF4444",
      backgroundColor: isLight ? "#DC2626" : "#3A1E2A",
      shadowColor: "#DC2626",
      shadowOpacity: 0.24,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 4 },
    },
    optionText: {
      color: isLight ? "#111111" : "#FFFFFF",
      fontWeight: "800",
      textAlign: "center",
      width: "100%",
      fontSize: 14,
    },
    optionTextOnStrong: {
      color: "#FFFFFF",
    },
    feedbackText: {
      marginTop: 12,
      fontWeight: "800",
      fontSize: 14,
    },
    feedbackOk: {
      color: isLight ? "#047857" : "#34D399",
    },
    feedbackBad: {
      color: isLight ? "#B91C1C" : "#FCA5A5",
    },
    finishButton: {
      marginTop: 12,
      backgroundColor: isLight ? "#FFF1E9" : "rgba(255,122,90,0.24)",
      borderRadius: 14,
      paddingVertical: 13,
      alignItems: "center",
      borderWidth: 1,
      borderColor: isLight ? "rgba(255,138,107,0.45)" : "rgba(255,164,130,0.5)",
    },
    finishButtonText: {
      color: isLight ? "#B5451A" : "#FFE6D7",
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(15,23,42,0.45)",
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 22,
    },
    modalCard: {
      width: "100%",
      backgroundColor: isLight ? "#FFFFFF" : "#1C1C1E",
      borderRadius: 18,
      borderWidth: 1,
      borderColor: isLight ? "rgba(60,60,67,0.16)" : "rgba(255,255,255,0.12)",
      padding: 16,
      shadowColor: "#000000",
      shadowOpacity: isLight ? 0.12 : 0.25,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 6 },
    },
    modalTitle: {
      color: isLight ? "#111111" : "#FFFFFF",
      fontSize: 26,
      fontWeight: "900",
      marginBottom: 10,
      textAlign: "center",
    },
    modalText: {
      color: isLight ? "#3A3A3C" : "#D1D1D6",
      fontSize: 14,
      fontWeight: "700",
      marginBottom: 6,
      textAlign: "center",
    },
    modalActions: {
      marginTop: 10,
      gap: 8,
    },
    modalActionsCompact: {
      marginTop: 6,
      gap: 2,
    },
    modalButtonCompact: {
      marginTop: 6,
      marginBottom: 0,
    },
    bottomNav: {
      position: "absolute",
      left: 12,
      right: 12,
      bottom: 12,
      flexDirection: "row",
      backgroundColor: isLight ? "rgba(248,248,252,0.84)" : "rgba(28,28,32,0.82)",
      borderTopWidth: 1,
      borderTopColor: isLight ? "rgba(255,255,255,0.96)" : "rgba(255,255,255,0.24)",
      borderRadius: 30,
      paddingVertical: 8,
      paddingHorizontal: 7,
      borderWidth: 1.4,
      borderColor: isLight ? "rgba(195,200,210,0.95)" : "rgba(95,100,112,0.95)",
      shadowColor: isLight ? "#0F172A" : "#000000",
      shadowOpacity: isLight ? 0.16 : 0.44,
      shadowRadius: 26,
      shadowOffset: { width: 0, height: 11 },
    },
    navButton: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      minHeight: 56,
      paddingVertical: 14,
      borderRadius: 24,
      marginHorizontal: 4,
      borderWidth: 1,
      borderColor: isLight ? "rgba(255,255,255,0.42)" : "rgba(255,255,255,0.08)",
      backgroundColor: isLight ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.03)",
      overflow: "hidden",
    },
    navButtonGlass: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: isLight ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.03)",
    },
    navButtonActive: {
      backgroundColor: isLight ? "rgba(255,255,255,0.94)" : "rgba(60,60,67,0.78)",
      borderColor: isLight ? "rgba(212,212,216,0.96)" : "rgba(255,255,255,0.18)",
      shadowColor: isLight ? "#0F172A" : "#000000",
      shadowOpacity: isLight ? 0.14 : 0.3,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 5 },
    },
    navText: { color: isLight ? "#71717A" : "#A1A1AA", fontWeight: "700", fontSize: 12, textAlign: "center" },
    navTextActive: { color: isLight ? "#111827" : "#FFFFFF", fontWeight: "800" },
  });
}

