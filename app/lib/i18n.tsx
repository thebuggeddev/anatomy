"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";

export type Language = "en" | "ru";

const STORAGE_KEY = "anatomy-language";

/**
 * All user-visible UI strings, keyed by language. Templates may contain
 * `{name}` / `{genitive}` / `{comparison}` / `{location}` / `{system}`
 * placeholders — resolve them with `fmt()`.
 *
 * `{name}`      — the organ name in nominative (e.g. "Heart", "Сердце")
 * `{genitive}`  — Russian genitive-case form ("сердца"), falls back to the
 *                 lower-cased name for English templates that ignore it.
 */
export type UiStrings = {
  tagline: string;
  homeAria: string;
  navExplore: string;
  navSystems: string;
  navLessons: string;
  navLibrary: string;
  navNotes: string;
  searchPlaceholder: string;
  profileAria: string;
  libraryOpenAria: string;
  libraryTitle: string;
  libraryCloseAria: string;
  savedAria: string;
  viewAll: string;
  quote1: string;
  quote2: string;
  keepExploring: string;
  kicker: string;
  keyFacts: string;
  factSize: string;
  factWeight: string;
  factDaily: string;
  factLocation: string;
  factBlood: string;
  factFunction: string;
  medical: string;
  didYouKnow: string;
  viewLesson: string;
  animate: string;
  quiz: string;
  compare: string;
  comparing: string;
  reference: string;
  primaryRole: string;
  scale: string;
  closeCompareAria: string;
  microView: string;
  exploreTissue: string;
  compareOrgans: string;
  openComparison: string;
  functionAnimation: string;
  playAnimation: string;
  clinicalNotes: string;
  commonConditions: string;
  seeAll: string;
  whereItWorks: string;
  seeSystem: string;
  closeAria: string;
  guidedDiscovery: string;
  quizTitle: string;
  animationTitle: string;
  systemTitle: string;
  lessonTitle: string;
  quizPrompt: string;
  quizOption1: string;
  quizOption2: string;
  quizOption3: string;
  systemPrompt: string;
  system: string;
  continueExploring: string;
  lessonBody: string;
  viewerAria: string;
  toolRotate: string;
  toolZoom: string;
  toolIsolate: string;
  toolSection: string;
  toolLayers: string;
  toolCompare: string;
  toolReset: string;
  tip1: string;
  tip2: string;
  tip3: string;
  preparing: string;
  autoRotate: string;
  caption: string;
  thumbAlt: string;
  organAlt: string;
  microAlt: string;
  compareAlt: string;
  playAria: string;
  systemAria: string;
  locationAlt: string;
  demoAlt: string;
  langSwitcherAria: string;
  langEn: string;
  langRu: string;
  ruTitle: string;
  enTitle: string;
};

