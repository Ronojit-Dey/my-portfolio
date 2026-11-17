"use client";
import "maplibre-gl/dist/maplibre-gl.css";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Map as MapLibreMap, StyleSpecification } from "maplibre-gl";
import { siteConfig } from "@/lib/siteConfig";
import { BASE_STYLE_URL, LAYER_IDS, buildBrandStyle } from "@/lib/mapStyle";
import { Minus, Plus } from "lucide-react";

type View = "3d" | "2d";
type State = "idle" | "loading" | "ready" | "fallback";

let workerConfigured = false;

/**
 * Brand-styled city-level map. Lazy: the map library only downloads once the frame
 * scrolls near the viewport. Non-interactive on purpose (no pan/zoom/scroll hijack),
 * so the only controls are the 3D/2D toggle. No marker is ever placed.
 */
export default function LocationMap() {
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const [state, setState] = useState<State>("idle");
  const [view, setView] = useState<View>("3d");
   const [zoomEdge, setZoomEdge] = useState({ atMax: false, atMin: false });
   const { center, zoom, minZoom, maxZoom, pitch3d, bearing3d } = siteConfig.map;
  // Flips false -> true exactly once. The load effect is keyed on this instead of `state`:
  // `state` changes again on "ready", and re-running the effect would run its cleanup
  // and destroy the map the instant it finished loading.
  const started = state !== "idle";

  // Start loading only when the frame is near the viewport.
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState((s) => (s === "idle" ? "loading" : s));
          io.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let cancelled = false;

    (async () => {
      try {
        const maplibregl = await import("maplibre-gl");
        if (!workerConfigured) {
          maplibregl.setWorkerUrl(
            new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).toString()
          );
          workerConfigured = true;
        }

        const res = await fetch(BASE_STYLE_URL);
        if (!res.ok) throw new Error(`style ${res.status}`);
        const base = (await res.json()) as StyleSpecification;
        if (cancelled || !canvasRef.current) return;

        const map = new maplibregl.Map({
          container: canvasRef.current,
          style: buildBrandStyle(base),
          center,
          zoom,
          minZoom,
          maxZoom,
          pitch: pitch3d,
          bearing: bearing3d,
          interactive: false,
          attributionControl: false,
          canvasContextAttributes: { antialias: true },
        });
        mapRef.current = map;
        const syncZoom = () => {
        const z = map.getZoom();
          setZoomEdge({ atMax: z >= maxZoom - 0.05, atMin: z <= minZoom + 0.05 });
        };
        map.on("zoomend", syncZoom);

        map.on("load", () => {
          if (cancelled) return;
          map.setLayoutProperty("building-3d", "visibility", "visible");
          setState("ready");
        });
        map.on("error", (e) => {
          // Tile errors are non-fatal; logged so you can paste them to me if something looks off.
          console.warn("[LocationMap]", e.error?.message ?? e);
        });
      } catch (err) {
        // Includes WebGL2 being unavailable, plus network/style failures.
        console.warn("[LocationMap] falling back to static view:", err);
        if (!cancelled) setState("fallback");
      }
    })();

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [started, center, zoom, minZoom, maxZoom, pitch3d, bearing3d]);

  const setVisibility = (map: MapLibreMap, ids: readonly string[], visible: boolean) => {
    for (const id of ids) map.setLayoutProperty(id, "visibility", visible ? "visible" : "none");
  };

  const switchView = useCallback(
  (next: View) => {
    const map = mapRef.current;
    if (!map || state !== "ready" || next === view) return;
    setView(next);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduce ? 0 : 1000;

    if (next === "3d") {
      setVisibility(map, LAYER_IDS.flat, false);
      setVisibility(map, LAYER_IDS.extruded, true);
      map.easeTo({ pitch: pitch3d, bearing: bearing3d, duration });
    } else {
      map.once("moveend", () => {
        setVisibility(map, LAYER_IDS.extruded, false);
        setVisibility(map, LAYER_IDS.flat, true);
      });
      map.easeTo({ pitch: 0, bearing: 0, duration });
      if (duration === 0) {
        setVisibility(map, LAYER_IDS.extruded, false);
        setVisibility(map, LAYER_IDS.flat, true);
      }
    }
  },
  [state, view, pitch3d, bearing3d]
);

