"use client";

import createGlobe from "cobe";
import { useEffect, useRef, useState } from "react";
import { EMERGING, REGIONS } from "@/content/regions";
import RegionsMap from "./RegionsMap";
import { useSite } from "@/components/layout/SiteContent";

const toRad = (deg: number) => (deg * Math.PI) / 180;
/** Globe rotation that puts a longitude in front of the viewer (cobe's convention). */
const facing = (lon: number) => Math.PI - (toRad(lon) - Math.PI / 2);

/** Screens that show the flat map instead of the 3D globe. Keep in sync with styles/presence.css. */
const FLAT_QUERY = "(max-width: 767px), (pointer: coarse)";

const hub = REGIONS.find((r) => r.hub)!;

/** True when the browser can draw WebGL (checked on a throwaway canvas). */
const canUseWebGL = () => {
  try {
    return typeof ResizeObserver !== "undefined" && !!document.createElement("canvas").getContext("webgl");
  } catch {
    return false;
  }
};
const GREEN: [number, number, number] = [0.3, 0.72, 0.38]; // --brand-soft
const MARKERS = [
  ...REGIONS.map((r) => ({ location: [r.lat, r.lon] as [number, number], size: r.hub ? 0.09 : 0.06 })),
  // emerging collaborations: smaller markers and no arc, so they read as a different, earlier stage
  ...EMERGING.map((r) => ({ location: [r.lat, r.lon] as [number, number], size: 0.035 })),
];
const ARCS = REGIONS.filter((r) => !r.hub).map((r) => ({
  from: [hub.lat, hub.lon] as [number, number],
  to: [r.lat, r.lon] as [number, number],
}));

/**
 * Interactive 3D globe for "Where we work": FutureARCH locations as glowing markers with arcs from London.
 * Rests facing the Indian subcontinent, can be dragged and eases back on release.
 * Phones and touch tablets get the flat animated map instead; so does any browser without WebGL.
 */
export default function RegionsGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const { labels } = useSite();

  useEffect(() => {
    // phones and touch tablets get the flat map (CSS swaps them); the WebGL globe only runs on desktop
    const flat = window.matchMedia(FLAT_QUERY);
    let stop: (() => void) | undefined;
    const sync = () => {
      stop?.();
      stop = flat.matches ? undefined : start();
    };
    const start = (): (() => void) | undefined => {
      const canvas = canvasRef.current;
      if (!canvas) return undefined;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      // the Indian subcontinent faces the viewer, with the Gulf, Africa and the UK towards the edge (client request).
      // The globe rests there instead of spinning away; a drag turns it, and on release it eases back.
      const home = facing(70);
      let phi = home;
      let size = canvas.offsetWidth;
      let dragX: number | null = null;
      let dragPhi = 0;
      let visible = true;
      let raf = 0;

      let globe: ReturnType<typeof createGlobe>;
      const fallBack = () => {
        queueMicrotask(() => setFailed(true));
        return undefined;
      };
      if (!canUseWebGL()) return fallBack();
      try {
        globe = createGlobe(canvas, {
          devicePixelRatio: dpr,
          width: size * dpr,
          height: size * dpr,
          phi,
          theta: 0.32,
          dark: 1,
          diffuse: 1.4,
          mapSamples: 18000,
          mapBrightness: 5,
          mapBaseBrightness: 0.04,
          baseColor: [0.16, 0.28, 0.21],
          markerColor: GREEN,
          glowColor: [0.09, 0.26, 0.15],
          markers: MARKERS,
          arcs: ARCS,
          arcColor: GREEN,
          arcWidth: 0.6,
          arcHeight: 0.28,
          markerElevation: 0.02,
        });
      } catch {
        return fallBack();
      }

      const tick = () => {
        if (visible && dragX === null) {
          // shortest way back to the subcontinent, a little each frame (instantly for reduced motion)
          const diff = Math.atan2(Math.sin(home - phi), Math.cos(home - phi));
          phi += reduced ? diff : diff * 0.04;
        }
        globe.update({ phi, width: size * dpr, height: size * dpr });
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      const fadeIn = setTimeout(() => setReady(true), 50);

      const ro = new ResizeObserver(() => (size = canvas.offsetWidth));
      ro.observe(canvas);
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(canvas);

      const down = (e: PointerEvent) => {
        dragX = e.clientX;
        dragPhi = phi;
        canvas.setPointerCapture(e.pointerId);
      };
      const move = (e: PointerEvent) => {
        if (dragX !== null) phi = dragPhi + (e.clientX - dragX) / 180;
      };
      const up = () => (dragX = null);
      canvas.addEventListener("pointerdown", down);
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerup", up);
      canvas.addEventListener("pointercancel", up);

      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(fadeIn);
        ro.disconnect();
        io.disconnect();
        canvas.removeEventListener("pointerdown", down);
        canvas.removeEventListener("pointermove", move);
        canvas.removeEventListener("pointerup", up);
        canvas.removeEventListener("pointercancel", up);
        globe.destroy();
      };
    };
    sync();
    flat.addEventListener("change", sync);
    return () => {
      flat.removeEventListener("change", sync);
      stop?.();
    };
  }, []);

  if (failed) return <RegionsMap />;

  return (
    <>
      <figure className="rglobe" aria-label="Interactive globe showing the countries where FutureARCH works">
        <canvas ref={canvasRef} className={ready ? "is-ready" : undefined} />
        <figcaption className="rglobe-hint">{labels.dragToExplore}</figcaption>
      </figure>
      <div className="rmap-flat">
        <RegionsMap />
      </div>
    </>
  );
}
