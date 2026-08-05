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
import { organById, organs, type Organ, type OrganId } from "../lib/anatomy-data";
import { localizeOrgan } from "../lib/anatomy-ru";
import { quizBank } from "../lib/content/questions";
import { bodySystems, systemById, systemForOrgan } from "../lib/content/systems";
import { lessons, type BilingualLesson } from "../lib/content/lessons";
import { histology } from "../lib/content/histology";
import { fmt, useLanguage, useT } from "../lib/i18n";

type Modal = "lesson" | "quiz" | "system" | "systems" | "compare" | null;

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
  const { lang, setLang } = useLanguage();
  const t = useT();
  const [organId, setOrganId] = useState<OrganId>("heart");
  const [autoRotate, setAutoRotate] = useState(true);
  const [compare, setCompare] = useState(false);
  const [animate, setAnimate] = useState(false);
  const [modal, setModal] = useState<Modal>(null);
  const [query, setQuery] = useState("");
  const [mobileLibrary, setMobileLibrary] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const prefetched = useRef(new Set<OrganId>());
  const organ = useMemo(() => localizeOrgan(organById[organId], lang), [organId, lang]);
  const reference = useMemo(
    () => localizeOrgan(organById[organId === "heart" ? "brain" : "heart"], lang),
    [organId, lang],
  );
  const localizedOrgans = useMemo(() => organs.map((item) => localizeOrgan(item, lang)), [lang]);
  const filteredOrgans = useMemo(
    () =>
      localizedOrgans.filter((item) =>
        [
          item.name,
          item.system,
          item.description,
          item.function,
          item.tissue,
          item.conditions.join(" "),
          item.hotspots.map((hotspot) => `${hotspot.label} ${hotspot.detail}`).join(" "),
        ]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [localizedOrgans, query],
  );
  // Russian templates that need the genitive case ("Внутри сердца"); English
  // templates just use the lower-cased nominative.
  const nameLower = organ.name.toLowerCase();
  const genRef = lang === "ru" ? (organ.genitive ?? nameLower) : nameLower;

  useEffect(() => {
    if (!contentRef.current) return;
    gsap.fromTo(contentRef.current.querySelectorAll("[data-reveal]"),
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.48, stagger: 0.035, ease: "power2.out", overwrite: true },
    );
  }, [organId, lang]);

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
    setAnimate(false);
    setModal(null);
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
        <button className="brand" type="button" onClick={() => selectOrgan("heart")} aria-label={t.homeAria}>
          <strong>Anatomy Atelier<sup>✦</sup></strong>
          <em>{t.tagline}</em>
        </button>
        <nav className="main-nav" aria-label="Primary navigation">
          <button className="active"><Compass size={17} /> {t.navExplore}</button>
          <button onClick={() => setModal("systems")}><BrainCircuit size={17} /> {t.navSystems}</button>
          <button onClick={() => setModal("lesson")}><BookOpen size={17} /> {t.navLessons}</button>
          <button><LibraryBig size={17} /> {t.navLibrary}</button>
          <button><NotebookPen size={17} /> {t.navNotes}</button>
        </nav>
        <label className="search-box">
          <Search size={17} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.searchPlaceholder} />
        </label>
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
        <button className="profile" aria-label={t.profileAria}><span>MA</span><ChevronDown size={15} /></button>
        <button className="mobile-library-trigger" onClick={() => setMobileLibrary(true)} aria-label={t.libraryOpenAria}><LibraryBig size={20} /></button>
      </header>

      <div className="workspace">
        <aside className={`organ-library ${mobileLibrary ? "open" : ""}`}>
          <div className="panel-heading">
            <span>{t.libraryTitle}</span>
            <button aria-label={t.libraryCloseAria} className="mobile-close" onClick={() => setMobileLibrary(false)}><X size={17} /></button>
            <button aria-label={t.savedAria}><Bookmark size={17} /></button>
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
                  <OrganArt organ={item} asset="thumb" alt={fmt(t.thumbAlt, { name: item.name })} size={47} />
                </span>
                <span><b>{item.name}</b><small>{item.system}</small></span>
                {organId === item.id && <Heart className="favorite" size={14} fill="currentColor" />}
              </button>
            ))}
          </div>
          <button className="view-all" onClick={() => setQuery("")}>{t.viewAll} <ArrowRight size={14} /></button>
          <blockquote>
            <Sparkles size={18} />
            <p>{t.quote1}<br />{t.quote2}</p>
            <em>{t.keepExploring}</em>
          </blockquote>
        </aside>

        <OrganViewer
          organ={organ}
          autoRotate={autoRotate}
          onAutoRotate={setAutoRotate}
          compare={compare}
          onCompare={() => setCompare(!compare)}
          animate={animate}
          onAnimateChange={setAnimate}
        />

        <aside className="info-panel" ref={contentRef}>
          <div className="info-kicker" data-reveal><Heart size={13} fill="currentColor" /> {fmt(t.kicker, { name: organ.name })}</div>
          <div className="info-title-row" data-reveal>
            <div><h1>{organ.name}</h1><em>{organ.poetic}</em></div>
            <span className="specimen-stamp">
              <OrganArt organ={organ} asset="organ" alt={fmt(t.organAlt, { name: organ.name })} size={92} />
            </span>
          </div>
          <p className="description" data-reveal>{organ.description}</p>
          <div className="rule" />
          <h2 data-reveal>{t.keyFacts}</h2>
          <dl className="key-facts">
            <div data-reveal><dt><span>◇</span> {t.factSize}</dt><dd>{organ.size}</dd></div>
            <div data-reveal><dt><span>♙</span> {t.factWeight}</dt><dd>{organ.weight}</dd></div>
            <div data-reveal><dt><span>⌁</span> {t.factDaily}</dt><dd>{organ.dailyFact}</dd></div>
            <div data-reveal><dt><span>⌖</span> {t.factLocation}</dt><dd>{organ.location}</dd></div>
            <div data-reveal><dt><span>❋</span> {t.factBlood}</dt><dd>{organ.bloodSupply}</dd></div>
            <div data-reveal><dt><span>◈</span> {t.factFunction}</dt><dd>{organ.function}</dd></div>
          </dl>
          <div className="medical-note" data-reveal><Stethoscope size={16} /><p><b>{t.medical}</b>{organ.medical}</p></div>
          <div className="fun-note" data-reveal><Sparkles size={15} /><p><b>{t.didYouKnow}</b>{organ.funFact}</p></div>
          <button className="lesson-button" data-reveal onClick={() => setModal("lesson")}>{t.viewLesson} <ArrowRight size={16} /></button>
          <div className="action-grid" data-reveal>
            <button onClick={() => setAnimate(!animate)} className={animate ? "active" : ""}><Play size={15} /> {t.animate}</button>
            <button onClick={() => setModal("quiz")}><CircleHelp size={15} /> {t.quiz}</button>
            <button onClick={() => setCompare(!compare)} className={compare ? "active" : ""}><Share2 size={15} /> {t.compare}</button>
          </div>
        </aside>
      </div>

      {compare && (
        <section className="compare-strip" aria-label="Organ comparison">
          <div className="compare-organ"><OrganArt organ={organ} asset="thumb" alt="" /><span>{t.comparing}</span><strong>{organ.name}</strong><small>{organ.system}</small></div>
          <b>vs.</b>
          <div className="compare-organ"><OrganArt organ={reference} asset="thumb" alt="" /><span>{t.reference}</span><strong>{reference.name}</strong><small>{reference.system}</small></div>
          <dl><div><dt>{t.primaryRole}</dt><dd>{organ.function}</dd></div><div><dt>{t.scale}</dt><dd>{organ.size}</dd></div></dl>
          <button className="compare-full" onClick={() => setModal("compare")}>{t.compareFull} <ArrowRight size={14} /></button>
          <button onClick={() => setCompare(false)} aria-label={t.closeCompareAria}><X size={16} /></button>
        </section>
      )}

      <section className="learning-cards" aria-label={`${organ.name} learning resources`}>
        <article className="curiosity-card">
          <span>✿</span><p>{t.quote1}<br />{t.quote2}</p><em>{t.keepExploring}</em>
        </article>
        <article>
          <header><div><em>{t.microView}</em><h3>{organ.tissue}</h3></div><Microscope size={17} /></header>
          <div className="microscope-visual organ-card-image"><OrganArt organ={organ} asset="microscopic" alt={fmt(t.microAlt, { name: organ.name })} /></div>
          <button onClick={() => setModal("lesson")}>{t.exploreTissue} <ArrowRight size={14} /></button>
        </article>
        <article>
          <header><div><em>{t.compareOrgans}</em><h3>{organ.comparison}</h3></div><Share2 size={17} /></header>
          <div className="comparison-visual organ-card-image"><OrganArt organ={organ} asset="compare" alt={fmt(t.compareAlt, { comparison: organ.comparison })} /></div>
          <button onClick={() => setModal("compare")}>{t.openComparison} <ArrowRight size={14} /></button>
        </article>
        <article>
          <header><div><em>{t.functionAnimation}</em><h3>{organ.function}</h3></div><Play size={17} /></header>
          {/* The artwork itself is the control, so the play badge inside it is
              decorative rather than a nested button. */}
          <button
            type="button"
            className="function-visual organ-card-image"
            onClick={() => setAnimate(true)}
            aria-label={fmt(t.playAria, { name: nameLower, genitive: genRef })}
          >
            <OrganArt organ={organ} asset="organ" alt="" />
            <i className="function-pulse" />
            <span className="play-badge"><Play size={18} fill="currentColor" /></span>
          </button>
          <button onClick={() => setAnimate(true)}>{t.playAnimation} <ArrowRight size={14} /></button>
        </article>
        <article>
          <header><div><em>{t.clinicalNotes}</em><h3>{t.commonConditions}</h3></div><FileText size={17} /></header>
          <ul>{organ.conditions.map((condition) => <li key={condition}>{condition}</li>)}</ul>
          <button onClick={() => setModal("lesson")}>{t.seeAll} <ArrowRight size={14} /></button>
        </article>
        <article className="system-card">
          <header><div><em>{t.whereItWorks}</em><h3>{organ.system}</h3></div><BrainCircuit size={17} /></header>
          <button
            type="button"
            className="system-visual organ-card-image"
            onClick={() => setModal("system")}
            aria-label={fmt(t.systemAria, { name: nameLower, genitive: genRef })}
          >
            <OrganArt organ={organ} asset="location" alt="" />
          </button>
          <button onClick={() => setModal("system")}>{t.seeSystem} <ArrowRight size={14} /></button>
        </article>
      </section>

      <footer className="site-footer">
        <p><strong>Anatomy Atelier</strong> — {t.tagline.toLowerCase()}.</p>
        <p>{t.disclaimerText}</p>
      </footer>

      {modal && (
        <LearningModal
          key={`${modal}-${organ.id}`}
          type={modal}
          organ={organ}
          reference={reference}
          onClose={() => setModal(null)}
          onSelectOrgan={selectOrgan}
        />
      )}
      {mobileLibrary && <button className="drawer-backdrop" aria-label={t.libraryCloseAria} onClick={() => setMobileLibrary(false)} />}
    </main>
  );
}

