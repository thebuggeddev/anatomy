import type { Locale } from "./config";

/**
 * UI chrome strings. Templates use `{name}`, `{system}`, `{location}`,
 * `{comparison}` placeholders, filled by the `t()` helper in context.tsx.
 * English is the source of truth; every other locale must match its shape.
 */
export type Dictionary = {
  // Brand + top bar
  tagline: string;
  brandHome: string;
  navExplore: string;
  navSystems: string;
  navLessons: string;
  navLibrary: string;
  navNotes: string;
  navPrimary: string;
  searchPlaceholder: string;
  profileOpen: string;
  languageLabel: string;
  languageChange: string;
  mobileLibraryOpen: string;

  // Library panel
  libraryTitle: string;
  libraryClose: string;
  librarySaved: string;
  viewAll: string;
  curiosityQuote: string;
  curiosityCta: string;

  // Info panel
  kickerThe: string;
  keyFacts: string;
  factSize: string;
  factWeight: string;
  factDaily: string;
  factLocation: string;
  factBlood: string;
  factFunction: string;
  medicalTitle: string;
  funTitle: string;
  viewLesson: string;
  actAnimate: string;
  actQuiz: string;
  actCompare: string;

  // Compare strip
  compareAria: string;
  compareComparing: string;
  compareReference: string;
  compareVs: string;
  comparePrimaryRole: string;
  compareScale: string;
  compareClose: string;

  // Learning cards
  learningResources: string;
  cardMicroTitle: string;
  cardMicroCta: string;
  cardCompareTitle: string;
  cardCompareCta: string;
  cardFuncTitle: string;
  cardFuncCta: string;
  cardFuncPlayAria: string;
  cardClinicalTitle: string;
  cardClinicalHeading: string;
  cardClinicalCta: string;
  cardSystemTitle: string;
  cardSystemCta: string;
  cardSystemAria: string;

  // Modal
  modalGuided: string;
  modalQuizTitle: string;
  modalAnimationTitle: string;
  modalSystemTitle: string;
  modalLessonTitle: string;
  modalClose: string;
  quizQuestion: string;
  quizOpt1: string;
  quizOpt2: string;
  quizOpt3: string;
  systemIntro: string;
  modalSystemLabel: string;
  modalPrimaryRole: string;
  modalBlood: string;
  lessonBody: string;
  continueExploring: string;

  // Viewer
  viewerAria: string;
  toolsAria: string;
  toolRotate: string;
  toolZoom: string;
  toolIsolate: string;
  toolSection: string;
  toolLayers: string;
  toolCompare: string;
  toolReset: string;
  tipTitle: string;
  tipLine1: string;
  tipLine2: string;
  tipLine3: string;
  tipAria: string;
  calloutClose: string;
  loaderPreparing: string;
  autoRotate: string;
  viewCaption: string;

  // Image alt text
  altThumb: string;
  altIllustration: string;
  altMicro: string;
  altCompare: string;
  altPlain: string;
  altInPlace: string;
};

