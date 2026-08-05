"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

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
  // Quiz
  quizCorrect: string;
  quizIncorrect: string;
  quizWhy: string;
  quizNext: string;
  quizResults: string;
  quizScore: string;
  quizTryAgain: string;
  quizBackToExploring: string;
  quizQuestionCount: string;
  quizMsgExcellent: string;
  quizMsgGood: string;
  quizMsgPractice: string;
  quizReview: string;
  quizYourAnswer: string;
  quizCorrectAnswer: string;
  quizNoMistakes: string;
  // Systems modal
  systemsModalTitle: string;
  systemsIntro: string;
  systemsSelect: string;
  systemsModels: string;
  systemsNoModels: string;
  systemsAllSystems: string;
  // Lesson
  lessonObjectives: string;
  lessonStructure: string;
  lessonFunctionTitle: string;
  lessonClinicalTitle: string;
  lessonHistology: string;
  lessonSources: string;
  lessonNotMedical: string;
  // Compare modal
  compareModalTitle: string;
  compareFull: string;
  compareProperty: string;
  compareOrgan: string;
  compareReference: string;
  // Footer
  disclaimerText: string;
  // Profile & progress
  profileTitle: string;
  statExplored: string;
  statQuizzes: string;
  statLessons: string;
  statAnimations: string;
  progressTitle: string;
  quizBest: string;
  savedTitle: string;
  notesTitle: string;
  noSavedYet: string;
  noNotesYet: string;
  clearProgress: string;
  clearProgressConfirm: string;
  notesFor: string;
  notesPlaceholder: string;
  notesSavedHint: string;
  savedFilter: string;
  savedFilterAria: string;
  bookmarkAria: string;
  savedOrganAria: string;
  // Imaging
  imagingTitle: string;
  imagingDisclaimer: string;
  // Systems page
  systemsPageTitle: string;
  bodyOverviewTitle: string;
  bodyOverviewIntro: string;
  figureLegend: string;
  systemsDetail: string;
  howSystemsWork: string;
  backToExplore: string;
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
  quizCorrect: "Correct!",
  quizIncorrect: "Not quite",
  quizWhy: "Why",
  quizNext: "Next question",
  quizResults: "Results",
  quizScore: "You scored {score} out of {total}",
  quizTryAgain: "Try again",
  quizBackToExploring: "Back to exploring",
  quizQuestionCount: "Question {current} of {total}",
  quizMsgExcellent: "Excellent! You know this organ well.",
  quizMsgGood: "Good work — re-read the explanations to solidify the details.",
  quizMsgPractice: "A good start. Review the lesson, then try again.",
  quizReview: "Review your answers",
  quizYourAnswer: "Your answer",
  quizCorrectAnswer: "Correct answer",
  quizNoMistakes: "Perfect score — nothing to review.",
  systemsModalTitle: "Body systems",
  systemsIntro: "The human body is organised into twelve systems. Select one to see its role and the models available here.",
  systemsSelect: "Select a system",
  systemsModels: "Models available",
  systemsNoModels: "Interactive models for this system are coming soon.",
  systemsAllSystems: "All systems",
  lessonObjectives: "Learning objectives",
  lessonStructure: "Structure",
  lessonFunctionTitle: "Function",
  lessonClinicalTitle: "Clinical perspective",
  lessonHistology: "Tissue layers",
  lessonSources: "Sources",
  lessonNotMedical: "Educational material only — not medical advice.",
  compareModalTitle: "Side-by-side comparison",
  compareFull: "Full comparison",
  compareProperty: "Property",
  compareOrgan: "Organ",
  compareReference: "Reference",
  disclaimerText:
    "Anatomy Atelier is an educational resource. All content is provided for learning purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional.",
  profileTitle: "Learner profile",
  statExplored: "Organs explored",
  statQuizzes: "Quizzes taken",
  statLessons: "Lessons viewed",
  statAnimations: "Animations played",
  progressTitle: "Progress per organ",
  quizBest: "Quiz best",
  savedTitle: "Saved organs",
  notesTitle: "Notes",
  noSavedYet: "Save organs with the bookmark icon to build your collection.",
  noNotesYet: "Write notes for any organ — they will appear here.",
  clearProgress: "Clear progress",
  clearProgressConfirm: "This will erase all saved progress, quiz results and notes. Continue?",
  notesFor: "Notes — {name}",
  notesPlaceholder: "Write what you learned, questions to review, mnemonics…",
  notesSavedHint: "Saved automatically on this device",
  savedFilter: "Saved",
  savedFilterAria: "Show saved organs only",
  bookmarkAria: "Save {name} to your collection",
  savedOrganAria: "{name} is saved",
  imagingTitle: "Medical imaging",
  imagingDisclaimer: "Schematic educational illustration — not a real clinical image.",
  systemsPageTitle: "Body systems — an overview",
  bodyOverviewTitle: "The body at a glance",
  bodyOverviewIntro:
    "Twelve systems work together to keep the body alive. Select a system to highlight its organs in the figure, or click any organ to open it.",
  figureLegend: "Click an organ in the figure to explore it",
  systemsDetail: "System details",
  howSystemsWork:
    "No system works alone: the respiratory and cardiovascular systems deliver oxygen; the digestive and urinary systems manage fuel and waste; the nervous and endocrine systems coordinate everything; and the integumentary, skeletal and musculoskeletal systems provide structure and protection.",
  backToExplore: "Back to exploring",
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
  quizCorrect: "Верно!",
  quizIncorrect: "Не совсем",
  quizWhy: "Почему",
  quizNext: "Следующий вопрос",
  quizResults: "Результат",
  quizScore: "Ваш результат: {score} из {total}",
  quizTryAgain: "Попробовать снова",
  quizBackToExploring: "Вернуться к изучению",
  quizQuestionCount: "Вопрос {current} из {total}",
  quizMsgExcellent: "Отлично! Вы хорошо знаете этот орган.",
  quizMsgGood: "Хорошая работа — перечитайте пояснения, чтобы закрепить детали.",
  quizMsgPractice: "Неплохое начало. Повторите урок и попробуйте ещё раз.",
  quizReview: "Разбор ответов",
  quizYourAnswer: "Ваш ответ",
  quizCorrectAnswer: "Правильный ответ",
  quizNoMistakes: "Идеальный результат — разбирать нечего.",
  systemsModalTitle: "Системы организма",
  systemsIntro: "Тело человека организовано в двенадцать систем. Выберите систему, чтобы узнать её роль и доступные модели.",
  systemsSelect: "Выберите систему",
  systemsModels: "Доступные модели",
  systemsNoModels: "Интерактивные модели этой системы скоро появятся.",
  systemsAllSystems: "Все системы",
  lessonObjectives: "Цели занятия",
  lessonStructure: "Строение",
  lessonFunctionTitle: "Функция",
  lessonClinicalTitle: "Клинический взгляд",
  lessonHistology: "Слои ткани",
  lessonSources: "Источники",
  lessonNotMedical: "Учебный материал — не медицинская рекомендация.",
  compareModalTitle: "Сравнение органов",
  compareFull: "Полное сравнение",
  compareProperty: "Параметр",
  compareOrgan: "Орган",
  compareReference: "Эталон",
  disclaimerText:
    "Anatomy Atelier — образовательный ресурс. Весь контент предоставлен только для обучения и не заменяет профессиональную медицинскую консультацию, диагностику или лечение. Обращайтесь к квалифицированному медицинскому специалисту.",
  profileTitle: "Профиль учащегося",
  statExplored: "Органов изучено",
  statQuizzes: "Тестов пройдено",
  statLessons: "Уроков просмотрено",
  statAnimations: "Анимаций запущено",
  progressTitle: "Прогресс по органам",
  quizBest: "Лучший тест",
  savedTitle: "Сохранённые органы",
  notesTitle: "Заметки",
  noSavedYet: "Сохраняйте органы значком-закладкой, чтобы собрать свою коллекцию.",
  noNotesYet: "Добавьте заметку к любому органу — она появится здесь.",
  clearProgress: "Очистить прогресс",
  clearProgressConfirm: "Это удалит весь прогресс, результаты тестов и заметки. Продолжить?",
  notesFor: "Заметки — {name}",
  notesPlaceholder: "Запишите, что вы узнали, вопросы для повторения, мнемоники…",
  notesSavedHint: "Сохраняется автоматически на этом устройстве",
  savedFilter: "Сохранённые",
  savedFilterAria: "Показать только сохранённые органы",
  bookmarkAria: "Сохранить {name} в коллекцию",
  savedOrganAria: "{name} сохранён",
  imagingTitle: "Медицинская визуализация",
  imagingDisclaimer: "Схематичная учебная иллюстрация — не является реальным клиническим снимком.",
  systemsPageTitle: "Системы организма — обзор",
  bodyOverviewTitle: "Тело одним взглядом",
  bodyOverviewIntro:
    "Двенадцать систем работают вместе, поддерживая жизнь. Выберите систему, чтобы подсветить её органы на фигуре, или нажмите на любой орган, чтобы открыть его.",
  figureLegend: "Нажмите на орган на фигуре, чтобы изучить его",
  systemsDetail: "Детали системы",
  howSystemsWork:
    "Ни одна система не работает в одиночку: дыхательная и сердечно-сосудистая доставляют кислород; пищеварительная и мочевыделительная управляют питанием и отходами; нервная и эндокринная координируют всё; а покровная, скелетная и опорно-двигательная дают структуру и защиту.",
  backToExplore: "Вернуться к изучению",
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
 *
 * No Context provider is involved: this is a one-page app, so the store is
 * simply subscribed to with `useSyncExternalStore` wherever the language is
 * needed.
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

export function useLanguage(): LanguageContextValue {
  const lang = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
  const setLang = useCallback((next: Language) => store.set(next), []);
  return { lang, setLang };
}

/**
 * Keeps document-level language signals in sync. Mounted once at the page
 * root (`app/page.tsx`), so it survives any component re-render.
 */
export function LanguageDocumentSync() {
  const { lang } = useLanguage();
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === "ru" ? ru.ruTitle : en.enTitle;
  }, [lang]);
  return null;
}

export function useT(): UiStrings {
  const { lang } = useLanguage();
  return ui[lang];
}