const en: UiStrings = {
  tagline: "Learn anatomy like an artist",
  homeAria: "Anatomy Atelier home",
  navExplore: "Explore",
  navSystems: "Systems",
  navLessons: "Lessons",
  navLibrary: "Library",
  navNotes: "Notes",
  searchPlaceholder: "Search organs, topics…",
  profileAria: "Open learner profile",
  libraryOpenAria: "Open organ library",
  libraryTitle: "Organ library",
  libraryCloseAria: "Close library",
  savedAria: "Saved organs",
  viewAll: "View all organs",
  quote1: "Learning is",
  quote2: "an act of curiosity.",
  keepExploring: "Keep exploring!",
  kicker: "The {name}",
  keyFacts: "Key facts",
  factSize: "Size",
  factWeight: "Weight",
  factDaily: "Daily",
  factLocation: "Location",
  factBlood: "Blood supply",
  factFunction: "Function",
  medical: "Medical importance",
  didYouKnow: "Did you know",
  viewLesson: "View lesson",
  animate: "Animate",
  quiz: "Quiz",
  compare: "Compare",
  comparing: "Comparing",
  reference: "Reference",
  primaryRole: "Primary role",
  scale: "Scale",
  closeCompareAria: "Close comparison",
  microView: "Microscopic view",
  exploreTissue: "Explore tissue",
  compareOrgans: "Compare organs",
  openComparison: "Open comparison",
  functionAnimation: "Function animation",
  playAnimation: "Play animation",
  clinicalNotes: "Clinical notes",
  commonConditions: "Common conditions",
  seeAll: "See all",
  whereItWorks: "Where it works",
  seeSystem: "See the system",
  closeAria: "Close",
  guidedDiscovery: "Guided discovery",
  quizTitle: "{name} quick quiz",
  animationTitle: "{name} in motion",
  systemTitle: "{name} in the body",
  lessonTitle: "Inside the {name}",
  quizPrompt: "Which statement best describes the {name}?",
  quizOption1: "It plays a specialized role in maintaining the body",
  quizOption2: "It works completely independently",
  quizOption3: "It is active only during sleep",
  systemPrompt: "{location}. Trace how the {name} connects to the rest of the body.",
  system: "System",
  continueExploring: "Continue exploring",
  lessonBody:
    "Follow the highlighted structures, rotate the specimen, and connect form with function. This short study moment is designed to build a durable mental model.",
  viewerAria: "{name} interactive viewer",
  toolRotate: "Rotate",
  toolZoom: "Zoom",
  toolIsolate: "Isolate",
  toolSection: "Cross-section",
  toolLayers: "Layers",
  toolCompare: "Compare",
  toolReset: "Reset",
  tip1: "Drag to rotate",
  tip2: "Scroll to zoom",
  tip3: "Click a dot to learn more",
  preparing: "Preparing the {name}",
  autoRotate: "Auto rotate",
  caption: "3D specimen · click a dot to explore",
  thumbAlt: "{name} thumbnail",
  organAlt: "{name} anatomical illustration",
  microAlt: "{name} microscopic tissue view",
  compareAlt: "{comparison} anatomical comparison",
  playAria: "Play the {name} function animation",
  systemAria: "See where the {name} sits in the body",
  locationAlt: "{name} shown in place within the {system}",
  demoAlt: "{name} illustration",
  langSwitcherAria: "Change language",
  langEn: "English",
  langRu: "Russian",
  ruTitle: "Anatomy Atelier — изучайте анатомию как художник",
  enTitle: "Anatomy Atelier — Learn anatomy like an artist",
};

