"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Box,
  CircleDashed,
  Grid2x2,
  Layers3,
  Maximize2,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import type { Hotspot, Organ } from "../lib/anatomy-data";
import type { AnatomyViewer, SectionAxis } from "../lib/three/viewer";
import { SectionControls } from "./SectionControls";

const SECTION_DEFAULTS = { axis: "free" as SectionAxis, depth: 0, flipped: false, showPlane: true };

type Props = {
  organ: Organ;
  autoRotate: boolean;
  onAutoRotate: (enabled: boolean) => void;
  compare: boolean;
  onCompare: () => void;
};

export function OrganViewer({ organ, autoRotate, onAutoRotate, compare, onCompare }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<AnatomyViewer | null>(null);
  const organRef = useRef(organ);
  const autoRotateRef = useRef(autoRotate);
  const [selected, setSelected] = useState<Hotspot | null>(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [slowLoad, setSlowLoad] = useState(false);
  // The three viewer tools are independent toggles, so a single "active tool"
  // could only ever describe one of them while the other two stayed on unseen.
  const [active, setActive] = useState({ isolate: false, section: false, wireframe: false });
  const [section, setSection] = useState(SECTION_DEFAULTS);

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
      viewer.setOrgan(current.model, current.hotspots, current.accent).catch(() => {
        setLoading(false);
        setProgress(0);
      });
    });

    return () => {
      cancelled = true;
      viewerRef.current = null;
      viewer?.dispose();
    };
  }, []);

  useEffect(() => {
    viewerRef.current?.setOrgan(organ.model, organ.hotspots, organ.accent).catch(() => {
      setLoading(false);
      setProgress(0);
    });
  }, [organ]);

  useEffect(() => viewerRef.current?.setAutoRotate(autoRotate), [autoRotate]);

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
    if (tool === "isolate") setActive((state) => ({ ...state, isolate: viewer.toggleIsolate() }));
    if (tool === "section") {
      const on = viewer.toggleCrossSection();
      setActive((state) => ({ ...state, section: on }));
      // A specimen that keeps turning is no use while you are reading its cut
      // face — but this goes through the normal control, so it can be turned
      // straight back on rather than being locked out.
      if (on && autoRotate) onAutoRotate(false);
    }
    if (tool === "wireframe") setActive((state) => ({ ...state, wireframe: viewer.toggleWireframe() }));
    if (tool === "compare") onCompare();
    if (tool === "reset") {
      // reset() clears every tool in the viewer too, so mirroring it here keeps
      // the buttons honest.
      viewer.reset();
      setActive({ isolate: false, section: false, wireframe: false });
      setSection(SECTION_DEFAULTS);
    }
  };

  const handleAxis = (axis: SectionAxis) => {
    viewerRef.current?.setSectionAxis(axis);
    setSection((state) => ({ ...state, axis }));
  };

  const handleDepth = (depth: number) => {
    viewerRef.current?.setSectionDepth(depth);
    setSection((state) => ({ ...state, depth }));
  };

  const handleFlip = () => {
    const flipped = viewerRef.current?.toggleSectionFlip() ?? false;
    setSection((state) => ({ ...state, flipped }));
  };

  const handleShowPlane = (shown: boolean) => {
    const showPlane = viewerRef.current?.setSectionPlaneVisible(shown) ?? true;
    setSection((state) => ({ ...state, showPlane }));
  };

  const tools = [
    { id: "rotate", label: "Rotate", icon: RotateCcw, toggle: true },
    { id: "zoom", label: "Zoom", icon: Search, toggle: false },
    { id: "isolate", label: "Isolate", icon: CircleDashed, toggle: true },
    // The layered metaphor belongs to the tool that actually opens the organ up.
    { id: "section", label: "Cross-section", icon: Layers3, toggle: true },
    { id: "wireframe", label: "Wireframe", icon: Grid2x2, toggle: true },
    { id: "compare", label: "Compare", icon: Box, toggle: true },
    { id: "reset", label: "Reset", icon: RotateCcw, toggle: false },
  ] as const;

  const isActive = (id: string) => {
    if (id === "compare") return compare;
    if (id === "rotate") return autoRotate;
    return id in active && active[id as keyof typeof active];
  };

  return (
    <section className="viewer-shell" aria-label={`${organ.name} interactive viewer`}>
      <div className="viewer-glow" style={{ "--organ-accent": organ.accent } as React.CSSProperties} />
      <div ref={mountRef} className="three-mount" />

      <div className="viewer-tools" aria-label="3D viewer tools">
        {tools.map(({ id, label, icon: Icon, toggle }) => (
          <button
            key={id}
            type="button"
            className={`tool-button ${isActive(id) ? "active" : ""}`}
            onClick={() => handleTool(id)}
            aria-pressed={toggle ? isActive(id) : undefined}
            title={label}
          >
            <Icon size={19} strokeWidth={1.65} />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {active.section && (
        <SectionControls
          axis={section.axis}
          depth={section.depth}
          flipped={section.flipped}
          showPlane={section.showPlane}
          onAxis={handleAxis}
          onDepth={handleDepth}
          onFlip={handleFlip}
          onShowPlane={handleShowPlane}
        />
      )}

      <aside className="tip-note" aria-label="Viewer instructions">
        <span><Sparkles size={15} /> Tip</span>
        <p>Drag to rotate<br />Scroll to zoom<br />Click a dot to learn more</p>
      </aside>

      {selected && (
        <div className="hotspot-callout" ref={calloutRef} data-side="right">
          <div className="callout-body" style={{ "--hotspot-color": selected.color } as React.CSSProperties}>
            <button className="callout-close" type="button" onClick={() => viewerRef.current?.clearSelection()} aria-label="Close">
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
          <strong>Preparing the {organ.name.toLowerCase()}</strong>
          <span>{Math.max(8, Math.round(progress * 100))}%</span>
        </div>
      )}

      <button className="auto-rotate" type="button" onClick={() => onAutoRotate(!autoRotate)} aria-pressed={autoRotate}>
        <RotateCcw size={14} /> Auto rotate
        <span className={`switch ${autoRotate ? "on" : ""}`}><i /></span>
      </button>

      <div className="view-caption">
        <span>3D specimen · click a dot to explore</span>
        <strong>{organ.scientificName}</strong>
      </div>
    </section>
  );
}