const MODAL_ICON: Record<Exclude<Modal, null>, string> = {
  quiz: "?",
  system: "⌖",
  systems: "❖",
  compare: "⇄",
  lesson: "✦",
};

function LearningModal({
  type,
  organ,
  reference,
  onClose,
  onSelectOrgan,
}: {
  type: Exclude<Modal, null>;
  organ: Organ;
  reference: Organ;
  onClose: () => void;
  onSelectOrgan: (id: OrganId) => void;
}) {
  const { lang } = useLanguage();
  const t = useT();
  const organName = organ.name;
  const nameLower = organName.toLowerCase();
  const genRef = lang === "ru" ? (organ.genitive ?? nameLower) : nameLower;
  const title =
    type === "quiz" ? fmt(t.quizTitle, { name: organName })
    : type === "system" ? fmt(t.systemTitle, { name: organName })
    : type === "systems" ? t.systemsModalTitle
    : type === "compare" ? t.compareModalTitle
    : fmt(t.lessonTitle, { name: nameLower, genitive: genRef });
  const wide = type === "system" || type === "systems" || type === "compare";
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className={`learning-modal ${wide ? "wide" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label={t.closeAria}><X size={18} /></button>
        <span className="modal-icon">{MODAL_ICON[type]}</span>
        <em>{t.guidedDiscovery}</em>
        <h2 id="modal-title">{title}</h2>
        {type === "quiz" ? (
          <QuizFlow organ={organ} onClose={onClose} />
        ) : type === "systems" ? (
          <SystemsView currentOrganId={organ.id} onSelectOrgan={onSelectOrgan} />
        ) : type === "compare" ? (
          <CompareTable organ={organ} reference={reference} />
        ) : type === "system" ? (
          <>
            <p>{fmt(t.systemPrompt, { location: organ.location, name: nameLower, genitive: genRef })}</p>
            {/* Shown whole rather than cropped into the circular demo — the
                point of this view is the figure and its vessels. */}
            <figure className="modal-figure">
              <OrganArt organ={organ} asset="location" alt={fmt(t.locationAlt, { name: organName, system: organ.system.toLowerCase() })} />
            </figure>
            <dl className="modal-facts">
              <div><dt>{t.system}</dt><dd>{organ.system}</dd></div>
              <div><dt>{t.primaryRole}</dt><dd>{organ.function}</dd></div>
              <div><dt>{t.factBlood}</dt><dd>{organ.bloodSupply}</dd></div>
            </dl>
            <button className="lesson-button" onClick={onClose}>{t.continueExploring} <ArrowRight size={16} /></button>
          </>
        ) : (
          <LessonContent lesson={lessons[organ.id][lang]} histology={histology[organ.id][lang]} />
        )}
      </section>
    </div>
  );
}

/* ---------------------------------------------------------------- quiz */

export function QuizFlow({ organ, onClose }: { organ: Organ; onClose: () => void }) {
  const { lang } = useLanguage();
  const t = useT();
  const questions = quizBank[organ.id].map((question) => question[lang]);
  const total = questions.length;
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  /** Every answer as it was given: [picked index, correct index]. */
  const [answers, setAnswers] = useState<{ picked: number; correct: number }[]>([]);

  if (finished) {
    const ratio = score / total;
    const message = ratio >= 0.8 ? t.quizMsgExcellent : ratio >= 0.6 ? t.quizMsgGood : t.quizMsgPractice;
    const mistakes = answers
      .map((answer, answerIndex) => ({ answer, index: answerIndex }))
      .filter(({ answer }) => answer.picked !== answer.correct);
    return (
      <div className="quiz-flow quiz-results">
        <p className="quiz-result-score">{fmt(t.quizScore, { score: String(score), total: String(total) })}</p>
        <p className="quiz-result-message">{message}</p>
        <div className="quiz-review">
          <h3>{t.quizReview}</h3>
          {mistakes.length === 0 ? (
            <p className="quiz-review-empty">{t.quizNoMistakes}</p>
          ) : (
            mistakes.map(({ answer, index: answerIndex }) => {
              const question = questions[answerIndex];
              return (
                <div className="quiz-review-item" key={answerIndex}>
                  <p>{question.prompt}</p>
                  <div className="bad">{t.quizYourAnswer}: {question.options[answer.picked]}</div>
                  <div className="good">{t.quizCorrectAnswer}: {question.options[answer.correct]}</div>
                </div>
              );
            })
          )}
        </div>
        <div className="quiz-actions">
          <button
            className="lesson-button"
            onClick={() => {
              setIndex(0);
              setPicked(null);
              setScore(0);
              setFinished(false);
              setAnswers([]);
            }}
          >
            {t.quizTryAgain} <ArrowRight size={16} />
          </button>
          <button onClick={onClose}>{t.quizBackToExploring}</button>
        </div>
      </div>
    );
  }

  const question = questions[Math.min(index, total - 1)];
  const answered = picked !== null;

  return (
    <div className="quiz-flow">
      <p className="quiz-progress" aria-live="polite">
        {fmt(t.quizQuestionCount, { current: String(index + 1), total: String(total) })}
        <span>{t.quizResults}: {score}/{total}</span>
      </p>
      <p className="quiz-prompt">{question.prompt}</p>
      <div className="quiz-options" role="group" aria-label={question.prompt}>
        {question.options.map((option, optionIndex) => {
          const isCorrect = optionIndex === question.correct;
          const isPicked = optionIndex === picked;
          let className = "quiz-option";
          if (answered) {
            if (isCorrect) className += " correct";
            else if (isPicked) className += " incorrect";
            else className += " dimmed";
          }
          return (
            <button
              key={optionIndex}
              type="button"
              className={className}
              disabled={answered}
              onClick={() => {
                if (answered) return;
                setPicked(optionIndex);
                setAnswers((current) => [...current, { picked: optionIndex, correct: question.correct }]);
                if (isCorrect) setScore((current) => current + 1);
              }}
            >
              <i>{String.fromCharCode(65 + optionIndex)}</i>
              <span>{option}</span>
              {answered && isCorrect && <b className="quiz-mark">✓</b>}
              {answered && isPicked && !isCorrect && <b className="quiz-mark">✗</b>}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className={`quiz-feedback ${picked === question.correct ? "good" : "bad"}`} role="status">
          <b>{picked === question.correct ? t.quizCorrect : t.quizIncorrect}</b>
          <p><em>{t.quizWhy}:</em> {question.explanation}</p>
        </div>
      )}
      {answered && (
        <button
          className="lesson-button quiz-next"
          onClick={() => {
            if (index + 1 < total) {
              setIndex(index + 1);
              setPicked(null);
            } else {
              setFinished(true);
            }
          }}
        >
          {index + 1 < total ? t.quizNext : t.quizResults} <ArrowRight size={16} />
        </button>
      )}
    </div>
  );
}

/* -------------------------------------------------------------- systems */

export function SystemsView({ currentOrganId, onSelectOrgan }: { currentOrganId: OrganId; onSelectOrgan: (id: OrganId) => void }) {
  const { lang } = useLanguage();
  const t = useT();
  const [selectedId, setSelectedId] = useState<string>(systemForOrgan[currentOrganId]);
  const selected = systemById[selectedId];
  const localized = selected[lang];

  return (
    <div className="systems-view">
      <p className="systems-intro">{t.systemsIntro}</p>
      <div className="systems-layout">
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
                <span>{item.name}</span>
                <small>{system.organIds.length} {t.systemsModels.toLowerCase()}</small>
              </button>
            );
          })}
        </div>
        <div className="systems-detail" role="tabpanel">
          <h3>{localized.name}</h3>
          <p>{localized.description}</p>
          {selected.organIds.length > 0 ? (
            <>
              <h4>{t.systemsModels}</h4>
              <div className="systems-organs">
                {selected.organIds.map((id) => {
                  const item = localizeOrgan(organById[id], lang);
                  return (
                    <button key={id} type="button" onClick={() => onSelectOrgan(id)}>
                      <OrganArt organ={item} asset="thumb" alt="" />
                      <span><b>{item.name}</b><small>{item.poetic}</small></span>
                      <ArrowRight size={14} />
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <p className="systems-coming"><Sparkles size={15} /> {t.systemsNoModels}</p>
          )}
        </div>
      </div>
      <button className="lesson-button" onClick={() => setSelectedId(systemForOrgan[currentOrganId])}>
        {t.systemsAllSystems} <ArrowRight size={16} />
      </button>
    </div>
  );
}

/* ------------------------------------------------------------ comparison */

export function CompareTable({ organ, reference }: { organ: Organ; reference: Organ }) {
  const t = useT();
  const rows: [string, string, string][] = [
    [t.primaryRole, organ.function, reference.function],
    [t.factSize, organ.size, reference.size],
    [t.factWeight, organ.weight, reference.weight],
    [t.factLocation, organ.location, reference.location],
    [t.factBlood, organ.bloodSupply, reference.bloodSupply],
    [t.commonConditions, organ.conditions.slice(0, 4).join(", "), reference.conditions.slice(0, 4).join(", ")],
  ];
  return (
    <div className="compare-table-wrap">
      <table className="compare-table">
        <thead>
          <tr>
            <th scope="col">{t.compareProperty}</th>
            <th scope="col">{t.compareOrgan}: {organ.name}</th>
            <th scope="col">{t.compareReference}: {reference.name}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([property, left, right]) => (
            <tr key={property}>
              <th scope="row">{property}</th>
              <td>{left}</td>
              <td>{right}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------------------------------------------------------- lesson */

export function LessonContent({
  lesson,
  histology,
}: {
  lesson: BilingualLesson["en"];
  histology: { name: string; detail: string }[];
}) {
  const t = useT();
  return (
    <div className="lesson-body">
      <div className="lesson-block">
        <h3>{t.lessonObjectives}</h3>
        <ul>
          {lesson.objectives.map((objective) => (
            <li key={objective}>{objective}</li>
          ))}
        </ul>
      </div>
      <div className="lesson-block">
        <h3>{t.lessonStructure}</h3>
        <p>{lesson.structure}</p>
      </div>
      <div className="lesson-block">
        <h3>{t.lessonFunctionTitle}</h3>
        <p>{lesson.function}</p>
      </div>
      <div className="lesson-block">
        <h3>{t.lessonHistology}</h3>
        <ul className="histology-list">
          {histology.map((layer) => (
            <li key={layer.name}>
              <b>{layer.name}</b>
              <span>{layer.detail}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="lesson-block">
        <h3>{t.lessonClinicalTitle}</h3>
        <ul>
          {lesson.clinical.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
      <div className="lesson-block lesson-sources">
        <h3>{t.lessonSources}</h3>
        <ul>
          {lesson.sources.map((source) => (
            <li key={source}>{source}</li>
          ))}
        </ul>
        <em className="lesson-not-medical">{t.lessonNotMedical}</em>
      </div>
    </div>
  );
}