const en: Dictionary = {
  tagline: "Learn anatomy like an artist",
  brandHome: "Anatomy Atelier home",
  navExplore: "Explore",
  navSystems: "Systems",
  navLessons: "Lessons",
  navLibrary: "Library",
  navNotes: "Notes",
  navPrimary: "Primary navigation",
  searchPlaceholder: "Search organs, topics…",
  profileOpen: "Open learner profile",
  languageLabel: "Language",
  languageChange: "Change language",
  mobileLibraryOpen: "Open organ library",

  libraryTitle: "Organ library",
  libraryClose: "Close library",
  librarySaved: "Saved organs",
  viewAll: "View all organs",
  curiosityQuote: "Learning is\nan act of curiosity.",
  curiosityCta: "Keep exploring!",

  kickerThe: "The {name}",
  keyFacts: "Key facts",
  factSize: "Size",
  factWeight: "Weight",
  factDaily: "Daily",
  factLocation: "Location",
  factBlood: "Blood supply",
  factFunction: "Function",
  medicalTitle: "Medical importance",
  funTitle: "Did you know",
  viewLesson: "View lesson",
  actAnimate: "Animate",
  actQuiz: "Quiz",
  actCompare: "Compare",

  compareAria: "Organ comparison",
  compareComparing: "Comparing",
  compareReference: "Reference",
  compareVs: "vs.",
  comparePrimaryRole: "Primary role",
  compareScale: "Scale",
  compareClose: "Close comparison",

  learningResources: "{name} learning resources",
  cardMicroTitle: "Microscopic view",
  cardMicroCta: "Explore tissue",
  cardCompareTitle: "Compare organs",
  cardCompareCta: "Open comparison",
  cardFuncTitle: "Function animation",
  cardFuncCta: "Play animation",
  cardFuncPlayAria: "Play the {name} function animation",
  cardClinicalTitle: "Clinical notes",
  cardClinicalHeading: "Common conditions",
  cardClinicalCta: "See all",
  cardSystemTitle: "Where it works",
  cardSystemCta: "See the system",
  cardSystemAria: "See where the {name} sits in the body",

  modalGuided: "Guided discovery",
  modalQuizTitle: "{name} quick quiz",
  modalAnimationTitle: "{name} in motion",
  modalSystemTitle: "{name} in the body",
  modalLessonTitle: "Inside the {name}",
  modalClose: "Close",
  quizQuestion: "Which statement best describes the {name}?",
  quizOpt1: "It plays a specialized role in maintaining the body",
  quizOpt2: "It works completely independently",
  quizOpt3: "It is active only during sleep",
  systemIntro: "{location}. Trace how the {name} connects to the rest of the body.",
  modalSystemLabel: "System",
  modalPrimaryRole: "Primary role",
  modalBlood: "Blood supply",
  lessonBody:
    "Follow the highlighted structures, rotate the specimen, and connect form with function. This short study moment is designed to build a durable mental model.",
  continueExploring: "Continue exploring",

  viewerAria: "{name} interactive viewer",
  toolsAria: "3D viewer tools",
  toolRotate: "Rotate",
  toolZoom: "Zoom",
  toolIsolate: "Isolate",
  toolSection: "Cross-section",
  toolLayers: "Layers",
  toolCompare: "Compare",
  toolReset: "Reset",
  tipTitle: "Tip",
  tipLine1: "Drag to rotate",
  tipLine2: "Scroll to zoom",
  tipLine3: "Click a dot to learn more",
  tipAria: "Viewer instructions",
  calloutClose: "Close",
  loaderPreparing: "Preparing the {name}",
  autoRotate: "Auto rotate",
  viewCaption: "3D specimen · click a dot to explore",

  altThumb: "{name} thumbnail",
  altIllustration: "{name} anatomical illustration",
  altMicro: "{name} microscopic tissue view",
  altCompare: "{comparison} anatomical comparison",
  altPlain: "{name} illustration",
  altInPlace: "{name} shown in place within the {system}",
};

