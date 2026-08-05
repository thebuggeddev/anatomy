"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  ChevronDown,
  Compass,
  LibraryBig,
  NotebookPen,
  Sparkles,
} from "lucide-react";
import { organById } from "../lib/anatomy-data";
import { localizeOrgan } from "../lib/anatomy-ru";
import { bodySystems, systemById } from "../lib/content/systems";
import { BodyFigure, SYSTEM_COLORS } from "./BodyFigure";
import { useLanguage, useT } from "../lib/i18n";

/** Full-page overview of the twelve body systems with an interactive figure. */
export function SystemsPage() {
  const { lang, setLang } = useLanguage();
  const t = useT();
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string>("cardiovascular");
  const selected = systemById[selectedId];
  const localized = selected[lang];

  const openOrgan = (id: string) => {
    router.push(`/?organ=${id}`);
  };

  return (
    <main className="systems-page">
      <header className="topbar topbar-slim">
        <Link className="brand" href="/" aria-label={t.homeAria}>
          <strong>Anatomy Atelier<sup>✦</sup></strong>
          <em>{t.tagline}</em>
        </Link>
        <nav className="main-nav" aria-label="Primary navigation">
          <Link href="/"><Compass size={17} /> {t.navExplore}</Link>
          <Link href="/systems" className="active"><BrainCircuit size={17} /> {t.navSystems}</Link>
          <Link href="/?modal=lesson"><BookOpen size={17} /> {t.navLessons}</Link>
          <Link href="/?modal=profile"><LibraryBig size={17} /> {t.navLibrary}</Link>
          <Link href="/?modal=notes"><NotebookPen size={17} /> {t.navNotes}</Link>
        </nav>
        <div className="lang-switch" role="group" aria-label={t.langSwitcherAria}>
          <button
            type="button"
            className={lang === "en" ? "active" : ""}
            onClick={() => setLang("en")}
            aria-pressed={lang === "en"}
            title={t.langEn}
          >
            EN
          </button>
          <button
            type="button"
            className={lang === "ru" ? "active" : ""}
            onClick={() => setLang("ru")}
            aria-pressed={lang === "ru"}
            title={t.langRu}
          >
            RU
          </button>
        </div>
        <Link className="profile" href="/?modal=profile" aria-label={t.profileAria}>
          <span>MA</span><ChevronDown size={15} />
        </Link>
      </header>

      <div className="systems-hero">
        <h1>{t.systemsPageTitle}</h1>
        <p>{t.bodyOverviewIntro}</p>
      </div>

      <div className="systems-layout">
        <aside className="systems-panel" aria-label={t.systemsSelect}>
          <h2>{t.systemsSelect}</h2>
          <div className="systems-list" role="tablist" aria-label={t.systemsSelect}>
            {bodySystems.map((system) => {
              const item = system[lang];
              return (
                <button
                  key={system.id}
                  type="button"
                  role="tab"
                  aria-selected={system.id === selectedId}
                  className={`system-item ${system.id === selectedId ? "active" : ""}`}
                  onClick={() => setSelectedId(system.id)}
                >
                  <i className="system-dot" style={{ background: SYSTEM_COLORS[system.id] }} />
                  <span>{item.name}</span>
                  <small>{system.organIds.length}</small>
                </button>
              );
            })}
          </div>
        </aside>

        <section className="figure-panel" aria-label={t.bodyOverviewTitle}>
          <BodyFigure selectedSystem={selectedId} onSelectOrgan={openOrgan} />
          <p className="figure-hint"><Sparkles size={14} /> {t.figureLegend}</p>
          <div className="legend" aria-label={t.systemsSelect}>
            {bodySystems.map((system) => (
              <button
                key={system.id}
                type="button"
                className={`legend-chip ${system.id === selectedId ? "active" : ""}`}
                onClick={() => setSelectedId(system.id)}
                title={system[lang].name}
              >
                <i style={{ background: SYSTEM_COLORS[system.id] }} />
                <span>{system[lang].name}</span>
              </button>
            ))}
          </div>
        </section>

        <aside className="system-detail-panel">
          <h2>{t.systemsDetail}</h2>
          <div className="detail-card" key={selectedId}>
            <h3>{localized.name}</h3>
            <p>{localized.description}</p>
            <h4>{t.systemsModels}</h4>
            <div className="organ-chips">
              {selected.organIds.map((id) => {
                const item = localizeOrgan(organById[id], lang);
                return (
                  <button key={id} type="button" className="organ-chip" onClick={() => openOrgan(id)}>
                    <span className="organ-chip-thumb">
                      {item.icon}
                    </span>
                    <span>{item.name}</span>
                    <ArrowRight size={13} />
                  </button>
                );
              })}
            </div>
          </div>
          <Link className="lesson-button" href="/">
            {t.backToExplore} <ArrowRight size={16} />
          </Link>
        </aside>
      </div>

      <p className="systems-note"><Sparkles size={15} /> {t.howSystemsWork}</p>
    </main>
  );
}
