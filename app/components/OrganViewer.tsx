"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Box,
  CircleDashed,
  Layers3,
  Maximize2,
  Play,
  RotateCcw,
  ScanLine,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import type { Hotspot, Organ } from "../lib/anatomy-data";
import type { AnatomyViewer } from "../lib/three/viewer";
import { functionAnimations } from "../lib/content/animations";
import { fmt, useLanguage, useT } from "../lib/i18n";

type Props = {
  organ: Organ;
  autoRotate: boolean;
  onAutoRotate: (enabled: boolean) => void;
  compare: boolean;
  onCompare: () => void;
  animate: boolean;
  onAnimateChange: (enabled: boolean) => void;
};

export function OrganViewer({ organ, autoRotate, onAutoRotate, compare, onCompare, animate, onAnimateChange }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<AnatomyViewer | null>(null);
  const organRef = useRef(organ);
  const autoRotateRef = useRef(autoRotate);
  const animateRef = useRef(animate);
  const { lang } = useLanguage();
  const t = useT();
  const tRef = useRef(t);
  const [selected, setSelected] = useState<Hotspot | null>(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [slowLoad, setSlowLoad] = useState(false);
  const [activeTool, setActiveTool] = useState<string | null>(null);

  // A typical organ is ready well inside a second — flashing a loading panel for
  // that reads as jank. It only appears if the fetch is genuinely slow; the flag
  // is cleared by onLoading when the next load starts.
  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => setSlowLoad(true), 900);
    return () => window.clearTimeout(timer);
  }, [loading]);

  useEffect(() => {
    organRef.current = organ;
  }, [organ]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    animateRef.current = animate;
  }, [animate]);

  useEffect(() => {
    tRef.current = t;
  }, [t]);

  useEffect(() => {
    let cancelled = false;
    let viewer: AnatomyViewer | null = null;

    void import("../lib/three/viewer").then(({ AnatomyViewer: Viewer }) => {
      if (cancelled || !mountRef.current) return;
      viewer = new Viewer(mountRef.current, {
        onSelect: setSelected,
        onLoading: (isLoading, value) => {
          setLoading(isLoading);
          setProgress(value);
          if (isLoading) setSlowLoad(false);
        },
      });
      viewerRef.current = viewer;
      viewer.setAutoRotate(autoRotateRef.current);
      const current = organRef.current;
      viewer.setAriaLabel(fmt(tRef.current.viewerAria, { name: current.name }));
      viewer.setOrgan(current.model, current.hotspots, current.accent, current.id).catch(() => {
        setLoading(false);
        setProgress(0);
      });
      viewer.setFunctionAnimation(animateRef.current);
    });

    return () => {
      cancelled = true;
      viewerRef.current = null;
      viewer?.dispose();
    };
  }, []);

  // Switch organs by reloading the model; re-language without reloading when
  // only the hotspot labels changed (same model URL).
  const lastModel = useRef<string | null>(null);
  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    if (lastModel.current !== organ.model) {
      lastModel.current = organ.model;
      viewer.setOrgan(organ.model, organ.hotspots, organ.accent, organ.id).catch(() => {
        setLoading(false);
        setProgress(0);
      });
    } else {
      viewer.updateHotspots(organ.hotspots);
    }
    viewer.setAriaLabel(fmt(t.viewerAria, { name: organ.name }));
  }, [organ, t]);

  useEffect(() => viewerRef.current?.setAutoRotate(autoRotate), [autoRotate]);
  useEffect(() => viewerRef.current?.setFunctionAnimation(animate), [animate]);

  // The viewer drives the callout's position directly, so a spinning model
  // never costs a React render.
  const calloutRef = useCallback((node: HTMLDivElement | null) => {
    viewerRef.current?.attachCallout(node);
  }, []);

  const handleTool = (tool: string) => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    if (tool === "rotate") onAutoRotate(!autoRotate);
    if (tool === "zoom") viewer.zoom(-1);
    if (tool === "isolate") setActiveTool(viewer.toggleIsolate() ? tool : null);
    if (tool === "section") setActiveTool(viewer.toggleCrossSection() ? tool : null);
    if (tool === "layers") setActiveTool(viewer.toggleLayers() ? tool : null);
    if (tool === "compare") onCompare();
    if (tool === "reset") {
      viewer.reset();
      setActiveTool(null);
    }
  };

  const tools = [
    { id: "rotate", label: t.toolRotate, icon: RotateCcw },
    { id: "zoom", label: t.toolZoom, icon: Search },
    { id: "isolate", label: t.toolIsolate, icon: CircleDashed },
    { id: "section", label: t.toolSection, icon: ScanLine },
    { id: "layers", label: t.toolLayers, icon: Layers3 },
    { id: "compare", label: t.toolCompare, icon: Box },
    { id: "reset", label: t.toolReset, icon: RotateCcw },
  ];

  return (
    <section className="viewer-shell" aria-label={fmt(t.viewerAria, { name: organ.name })}>
      <div className="viewer-glow" style={{ "--organ-accent": organ.accent } as React.CSSProperties} />
      <div ref={mountRef} className="three-mount" />

      <div className="viewer-tools" aria-label="3D viewer tools">
        {tools.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className={`tool-button ${(activeTool === id || (id === "compare" && compare)) ? "active" : ""}`}
            onClick={() => handleTool(id)}
            aria-pressed={activeTool === id || (id === "compare" && compare)}
            title={label}
          >
            <Icon size={19} strokeWidth={1.65} />
            <span>{label}</span>
          </button>
        ))}
      </div>

      <aside className="tip-note" aria-label="Viewer instructions">
        <span><Sparkles size={15} /> Tip</span>
        <p>{t.tip1}<br />{t.tip2}<br />{t.tip3}</p>
      </aside>

      {animate && (
        <div className="function-chip" role="status">
          <span><Play size={13} fill="currentColor" /> {functionAnimations[organ.id][lang].label}</span>
          <small>{functionAnimations[organ.id][lang].desc}</small>
          <button type="button" onClick={() => onAnimateChange(false)} aria-label={t.closeAria}>
            <X size={14} />
          </button>
        </div>
      )}

      {selected && (
        <div className="hotspot-callout" ref={calloutRef} data-side="right">
          <div className="callout-body" style={{ "--hotspot-color": selected.color } as React.CSSProperties}>
            <button className="callout-close" type="button" onClick={() => viewerRef.current?.clearSelection()} aria-label={t.closeAria}>
              <X size={13} />
            </button>
            <b>{selected.label}</b>
            <small>{selected.detail}</small>
          </div>
        </div>
      )}

      {/* Screen-reader equivalent of the dots, which live in the canvas. */}
      <ul className="hotspot-index">
        {organ.hotspots.map((hotspot) => (
          <li key={hotspot.id}>{hotspot.label}: {hotspot.detail}</li>
        ))}
      </ul>

      {loading && slowLoad && (
        <div className="model-loader" role="status" aria-live="polite">
          <div className="loader-orbit"><Maximize2 size={20} /></div>
          <strong>{fmt(t.preparing, { name: organ.name.toLowerCase(), genitive: organ.genitive ?? organ.name.toLowerCase() })}</strong>
          <span>{Math.max(8, Math.round(progress * 100))}%</span>
        </div>
      )}

      <button className="auto-rotate" type="button" onClick={() => onAutoRotate(!autoRotate)} aria-pressed={autoRotate}>
        <RotateCcw size={14} /> {t.autoRotate}
        <span className={`switch ${autoRotate ? "on" : ""}`}><i /></span>
      </button>

      <div className="view-caption">
        <span>{t.caption}</span>
        <strong>{organ.scientificName}</strong>
      </div>
    </section>
  );
}