const ar: Dictionary = {
  tagline: "تعلّم التشريح كما يفعل الفنان",
  brandHome: "الصفحة الرئيسية لأتيليه التشريح",
  navExplore: "استكشاف",
  navSystems: "الأجهزة",
  navLessons: "الدروس",
  navLibrary: "المكتبة",
  navNotes: "الملاحظات",
  navPrimary: "التنقل الرئيسي",
  searchPlaceholder: "ابحث عن الأعضاء والمواضيع…",
  profileOpen: "فتح ملف المتعلّم",
  languageLabel: "اللغة",
  languageChange: "تغيير اللغة",
  mobileLibraryOpen: "فتح مكتبة الأعضاء",

  libraryTitle: "مكتبة الأعضاء",
  libraryClose: "إغلاق المكتبة",
  librarySaved: "الأعضاء المحفوظة",
  viewAll: "عرض جميع الأعضاء",
  curiosityQuote: "التعلّم\nفعلٌ من أفعال الفضول.",
  curiosityCta: "واصل الاستكشاف!",

  kickerThe: "{name}",
  keyFacts: "حقائق أساسية",
  factSize: "الحجم",
  factWeight: "الوزن",
  factDaily: "يوميًا",
  factLocation: "الموقع",
  factBlood: "التروية الدموية",
  factFunction: "الوظيفة",
  medicalTitle: "الأهمية الطبية",
  funTitle: "هل تعلم",
  viewLesson: "عرض الدرس",
  actAnimate: "تحريك",
  actQuiz: "اختبار",
  actCompare: "مقارنة",

  compareAria: "مقارنة الأعضاء",
  compareComparing: "تجري مقارنة",
  compareReference: "المرجع",
  compareVs: "مقابل",
  comparePrimaryRole: "الدور الأساسي",
  compareScale: "المقياس",
  compareClose: "إغلاق المقارنة",

  learningResources: "مصادر تعلّم {name}",
  cardMicroTitle: "منظر مجهري",
  cardMicroCta: "استكشاف النسيج",
  cardCompareTitle: "مقارنة الأعضاء",
  cardCompareCta: "فتح المقارنة",
  cardFuncTitle: "رسم متحرك للوظيفة",
  cardFuncCta: "تشغيل الرسم المتحرك",
  cardFuncPlayAria: "تشغيل الرسم المتحرك لوظيفة {name}",
  cardClinicalTitle: "ملاحظات سريرية",
  cardClinicalHeading: "الحالات الشائعة",
  cardClinicalCta: "عرض الكل",
  cardSystemTitle: "أين يعمل",
  cardSystemCta: "عرض الجهاز",
  cardSystemAria: "شاهد موضع {name} داخل الجسم",

  modalGuided: "اكتشاف موجّه",
  modalQuizTitle: "اختبار سريع عن {name}",
  modalAnimationTitle: "{name} أثناء الحركة",
  modalSystemTitle: "{name} داخل الجسم",
  modalLessonTitle: "داخل {name}",
  modalClose: "إغلاق",
  quizQuestion: "أي عبارة تصف {name} على نحوٍ أدق؟",
  quizOpt1: "يؤدّي دورًا متخصصًا في الحفاظ على الجسم",
  quizOpt2: "يعمل باستقلالٍ تام",
  quizOpt3: "ينشط أثناء النوم فقط",
  systemIntro: "{location}. تتبّع كيف يتصل {name} ببقية أجزاء الجسم.",
  modalSystemLabel: "الجهاز",
  modalPrimaryRole: "الدور الأساسي",
  modalBlood: "التروية الدموية",
  lessonBody:
    "تتبّع البنى المميّزة، وأدِر العيّنة، واربط الشكل بالوظيفة. صُمّمت هذه اللحظة الدراسية القصيرة لبناء نموذجٍ ذهنيٍّ راسخ.",
  continueExploring: "واصل الاستكشاف",

  viewerAria: "عارض تفاعلي لـ {name}",
  toolsAria: "أدوات العارض ثلاثي الأبعاد",
  toolRotate: "تدوير",
  toolZoom: "تكبير",
  toolIsolate: "عزل",
  toolSection: "مقطع عرضي",
  toolLayers: "طبقات",
  toolCompare: "مقارنة",
  toolReset: "إعادة ضبط",
  tipTitle: "تلميح",
  tipLine1: "اسحب للتدوير",
  tipLine2: "مرّر للتكبير",
  tipLine3: "انقر على نقطة لمعرفة المزيد",
  tipAria: "تعليمات العارض",
  calloutClose: "إغلاق",
  loaderPreparing: "جارٍ تحضير {name}",
  autoRotate: "تدوير تلقائي",
  viewCaption: "عيّنة ثلاثية الأبعاد · انقر على نقطة للاستكشاف",

  altThumb: "صورة مصغّرة لـ {name}",
  altIllustration: "رسم تشريحي لـ {name}",
  altMicro: "منظر مجهري لنسيج {name}",
  altCompare: "مقارنة تشريحية: {comparison}",
  altPlain: "رسم توضيحي لـ {name}",
  altInPlace: "{name} معروض في موضعه ضمن {system}",
};