const zoomBy = useCallback(
  (delta: number) => {
    const map = mapRef.current;
    if (!map || state !== "ready") return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    map.easeTo({
      zoom: map.getZoom() + delta,
      pitch: view === "3d" ? pitch3d : 0,
      bearing: view === "3d" ? bearing3d : 0,
      duration: reduce ? 0 : 400,
    });
  },
  [state, view, pitch3d, bearing3d]
);

  const toggleBtn = (value: View, label: string) => {
    const active = view === value;
    return (
      <button
        type="button"
        aria-pressed={active}
        disabled={state !== "ready"}
        onClick={() => switchView(value)}
        className={[
          "border-4 border-black px-3 py-1 font-display text-sm font-bold uppercase tracking-wide transition-transform",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          active ? "bg-primary-container text-white" : "bg-white text-black hover:-translate-y-0.5",
        ].join(" ")}
      >
        {label}
      </button>
    );
  };

  return (
    <div
      ref={frameRef}
      data-state={state}
      data-view={view}
      className="border-4 border-black bg-white shadow-neo"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-4 border-black bg-black px-4 py-3">
        <span className="font-mono text-label-mono uppercase text-tertiary-fixed">
          {siteConfig.city} // WB // {siteConfig.countryCode}
        </span>
        <div role="group" aria-label="Map view" className="flex gap-2">
          {toggleBtn("3d", "3D_VIEW")}
          {toggleBtn("2d", "2D_VIEW")}
        </div>
      </div>

      <div className="relative h-[340px] bg-surface-container sm:h-[440px] lg:h-[480px]">
        <div className="absolute inset-0">
                    {state === "ready" && (
          <div className="absolute right-3 top-3 z-10 flex flex-col gap-2">
            <button
              type="button"
              aria-label="Zoom in"
              disabled={zoomEdge.atMax}
              onClick={() => zoomBy(1)}
              className="flex h-10 w-10 items-center justify-center border-4 border-black bg-white shadow-neo-sm transition-transform hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-neo-none disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
            >
              <Plus size={20} strokeWidth={3} />
            </button>
            <button
              type="button"
              aria-label="Zoom out"
              disabled={zoomEdge.atMin}
              onClick={() => zoomBy(-1)}
              className="flex h-10 w-10 items-center justify-center border-4 border-black bg-white shadow-neo-sm transition-transform hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-neo-none disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
            >
              <Minus size={20} strokeWidth={3} />
            </button>
          </div>
        )}
          <div
            ref={canvasRef}
            role="img"
            aria-label={`Illustrated map of central ${siteConfig.city}, ${siteConfig.region}, ${siteConfig.country}. City-level view only; exact location is not shown.`}
            className="h-full w-full"
          />
        </div>
        {state !== "ready" && (
          <div className="absolute inset-0 flex items-center justify-center bg-surface-container">
            <span className="border-4 border-black bg-tertiary-fixed px-3 py-2 font-mono text-label-mono uppercase">
              {state === "fallback" ? "MAP_UNAVAILABLE // SEE DETAILS" : "LOADING_MAP..."}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t-4 border-black bg-secondary-fixed px-4 py-2">
        <span className="font-mono text-xs font-bold uppercase">
          CITY-LEVEL VIEW // EXACT LOCATION NOT SHARED
        </span>
        <span className="font-mono text-[10px] uppercase">
          ©{" "}
          <a className="underline" href="https://openfreemap.org" target="_blank" rel="noopener noreferrer">
            OpenFreeMap
          </a>{" "}
          ©{" "}
          <a className="underline" href="https://openmaptiles.org" target="_blank" rel="noopener noreferrer">
            OpenMapTiles
          </a>{" "}
          Data ©{" "}
          <a
            className="underline"
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noopener noreferrer"
          >
            OpenStreetMap contributors
          </a>
        </span>
      </div>
    </div>
  );
}