import type {
  ExpressionSpecification,
  LayerSpecification,
  StyleSpecification,
  VectorSourceSpecification,
} from "maplibre-gl";
import { siteConfig } from "./siteConfig";

/**
 * We fetch OpenFreeMap's official "liberty" style at runtime ONLY to borrow its vector
 * source (so the tile URL always comes from the provider), then replace every layer
 * with our own brand-colored ones. Layers target the OpenMapTiles schema.
 */
export const BASE_STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";

export const MAP_COLORS = {
  land: "#f9f9f9",
  water: "#24fde8", // teal
  park: "#ffe170", // yellow
  road: "#ffffff",
  ink: "#000000",
  building: "#ff5c00", // orange
} as const;

export const LAYER_IDS = {
  flat: ["building-flat", "building-edge"],
  extruded: ["building-3d"],
} as const;

type Stops = ReadonlyArray<readonly [number, number]>;

const width = (stops: Stops): ExpressionSpecification =>
  ["interpolate", ["exponential", 1.4], ["zoom"], ...stops.flatMap(([z, w]) => [z, w])] as ExpressionSpecification;

const notTunnelAndClass = (classes: string[]): ExpressionSpecification =>
  [
    "all",
    ["!=", ["get", "brunnel"], "tunnel"],
    ["match", ["get", "class"], classes, true, false],
  ] as ExpressionSpecification;

const ROAD_GROUPS: { name: string; classes: string[]; stops: Stops }[] = [
  { name: "minor", classes: ["minor", "service", "busway"], stops: [[12, 0.4], [14, 1.4], [16, 6]] },
  { name: "mid", classes: ["secondary", "tertiary"], stops: [[10, 0.8], [14, 3], [16, 10]] },
  { name: "major", classes: ["motorway", "trunk", "primary"], stops: [[10, 1.5], [14, 5], [16, 14]] },
];

function pickVectorSource(base: StyleSpecification): [string, VectorSourceSpecification] {
  for (const [id, source] of Object.entries(base.sources)) {
    if (source.type === "vector") return [id, source];
  }
  throw new Error("Base style has no vector source");
}

export function buildBrandStyle(base: StyleSpecification): StyleSpecification {
  const [src, source] = pickVectorSource(base);
  const c = MAP_COLORS;
  const { buildingMinHeight, buildingHeightScale } = siteConfig.map;

  const roadCasings: LayerSpecification[] = ROAD_GROUPS.map((g) => ({
    id: `road-casing-${g.name}`,
    type: "line",
    source: src,
    "source-layer": "transportation",
    filter: notTunnelAndClass(g.classes),
    layout: { "line-cap": "round", "line-join": "round" },
    paint: {
      "line-color": c.ink,
      "line-width": width(g.stops.map(([z, w]) => [z, w + 1.6] as const)),
    },
  }));

  const roadFills: LayerSpecification[] = ROAD_GROUPS.map((g) => ({
    id: `road-fill-${g.name}`,
    type: "line",
    source: src,
    "source-layer": "transportation",
    filter: notTunnelAndClass(g.classes),
    layout: { "line-cap": "round", "line-join": "round" },
    paint: { "line-color": c.road, "line-width": width(g.stops) },
  }));

  const layers: LayerSpecification[] = [
    { id: "background", type: "background", paint: { "background-color": c.land } },
    {
      id: "landcover-green",
      type: "fill",
      source: src,
      "source-layer": "landcover",
      filter: ["match", ["get", "class"], ["grass", "wood"], true, false] as ExpressionSpecification,
      paint: { "fill-color": c.park, "fill-opacity": 0.35 },
    },
    {
      id: "landuse-green",
      type: "fill",
      source: src,
      "source-layer": "landuse",
      filter: ["match", ["get", "class"], ["park", "playground", "pitch", "cemetery", "stadium"], true, false] as ExpressionSpecification,
      paint: { "fill-color": c.park, "fill-opacity": 0.45 },
    },
    {
      id: "park",
      type: "fill",
      source: src,
      "source-layer": "park",
      paint: { "fill-color": c.park, "fill-opacity": 0.45 },
    },
    {
      id: "water",
      type: "fill",
      source: src,
      "source-layer": "water",
      filter: ["!=", ["get", "brunnel"], "tunnel"] as ExpressionSpecification,
      paint: { "fill-color": c.water },
    },
    {
      id: "waterway",
      type: "line",
      source: src,
      "source-layer": "waterway",
      paint: { "line-color": c.water, "line-width": width([[12, 1], [16, 4]]) },
    },
    // 2D-mode buildings: flat orange footprints with a black outline (hidden until 2D is chosen).
    {
      id: "building-flat",
      type: "fill",
      source: src,
      "source-layer": "building",
      minzoom: 13,
      layout: { visibility: "none" },
      paint: { "fill-color": c.building },
    },
    {
      id: "building-edge",
      type: "line",
      source: src,
      "source-layer": "building",
      minzoom: 13,
      layout: { visibility: "none" },
      paint: { "line-color": c.ink, "line-width": 0.8 },
    },
    ...roadCasings,
    ...roadFills,
    // 3D-mode buildings: extruded, with height exaggerated for readability.
    {
      id: "building-3d",
      type: "fill-extrusion",
      source: src,
      "source-layer": "building",
      minzoom: 13,
      filter: ["!=", ["get", "hide_3d"], true] as ExpressionSpecification,
      paint: {
        "fill-extrusion-color": c.building,
        "fill-extrusion-height": [
          "*",
          buildingHeightScale,
          ["max", buildingMinHeight, ["coalesce", ["get", "render_height"], 0]],
        ] as ExpressionSpecification,
        "fill-extrusion-base": ["coalesce", ["get", "render_min_height"], 0] as ExpressionSpecification,
        "fill-extrusion-opacity": 1,
      },
    },
  ];

  return {
    version: 8,
    name: "kinetic-logic-brand",
    sources: { [src]: source },
    layers,
  };
}