const de: Dictionary = {
  tagline: "Anatomie lernen wie ein Künstler",
  brandHome: "Anatomy Atelier Startseite",
  navExplore: "Entdecken",
  navSystems: "Systeme",
  navLessons: "Lektionen",
  navLibrary: "Bibliothek",
  navNotes: "Notizen",
  navPrimary: "Hauptnavigation",
  searchPlaceholder: "Organe, Themen suchen…",
  profileOpen: "Lernprofil öffnen",
  languageLabel: "Sprache",
  languageChange: "Sprache ändern",
  mobileLibraryOpen: "Organbibliothek öffnen",

  libraryTitle: "Organbibliothek",
  libraryClose: "Bibliothek schließen",
  librarySaved: "Gespeicherte Organe",
  viewAll: "Alle Organe anzeigen",
  curiosityQuote: "Lernen ist\nein Akt der Neugier.",
  curiosityCta: "Weiter erkunden!",

  kickerThe: "{name}",
  keyFacts: "Wichtige Fakten",
  factSize: "Größe",
  factWeight: "Gewicht",
  factDaily: "Täglich",
  factLocation: "Lage",
  factBlood: "Blutversorgung",
  factFunction: "Funktion",
  medicalTitle: "Medizinische Bedeutung",
  funTitle: "Wusstest du",
  viewLesson: "Lektion ansehen",
  actAnimate: "Animieren",
  actQuiz: "Quiz",
  actCompare: "Vergleichen",

  compareAria: "Organvergleich",
  compareComparing: "Im Vergleich",
  compareReference: "Referenz",
  compareVs: "vs.",
  comparePrimaryRole: "Hauptaufgabe",
  compareScale: "Maßstab",
  compareClose: "Vergleich schließen",

  learningResources: "Lernmaterialien zu {name}",
  cardMicroTitle: "Mikroskopische Ansicht",
  cardMicroCta: "Gewebe erkunden",
  cardCompareTitle: "Organe vergleichen",
  cardCompareCta: "Vergleich öffnen",
  cardFuncTitle: "Funktionsanimation",
  cardFuncCta: "Animation abspielen",
  cardFuncPlayAria: "Funktionsanimation von {name} abspielen",
  cardClinicalTitle: "Klinische Notizen",
  cardClinicalHeading: "Häufige Erkrankungen",
  cardClinicalCta: "Alle ansehen",
  cardSystemTitle: "Wo es wirkt",
  cardSystemCta: "System ansehen",
  cardSystemAria: "Sehen, wo {name} im Körper liegt",

  modalGuided: "Geführte Entdeckung",
  modalQuizTitle: "Kurzquiz zu {name}",
  modalAnimationTitle: "{name} in Bewegung",
  modalSystemTitle: "{name} im Körper",
  modalLessonTitle: "Im Inneren von {name}",
  modalClose: "Schließen",
  quizQuestion: "Welche Aussage beschreibt {name} am besten?",
  quizOpt1: "Es erfüllt eine spezialisierte Aufgabe zur Erhaltung des Körpers",
  quizOpt2: "Es arbeitet völlig unabhängig",
  quizOpt3: "Es ist nur im Schlaf aktiv",
  systemIntro: "{location}. Verfolge, wie {name} mit dem übrigen Körper verbunden ist.",
  modalSystemLabel: "System",
  modalPrimaryRole: "Hauptaufgabe",
  modalBlood: "Blutversorgung",
  lessonBody:
    "Folge den hervorgehobenen Strukturen, drehe das Präparat und verbinde Form mit Funktion. Dieser kurze Lernmoment soll ein dauerhaftes mentales Modell aufbauen.",
  continueExploring: "Weiter erkunden",

  viewerAria: "Interaktiver Betrachter für {name}",
  toolsAria: "3D-Betrachter-Werkzeuge",
  toolRotate: "Drehen",
  toolZoom: "Zoom",
  toolIsolate: "Isolieren",
  toolSection: "Querschnitt",
  toolLayers: "Schichten",
  toolCompare: "Vergleichen",
  toolReset: "Zurücksetzen",
  tipTitle: "Tipp",
  tipLine1: "Ziehen zum Drehen",
  tipLine2: "Scrollen zum Zoomen",
  tipLine3: "Auf einen Punkt klicken für mehr",
  tipAria: "Anleitung zum Betrachter",
  calloutClose: "Schließen",
  loaderPreparing: "{name} wird vorbereitet",
  autoRotate: "Auto-Drehung",
  viewCaption: "3D-Präparat · auf einen Punkt klicken zum Erkunden",

  altThumb: "Miniaturansicht von {name}",
  altIllustration: "Anatomische Illustration von {name}",
  altMicro: "Mikroskopische Gewebeansicht von {name}",
  altCompare: "Anatomischer Vergleich: {comparison}",
  altPlain: "Illustration von {name}",
  altInPlace: "{name} im {system} an seinem Platz gezeigt",
};