const ru: UiStrings = {
  tagline: "Учите анатомию как художник",
  homeAria: "Anatomy Atelier — на главную",
  navExplore: "Обзор",
  navSystems: "Системы",
  navLessons: "Уроки",
  navLibrary: "Библиотека",
  navNotes: "Заметки",
  searchPlaceholder: "Поиск органов и тем…",
  profileAria: "Открыть профиль учащегося",
  libraryOpenAria: "Открыть библиотеку органов",
  libraryTitle: "Библиотека органов",
  libraryCloseAria: "Закрыть библиотеку",
  savedAria: "Сохранённые органы",
  viewAll: "Все органы",
  quote1: "Обучение — это",
  quote2: "акт любопытства.",
  keepExploring: "Продолжайте исследовать!",
  kicker: "{name}",
  keyFacts: "Основные факты",
  factSize: "Размер",
  factWeight: "Масса",
  factDaily: "Каждый день",
  factLocation: "Расположение",
  factBlood: "Кровоснабжение",
  factFunction: "Функция",
  medical: "Клиническая значимость",
  didYouKnow: "Знаете ли вы?",
  viewLesson: "Открыть урок",
  animate: "Анимация",
  quiz: "Тест",
  compare: "Сравнить",
  comparing: "Сравниваем",
  reference: "Эталон",
  primaryRole: "Основная роль",
  scale: "Размеры",
  closeCompareAria: "Закрыть сравнение",
  microView: "Микроскопический вид",
  exploreTissue: "Изучить ткань",
  compareOrgans: "Сравнение органов",
  openComparison: "Открыть сравнение",
  functionAnimation: "Анимация функции",
  playAnimation: "Смотреть анимацию",
  clinicalNotes: "Клинические заметки",
  commonConditions: "Распространённые заболевания",
  seeAll: "Смотреть все",
  whereItWorks: "Где это работает",
  seeSystem: "Показать систему",
  closeAria: "Закрыть",
  guidedDiscovery: "Управляемое исследование",
  quizTitle: "Быстрый тест: {name}",
  animationTitle: "{name} в движении",
  systemTitle: "{name} в теле",
  lessonTitle: "Внутри {genitive}",
  quizPrompt: "Какое утверждение верно для {genitive}?",
  quizOption1: "Выполняет специализированную роль в поддержании организма",
  quizOption2: "Работает полностью самостоятельно",
  quizOption3: "Активно только во сне",
  systemPrompt: "{location}. Проследите путь {genitive} и связи с остальным телом.",
  system: "Система",
  continueExploring: "Продолжить",
  lessonBody:
    "Следуйте за подсвеченными структурами, вращайте препарат и связывайте форму с функцией. Этот короткий сеанс исследования поможет сформировать устойчивую мысленную модель.",
  viewerAria: "Интерактивный просмотр: {name}",
  toolRotate: "Вращение",
  toolZoom: "Масштаб",
  toolIsolate: "Изоляция",
  toolSection: "Разрез",
  toolLayers: "Слои",
  toolCompare: "Сравнить",
  toolReset: "Сброс",
  tip1: "Тяните — вращение",
  tip2: "Колесо — масштаб",
  tip3: "Клик по точке — подробнее",
  preparing: "Загружаем модель {genitive}…",
  autoRotate: "Автовращение",
  caption: "3D-препарат · нажмите на точку",
  thumbAlt: "Миниатюра: {name}",
  organAlt: "Анатомическая иллюстрация: {name}",
  microAlt: "Микроскопический вид: {name}",
  compareAlt: "Сравнение: {comparison}",
  playAria: "Запустить анимацию функции {genitive}",
  systemAria: "Положение {genitive} в теле",
  locationAlt: "{name} в теле человека",
  demoAlt: "Иллюстрация: {name}",
  langSwitcherAria: "Сменить язык",
  langEn: "Английский",
  langRu: "Русский",
  ruTitle: "Anatomy Atelier — изучайте анатомию как художник",
  enTitle: "Anatomy Atelier — Learn anatomy like an artist",
};

export const ui: Record<Language, UiStrings> = { en, ru };

/** Replaces `{key}` placeholders in a UI template. */
export function fmt(template: string, values: Record<string, string | undefined>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}

type LanguageContextValue = {
  lang: Language;
  setLang: (next: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function detectLanguage(): Language {
  if (typeof window === "undefined") return "en";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "ru") return stored;
  } catch {
    // localStorage unavailable (private mode etc.) — fall through.
  }
  return (navigator.language?.toLowerCase() ?? "").startsWith("ru") ? "ru" : "en";
}

/**
 * Module-level store: the single source of truth for the current language.
 * `getServerSnapshot()` keeps hydration in sync with the server's English
 * render; on the client the store is initialised from localStorage/navigator
 * once, so the correct language applies right after hydration without a flash
 * of English and without a hydration mismatch.
 */
const store = {
  lang: detectLanguage(),
  listeners: new Set<() => void>(),
  subscribe(listener: () => void): () => void {
    store.listeners.add(listener);
    return () => store.listeners.delete(listener);
  },
  getSnapshot(): Language {
    return store.lang;
  },
  getServerSnapshot(): Language {
    return "en";
  },
  set(next: Language) {
    if (next === store.lang) return;
    store.lang = next;
    store.listeners.forEach((listener) => listener());
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore persistence failures.
    }
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
  const setLang = useCallback((next: Language) => store.set(next), []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === "ru" ? ru.ruTitle : en.enTitle;
  }, [lang]);

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used within <LanguageProvider>");
  return value;
}

export function useT(): UiStrings {
  const { lang } = useLanguage();
  return ui[lang];
}
