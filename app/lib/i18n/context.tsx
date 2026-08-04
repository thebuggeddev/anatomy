"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  dirFor,
  isLocale,
  type Locale,
} from "./config";
import { dictionaries, type Dictionary } from "./ui";
import { organTranslations } from "./organs";
import { organs as baseOrgans, type Organ, type OrganId } from "../anatomy-data";

type Vars = Record<string, string | number>;

/** Fills `{name}`, `{system}`, … placeholders in a template string. */
function format(template: string, vars?: Vars): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match,
  );
}

/**
 * Merges the locale-invariant base organs with the active locale's copy.
 * Structure (model, icon, accent, hotspot positions/colors, scientificName)
 * comes from the base; display text is overlaid. Falls back to English when a
 * locale or a specific organ has no translation.
 */
function localizeOrgans(locale: Locale): Organ[] {
  const table = organTranslations[locale];
  if (!table) return baseOrgans;
  return baseOrgans.map((organ) => {
    const tr = table[organ.id];
    if (!tr) return organ;
    return {
      ...organ,
      name: tr.name,
      system: tr.system,
      description: tr.description,
      poetic: tr.poetic,
      size: tr.size,
      weight: tr.weight,
      location: tr.location,
      function: tr.function,
      dailyFact: tr.dailyFact,
      medical: tr.medical,
      bloodSupply: tr.bloodSupply,
      funFact: tr.funFact,
      tissue: tr.tissue,
      comparison: tr.comparison,
      conditions: tr.conditions,
      hotspots: organ.hotspots.map((hotspot) => {
        const th = tr.hotspots[hotspot.id];
        return th ? { ...hotspot, label: th.label, detail: th.detail } : hotspot;
      }),
    };
  });
}

type I18n = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  dir: "ltr" | "rtl";
  /** Translate a UI key, interpolating `{placeholders}`. */
  t: (key: keyof Dictionary, vars?: Vars) => string;
  dict: Dictionary;
  organs: Organ[];
  organById: Record<OrganId, Organ>;
};

const I18nContext = createContext<I18n | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  // SSR renders the default locale; the persisted choice is applied on mount so
  // the initial markup matches and hydration stays clean.
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      // Deferred, client-only init: SSR renders DEFAULT_LOCALE so the first
      // client render matches; the persisted choice is applied right after
      // mount. A lazy useState initializer can't do this — it runs during SSR
      // where localStorage is unavailable, which would desync hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved && isLocale(saved)) setLocaleState(saved);
    } catch {
      // Private mode / disabled storage — keep the default.
    }
  }, []);

  // Mirror the choice onto <html> so the document direction flips and assistive
  // tech announces the right language.
  useEffect(() => {
    const el = document.documentElement;
    el.lang = locale;
    el.dir = dirFor(locale);
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore persistence failures; the in-memory choice still applies.
    }
  }, []);

  const value = useMemo<I18n>(() => {
    const dict = dictionaries[locale];
    const localized = localizeOrgans(locale);
    return {
      locale,
      setLocale,
      dir: dirFor(locale),
      dict,
      t: (key, vars) => format(dict[key], vars),
      organs: localized,
      organById: Object.fromEntries(localized.map((organ) => [organ.id, organ])) as Record<
        OrganId,
        Organ
      >,
    };
  }, [locale, setLocale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18n {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within a LocaleProvider");
  return ctx;
}