const fr: Dictionary = {
  tagline: "Apprendre l’anatomie comme un artiste",
  brandHome: "Accueil Anatomy Atelier",
  navExplore: "Explorer",
  navSystems: "Systèmes",
  navLessons: "Leçons",
  navLibrary: "Bibliothèque",
  navNotes: "Notes",
  navPrimary: "Navigation principale",
  searchPlaceholder: "Rechercher des organes, des sujets…",
  profileOpen: "Ouvrir le profil de l’apprenant",
  languageLabel: "Langue",
  languageChange: "Changer de langue",
  mobileLibraryOpen: "Ouvrir la bibliothèque d’organes",

  libraryTitle: "Bibliothèque d’organes",
  libraryClose: "Fermer la bibliothèque",
  librarySaved: "Organes enregistrés",
  viewAll: "Voir tous les organes",
  curiosityQuote: "Apprendre est\nun acte de curiosité.",
  curiosityCta: "Continuez à explorer !",

  kickerThe: "{name}",
  keyFacts: "Faits clés",
  factSize: "Taille",
  factWeight: "Poids",
  factDaily: "Au quotidien",
  factLocation: "Emplacement",
  factBlood: "Vascularisation",
  factFunction: "Fonction",
  medicalTitle: "Importance médicale",
  funTitle: "Le saviez-vous",
  viewLesson: "Voir la leçon",
  actAnimate: "Animer",
  actQuiz: "Quiz",
  actCompare: "Comparer",

  compareAria: "Comparaison d’organes",
  compareComparing: "Comparaison",
  compareReference: "Référence",
  compareVs: "vs",
  comparePrimaryRole: "Rôle principal",
  compareScale: "Échelle",
  compareClose: "Fermer la comparaison",

  learningResources: "Ressources d’apprentissage : {name}",
  cardMicroTitle: "Vue microscopique",
  cardMicroCta: "Explorer le tissu",
  cardCompareTitle: "Comparer les organes",
  cardCompareCta: "Ouvrir la comparaison",
  cardFuncTitle: "Animation de la fonction",
  cardFuncCta: "Lancer l’animation",
  cardFuncPlayAria: "Lancer l’animation de la fonction de {name}",
  cardClinicalTitle: "Notes cliniques",
  cardClinicalHeading: "Affections courantes",
  cardClinicalCta: "Tout voir",
  cardSystemTitle: "Où il agit",
  cardSystemCta: "Voir le système",
  cardSystemAria: "Voir où se situe {name} dans le corps",

  modalGuided: "Découverte guidée",
  modalQuizTitle: "Quiz rapide : {name}",
  modalAnimationTitle: "{name} en mouvement",
  modalSystemTitle: "{name} dans le corps",
  modalLessonTitle: "À l’intérieur de {name}",
  modalClose: "Fermer",
  quizQuestion: "Quelle affirmation décrit le mieux {name} ?",
  quizOpt1: "Il joue un rôle spécialisé dans le maintien du corps",
  quizOpt2: "Il fonctionne de façon totalement indépendante",
  quizOpt3: "Il n’est actif que pendant le sommeil",
  systemIntro: "{location}. Suivez comment {name} se connecte au reste du corps.",
  modalSystemLabel: "Système",
  modalPrimaryRole: "Rôle principal",
  modalBlood: "Vascularisation",
  lessonBody:
    "Suivez les structures mises en évidence, faites pivoter le spécimen et reliez la forme à la fonction. Ce court moment d’étude vise à bâtir un modèle mental durable.",
  continueExploring: "Continuer l’exploration",

  viewerAria: "Visionneuse interactive de {name}",
  toolsAria: "Outils de la visionneuse 3D",
  toolRotate: "Pivoter",
  toolZoom: "Zoom",
  toolIsolate: "Isoler",
  toolSection: "Coupe",
  toolLayers: "Couches",
  toolCompare: "Comparer",
  toolReset: "Réinitialiser",
  tipTitle: "Astuce",
  tipLine1: "Glisser pour pivoter",
  tipLine2: "Défiler pour zoomer",
  tipLine3: "Cliquer sur un point pour en savoir plus",
  tipAria: "Instructions de la visionneuse",
  calloutClose: "Fermer",
  loaderPreparing: "Préparation de {name}",
  autoRotate: "Rotation auto",
  viewCaption: "Spécimen 3D · cliquez sur un point pour explorer",

  altThumb: "Vignette de {name}",
  altIllustration: "Illustration anatomique de {name}",
  altMicro: "Vue microscopique du tissu de {name}",
  altCompare: "Comparaison anatomique : {comparison}",
  altPlain: "Illustration de {name}",
  altInPlace: "{name} montré à sa place dans le {system}",
};

