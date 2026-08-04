"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { LOCALES, LOCALE_META } from "../lib/i18n/config";
import { useI18n } from "../lib/i18n/context";

export function LanguageSwitcher() {
  const { locale, setLocale, dict } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lang-switcher" ref={ref}>
      <button
        type="button"
        className="lang-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={dict.languageChange}
        onClick={() => setOpen((value) => !value)}
      >
        <Globe size={16} />
        <span>{LOCALE_META[locale].short}</span>
        <ChevronDown size={14} />
      </button>
      {open && (
        <ul className="lang-menu" role="listbox" aria-label={dict.languageLabel}>
          {LOCALES.map((code) => (
            <li key={code}>
              <button
                type="button"
                role="option"
                aria-selected={code === locale}
                className={code === locale ? "active" : ""}
                lang={code}
                onClick={() => {
                  setLocale(code);
                  setOpen(false);
                }}
              >
                <span>{LOCALE_META[code].label}</span>
                {code === locale && <Check size={14} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
