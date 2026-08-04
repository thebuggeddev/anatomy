"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  BrainCircuit,
  ChevronDown,
  CircleHelp,
  Compass,
  FileText,
  Heart,
  LibraryBig,
  Microscope,
  NotebookPen,
  Play,
  Search,
  Share2,
  Sparkles,
  Stethoscope,
  X,
} from "lucide-react";
import { OrganViewer } from "./OrganViewer";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useI18n } from "../lib/i18n/context";
import { type Organ, type OrganId } from "../lib/anatomy-data";

type Modal = "lesson" | "quiz" | "animation" | "system" | null;

/** Renders `text` with `\n` turned into line breaks. */
function multiline(text: string) {
  return text.split("\n").map((line, index) => (
    <span key={index}>
      {index > 0 ? <br /> : null}
      {line}
    </span>
  ));
}

/**
 * Renders an organ illustration, or its accent glyph for organs that ship as a
 * 3D model without the painted asset set. Keeps every image slot filled instead
 * of leaving a broken `<img>` behind.
 */
function OrganArt({
  organ,
  asset,
  alt,
  size,
}: {
  organ: Organ;
  asset: "thumb" | "organ" | "microscopic" | "compare" | "location";
  alt: string;
  size?: number;
}) {
  if (!organ.illustrated) {
    // An empty alt means a surrounding control already names this, so the
    // glyph should be skipped rather than announced with no label.
    const labelling = alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true };
    return (
      <span className="art-fallback" style={{ "--art-accent": organ.accent } as React.CSSProperties} {...labelling}>
        {organ.icon}
      </span>
    );
  }
  return (
    <img
      key={`${organ.id}-${asset}`}
      src={`/anatomy/${organ.id}/${asset}.webp`}
      alt={alt}
      width={size}
      height={size}
      loading={asset === "thumb" ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

export function AnatomyApp() {
  const { t, dict, organs, organById } = useI18n();
  const [organId, setOrganId] = useState<OrganId>("heart");
  const [autoRotate, setAutoRotate] = useState(true);
  const [compare, setCompare] = useState(false);
  const [modal, setModal] = useState<Modal>(null);
  const [query, setQuery] = useState("");
  const [mobileLibrary, setMobileLibrary] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const prefetched = useRef(new Set<OrganId>());
  const organ = organById[organId];
  const reference = organById[organId === "heart" ? "brain" : "heart"];
  const filteredOrgans = useMemo(
    () => organs.filter((item) => `${item.name} ${item.system}`.toLowerCase().includes(query.toLowerCase())),
    [query, organs],
  );

  useEffect(() => {
    if (!contentRef.current) return;
    gsap.fromTo(contentRef.current.querySelectorAll("[data-reveal]"),
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.48, stagger: 0.035, ease: "power2.out", overwrite: true },
    );
  }, [organId]);

  const selectOrgan = (id: OrganId) => {
    if (organById[id].illustrated) {
      ["organ", "microscopic", "compare", "location"].forEach((asset) => {
        const image = new Image();
        image.src = `/anatomy/${id}/${asset}.webp`;
      });
    }
    setOrganId(id);
    setMobileLibrary(false);
    setCompare(false);
  };

  // Warms the model in the HTTP cache while the pointer is still travelling,
  // so the switch usually renders without a visible loading pass.
  const prefetchOrgan = (id: OrganId) => {
    if (id === organId || prefetched.current.has(id)) return;
    prefetched.current.add(id);
    void fetch(organById[id].model, { priority: "low" } as RequestInit).catch(() => {});
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <button className="brand" type="button" onClick={() => selectOrgan("heart")} aria-label={dict.brandHome}>
          <strong>Anatomy Atelier<sup>✦</sup></strong>
          <em>{dict.tagline}</em>
        </button>
        <nav className="main-nav" aria-label={dict.navPrimary}>
          <button className="active"><Compass size={17} /> {dict.navExplore}</button>
          <button><BrainCircuit size={17} /> {dict.navSystems}</button>
          <button onClick={() => setModal("lesson")}><BookOpen size={17} /> {dict.navLessons}</button>
          <button><LibraryBig size={17} /> {dict.navLibrary}</button>
          <button><NotebookPen size={17} /> {dict.navNotes}</button>
        </nav>
        <label className="search-box">
          <Search size={17} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={dict.searchPlaceholder} />
        </label>
        <div className="topbar-end">
          <LanguageSwitcher />
          <button className="profile" aria-label={dict.profileOpen}><span>MA</span><ChevronDown size={15} /></button>
          <button className="mobile-library-trigger" onClick={() => setMobileLibrary(true)} aria-label={dict.mobileLibraryOpen}><LibraryBig size={20} /></button>
        </div>
      </header>

      <div className="workspace">
        <aside className={`organ-library ${mobileLibrary ? "open" : ""}`}>
          <div className="panel-heading">
            <span>{dict.libraryTitle}</span>
            <button aria-label={dict.libraryClose} className="mobile-close" onClick={() => setMobileLibrary(false)}><X size={17} /></button>
            <button aria-label={dict.librarySaved}><Bookmark size={17} /></button>
          </div>
          <div className="organ-list">
            {filteredOrgans.map((item) => (
              <button
                type="button"
                key={item.id}
                className={`organ-item ${organId === item.id ? "active" : ""}`}
                onClick={() => selectOrgan(item.id)}
                onPointerEnter={() => prefetchOrgan(item.id)}
                onFocus={() => prefetchOrgan(item.id)}
                style={{ "--item-accent": item.accent } as React.CSSProperties}
              >
                <span className="organ-glyph">
                  <OrganArt organ={item} asset="thumb" alt={t("altThumb", { name: item.name })} size={47} />
                </span>
                <span><b>{item.name}</b><small>{item.system}</small></span>
                {organId === item.id && <Heart className="favorite" size={14} fill="currentColor" />}
              </button>
            ))}
          </div>
          <button className="view-all" onClick={() => setQuery("")}>{dict.viewAll} <ArrowRight size={14} /></button>
          <blockquote>
            <Sparkles size={18} />
            <p>{multiline(dict.curiosityQuote)}</p>
            <em>{dict.curiosityCta}</em>
          </blockquote>
        </aside>

        <OrganViewer
          organ={organ}
          autoRotate={autoRotate}
          onAutoRotate={setAutoRotate}
          compare={compare}
          onCompare={() => setCompare(!compare)}
        />

        <aside className="info-panel" ref={contentRef}>
          <div className="info-kicker" data-reveal><Heart size={13} fill="currentColor" /> {t("kickerThe", { name: organ.name })}</div>
          <div className="info-title-row" data-reveal>
            <div><h1>{organ.name}</h1><em>{organ.poetic}</em></div>
            <span className="specimen-stamp">
              <OrganArt organ={organ} asset="organ" alt={t("altIllustration", { name: organ.name })} size={92} />
            </span>
          </div>
          <p className="description" data-reveal>{organ.description}</p>
          <div className="rule" />
          <h2 data-reveal>{dict.keyFacts}</h2>
          <dl className="key-facts">
            <div data-reveal><dt><span>◇</span> {dict.factSize}</dt><dd>{organ.size}</dd></div>
            <div data-reveal><dt><span>♙</span> {dict.factWeight}</dt><dd>{organ.weight}</dd></div>
            <div data-reveal><dt><span>⌁</span> {dict.factDaily}</dt><dd>{organ.dailyFact}</dd></div>
            <div data-reveal><dt><span>⌖</span> {dict.factLocation}</dt><dd>{organ.location}</dd></div>
            <div data-reveal><dt><span>❋</span> {dict.factBlood}</dt><dd>{organ.bloodSupply}</dd></div>
            <div data-reveal><dt><span>◈</span> {dict.factFunction}</dt><dd>{organ.function}</dd></div>
          </dl>
          <div className="medical-note" data-reveal><Stethoscope size={16} /><p><b>{dict.medicalTitle}</b>{organ.medical}</p></div>
          <div className="fun-note" data-reveal><Sparkles size={15} /><p><b>{dict.funTitle}</b>{organ.funFact}</p></div>
          <button className="lesson-button" data-reveal onClick={() => setModal("lesson")}>{dict.viewLesson} <ArrowRight size={16} /></button>
          <div className="action-grid" data-reveal>
            <button onClick={() => setModal("animation")}><Play size={15} /> {dict.actAnimate}</button>
            <button onClick={() => setModal("quiz")}><CircleHelp size={15} /> {dict.actQuiz}</button>
            <button onClick={() => setCompare(!compare)} className={compare ? "active" : ""}><Share2 size={15} /> {dict.actCompare}</button>
          </div>
        </aside>
      </div>

      {compare && (
        <section className="compare-strip" aria-label={dict.compareAria}>
          <div className="compare-organ"><OrganArt organ={organ} asset="thumb" alt="" /><span>{dict.compareComparing}</span><strong>{organ.name}</strong><small>{organ.system}</small></div>
          <b>{dict.compareVs}</b>
          <div className="compare-organ"><OrganArt organ={reference} asset="thumb" alt="" /><span>{dict.compareReference}</span><strong>{reference.name}</strong><small>{reference.system}</small></div>
          <dl><div><dt>{dict.comparePrimaryRole}</dt><dd>{organ.function}</dd></div><div><dt>{dict.compareScale}</dt><dd>{organ.size}</dd></div></dl>
          <button onClick={() => setCompare(false)} aria-label={dict.compareClose}><X size={16} /></button>
        </section>
      )}

      <section className="learning-cards" aria-label={t("learningResources", { name: organ.name })}>
        <article className="curiosity-card">
          <span>✿</span><p>{multiline(dict.curiosityQuote)}</p><em>{dict.curiosityCta}</em>
        </article>
        <article>
          <header><div><em>{dict.cardMicroTitle}</em><h3>{organ.tissue}</h3></div><Microscope size={17} /></header>
          <div className="microscope-visual organ-card-image"><OrganArt organ={organ} asset="microscopic" alt={t("altMicro", { name: organ.name })} /></div>
          <button onClick={() => setModal("lesson")}>{dict.cardMicroCta} <ArrowRight size={14} /></button>
        </article>
        <article>
          <header><div><em>{dict.cardCompareTitle}</em><h3>{organ.comparison}</h3></div><Share2 size={17} /></header>
          <div className="comparison-visual organ-card-image"><OrganArt organ={organ} asset="compare" alt={t("altCompare", { comparison: organ.comparison })} /></div>
          <button onClick={() => setCompare(true)}>{dict.cardCompareCta} <ArrowRight size={14} /></button>
        </article>
        <article>
          <header><div><em>{dict.cardFuncTitle}</em><h3>{organ.function}</h3></div><Play size={17} /></header>
          {/* The artwork itself is the control, so the play badge inside it is
              decorative rather than a nested button. */}
          <button
            type="button"
            className="function-visual organ-card-image"
            onClick={() => setModal("animation")}
            aria-label={t("cardFuncPlayAria", { name: organ.name })}
          >
            <OrganArt organ={organ} asset="organ" alt="" />
            <i className="function-pulse" />
            <span className="play-badge"><Play size={18} fill="currentColor" /></span>
          </button>
          <button onClick={() => setModal("animation")}>{dict.cardFuncCta} <ArrowRight size={14} /></button>
        </article>
        <article>
          <header><div><em>{dict.cardClinicalTitle}</em><h3>{dict.cardClinicalHeading}</h3></div><FileText size={17} /></header>
          <ul>{organ.conditions.map((condition) => <li key={condition}>{condition}</li>)}</ul>
          <button onClick={() => setModal("lesson")}>{dict.cardClinicalCta} <ArrowRight size={14} /></button>
        </article>
        <article className="system-card">
          <header><div><em>{dict.cardSystemTitle}</em><h3>{organ.system}</h3></div><BrainCircuit size={17} /></header>
          <button
            type="button"
            className="system-visual organ-card-image"
            onClick={() => setModal("system")}
            aria-label={t("cardSystemAria", { name: organ.name })}
          >
            <OrganArt organ={organ} asset="location" alt="" />
          </button>
          <button onClick={() => setModal("system")}>{dict.cardSystemCta} <ArrowRight size={14} /></button>
        </article>
      </section>

      {modal && <LearningModal type={modal} organ={organ} onClose={() => setModal(null)} />}
      {mobileLibrary && <button className="drawer-backdrop" aria-label={dict.libraryClose} onClick={() => setMobileLibrary(false)} />}
    </main>
  );
}

const MODAL_ICON: Record<Exclude<Modal, null>, string> = {
  quiz: "?",
  animation: "▶",
  system: "⌖",
  lesson: "✦",
};

function LearningModal({ type, organ, onClose }: { type: Exclude<Modal, null>; organ: Organ; onClose: () => void }) {
  const { t, dict } = useI18n();
  const name = organ.name;
  const title =
    type === "quiz" ? t("modalQuizTitle", { name })
    : type === "animation" ? t("modalAnimationTitle", { name })
    : type === "system" ? t("modalSystemTitle", { name })
    : t("modalLessonTitle", { name });
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className={`learning-modal ${type === "system" ? "wide" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label={dict.modalClose}><X size={18} /></button>
        <span className="modal-icon">{MODAL_ICON[type]}</span>
        <em>{dict.modalGuided}</em>
        <h2 id="modal-title">{title}</h2>
        {type === "quiz" ? (
          <div className="quiz-options">
            <p>{t("quizQuestion", { name })}</p>
            <button onClick={onClose}>{dict.quizOpt1}</button>
            <button onClick={onClose}>{dict.quizOpt2}</button>
            <button onClick={onClose}>{dict.quizOpt3}</button>
          </div>
        ) : type === "system" ? (
          <>
            <p>{t("systemIntro", { location: organ.location, name })}</p>
            {/* Shown whole rather than cropped into the circular demo — the
                point of this view is the figure and its vessels. */}
            <figure className="modal-figure">
              <OrganArt organ={organ} asset="location" alt={t("altInPlace", { name, system: organ.system })} />
            </figure>
            <dl className="modal-facts">
              <div><dt>{dict.modalSystemLabel}</dt><dd>{organ.system}</dd></div>
              <div><dt>{dict.modalPrimaryRole}</dt><dd>{organ.function}</dd></div>
              <div><dt>{dict.modalBlood}</dt><dd>{organ.bloodSupply}</dd></div>
            </dl>
            <button className="lesson-button" onClick={onClose}>{dict.continueExploring} <ArrowRight size={16} /></button>
          </>
        ) : (
          <>
            <p>{dict.lessonBody}</p>
            <div className={`modal-demo ${type === "animation" ? "moving" : ""}`}><OrganArt organ={organ} asset="organ" alt={t("altPlain", { name })} /></div>
            <button className="lesson-button" onClick={onClose}>{dict.continueExploring} <ArrowRight size={16} /></button>
          </>
        )}
      </section>
    </div>
  );
}