const it: Dictionary = {
  tagline: "Impara l’anatomia come un artista",
  brandHome: "Home di Anatomy Atelier",
  navExplore: "Esplora",
  navSystems: "Sistemi",
  navLessons: "Lezioni",
  navLibrary: "Libreria",
  navNotes: "Note",
  navPrimary: "Navigazione principale",
  searchPlaceholder: "Cerca organi, argomenti…",
  profileOpen: "Apri il profilo dello studente",
  languageLabel: "Lingua",
  languageChange: "Cambia lingua",
  mobileLibraryOpen: "Apri la libreria degli organi",

  libraryTitle: "Libreria degli organi",
  libraryClose: "Chiudi la libreria",
  librarySaved: "Organi salvati",
  viewAll: "Vedi tutti gli organi",
  curiosityQuote: "Imparare è\nun atto di curiosità.",
  curiosityCta: "Continua a esplorare!",

  kickerThe: "{name}",
  keyFacts: "Fatti chiave",
  factSize: "Dimensione",
  factWeight: "Peso",
  factDaily: "Ogni giorno",
  factLocation: "Posizione",
  factBlood: "Irrorazione sanguigna",
  factFunction: "Funzione",
  medicalTitle: "Importanza medica",
  funTitle: "Lo sapevi",
  viewLesson: "Vedi la lezione",
  actAnimate: "Anima",
  actQuiz: "Quiz",
  actCompare: "Confronta",

  compareAria: "Confronto tra organi",
  compareComparing: "In confronto",
  compareReference: "Riferimento",
  compareVs: "vs",
  comparePrimaryRole: "Ruolo principale",
  compareScale: "Scala",
  compareClose: "Chiudi il confronto",

  learningResources: "Risorse di apprendimento: {name}",
  cardMicroTitle: "Vista microscopica",
  cardMicroCta: "Esplora il tessuto",
  cardCompareTitle: "Confronta gli organi",
  cardCompareCta: "Apri il confronto",
  cardFuncTitle: "Animazione della funzione",
  cardFuncCta: "Avvia l’animazione",
  cardFuncPlayAria: "Avvia l’animazione della funzione di {name}",
  cardClinicalTitle: "Note cliniche",
  cardClinicalHeading: "Patologie comuni",
  cardClinicalCta: "Vedi tutto",
  cardSystemTitle: "Dove agisce",
  cardSystemCta: "Vedi il sistema",
  cardSystemAria: "Vedi dove si trova {name} nel corpo",

  modalGuided: "Scoperta guidata",
  modalQuizTitle: "Quiz veloce: {name}",
  modalAnimationTitle: "{name} in movimento",
  modalSystemTitle: "{name} nel corpo",
  modalLessonTitle: "All’interno di {name}",
  modalClose: "Chiudi",
  quizQuestion: "Quale affermazione descrive meglio {name}?",
  quizOpt1: "Svolge un ruolo specializzato nel mantenere il corpo",
  quizOpt2: "Funziona in modo completamente indipendente",
  quizOpt3: "È attivo solo durante il sonno",
  systemIntro: "{location}. Segui come {name} si collega al resto del corpo.",
  modalSystemLabel: "Sistema",
  modalPrimaryRole: "Ruolo principale",
  modalBlood: "Irrorazione sanguigna",
  lessonBody:
    "Segui le strutture evidenziate, ruota il campione e collega la forma alla funzione. Questo breve momento di studio è pensato per costruire un modello mentale duraturo.",
  continueExploring: "Continua a esplorare",

  viewerAria: "Visualizzatore interattivo di {name}",
  toolsAria: "Strumenti del visualizzatore 3D",
  toolRotate: "Ruota",
  toolZoom: "Zoom",
  toolIsolate: "Isola",
  toolSection: "Sezione",
  toolLayers: "Strati",
  toolCompare: "Confronta",
  toolReset: "Reimposta",
  tipTitle: "Suggerimento",
  tipLine1: "Trascina per ruotare",
  tipLine2: "Scorri per ingrandire",
  tipLine3: "Clicca su un punto per saperne di più",
  tipAria: "Istruzioni del visualizzatore",
  calloutClose: "Chiudi",
  loaderPreparing: "Preparazione di {name}",
  autoRotate: "Rotazione automatica",
  viewCaption: "Campione 3D · clicca su un punto per esplorare",

  altThumb: "Miniatura di {name}",
  altIllustration: "Illustrazione anatomica di {name}",
  altMicro: "Vista microscopica del tessuto di {name}",
  altCompare: "Confronto anatomico: {comparison}",
  altPlain: "Illustrazione di {name}",
  altInPlace: "{name} mostrato al suo posto nel {system}",
};

export const dictionaries: Record<Locale, Dictionary> = { en, ar, de, fr, it };
