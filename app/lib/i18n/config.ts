export const LOCALES = ["en", "ar", "de", "fr", "it"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

/** Locales that render right-to-left. */
export const RTL_LOCALES: readonly Locale[] = ["ar"];

export type LocaleMeta = {
  /** Native name, shown in the switcher (e.g. "Deutsch"). */
  label: string;
  /** English name, useful for aria/search. */
  english: string;
  /** Short badge shown on the trigger. */
  short: string;
  dir: "ltr" | "rtl";
};

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: { label: "English", english: "English", short: "EN", dir: "ltr" },
  ar: { label: "العربية", english: "Arabic", short: "AR", dir: "rtl" },
  de: { label: "Deutsch", english: "German", short: "DE", dir: "ltr" },
  fr: { label: "Français", english: "French", short: "FR", dir: "ltr" },
  it: { label: "Italiano", english: "Italian", short: "IT", dir: "ltr" },
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function isRtl(locale: Locale): boolean {
  return RTL_LOCALES.includes(locale);
}

export function dirFor(locale: Locale): "ltr" | "rtl" {
  return isRtl(locale) ? "rtl" : "ltr";
}

/** localStorage key the chosen language is persisted under. */
export const LOCALE_STORAGE_KEY = "anatomy-locale";
