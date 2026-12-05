"use client";

/* GENERATED from src/lib/content/visuals.ts — one lazily loaded chunk per visual.
   next/dynamic requires an inline options object literal for every call. */
import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { VisualKind } from "@/lib/content/visuals";
import { VizLoading } from "./viz-loading";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const VISUAL_COMPONENTS: Record<VisualKind, ComponentType<any>> = {
  "graphing-calculator": dynamic(() => import("./interactive/graphing-calculator"), { ssr: false, loading: () => <VizLoading /> }),
  "transformation-explorer": dynamic(() => import("./interactive/transformation-explorer"), { ssr: false, loading: () => <VizLoading /> }),
  "inverse-visualizer": dynamic(() => import("./interactive/inverse-visualizer"), { ssr: false, loading: () => <VizLoading /> }),
  "interval-number-line": dynamic(() => import("./interactive/interval-number-line"), { ssr: false, loading: () => <VizLoading /> }),
  "abs-value-explorer": dynamic(() => import("./interactive/abs-value-explorer"), { ssr: false, loading: () => <VizLoading /> }),
  "piecewise-explorer": dynamic(() => import("./interactive/piecewise-explorer"), { ssr: false, loading: () => <VizLoading /> }),
  "systems-explorer": dynamic(() => import("./interactive/systems-explorer"), { ssr: false, loading: () => <VizLoading /> }),
  "vertical-line-test": dynamic(() => import("./interactive/vertical-line-test"), { ssr: false, loading: () => <VizLoading /> }),
  "polynomial-explorer": dynamic(() => import("./interactive/polynomial-explorer"), { ssr: false, loading: () => <VizLoading /> }),
  "end-behavior-explorer": dynamic(() => import("./interactive/end-behavior-explorer"), { ssr: false, loading: () => <VizLoading /> }),
  "synthetic-division-stepper": dynamic(() => import("./interactive/synthetic-division-stepper"), { ssr: false, loading: () => <VizLoading /> }),
  "long-division-stepper": dynamic(() => import("./interactive/long-division-stepper"), { ssr: false, loading: () => <VizLoading /> }),
  "exp-log-explorer": dynamic(() => import("./interactive/exp-log-explorer"), { ssr: false, loading: () => <VizLoading /> }),
  "log-meaning": dynamic(() => import("./interactive/log-meaning"), { ssr: false, loading: () => <VizLoading /> }),
  "compound-interest-explorer": dynamic(() => import("./interactive/compound-interest-explorer"), { ssr: false, loading: () => <VizLoading /> }),
  "growth-decay-explorer": dynamic(() => import("./interactive/growth-decay-explorer"), { ssr: false, loading: () => <VizLoading /> }),
  "circle-equation-explorer": dynamic(() => import("./interactive/circle-equation-explorer"), { ssr: false, loading: () => <VizLoading /> }),
  "solid-3d": dynamic(() => import("./interactive/solid-3d"), { ssr: false, loading: () => <VizLoading /> }),
  "cross-section-explorer": dynamic(() => import("./interactive/cross-section-explorer"), { ssr: false, loading: () => <VizLoading /> }),
  "triangle-concurrency": dynamic(() => import("./interactive/triangle-concurrency"), { ssr: false, loading: () => <VizLoading /> }),
  "circle-theorems": dynamic(() => import("./interactive/circle-theorems"), { ssr: false, loading: () => <VizLoading /> }),
  "circle-segments": dynamic(() => import("./interactive/circle-segments"), { ssr: false, loading: () => <VizLoading /> }),
  "arc-sector-explorer": dynamic(() => import("./interactive/arc-sector-explorer"), { ssr: false, loading: () => <VizLoading /> }),
  "quadrilateral-classifier": dynamic(() => import("./interactive/quadrilateral-classifier"), { ssr: false, loading: () => <VizLoading /> }),
  "parallelogram-properties": dynamic(() => import("./interactive/parallelogram-properties"), { ssr: false, loading: () => <VizLoading /> }),
  "density-explorer": dynamic(() => import("./interactive/density-explorer"), { ssr: false, loading: () => <VizLoading /> }),
  "rational-explorer": dynamic(() => import("./interactive/rational-explorer"), { ssr: false, loading: () => <VizLoading /> }),
  "work-rate-visual": dynamic(() => import("./interactive/work-rate-visual"), { ssr: false, loading: () => <VizLoading /> }),
  "unit-circle": dynamic(() => import("./interactive/unit-circle"), { ssr: false, loading: () => <VizLoading /> }),
  "radian-explorer": dynamic(() => import("./interactive/radian-explorer"), { ssr: false, loading: () => <VizLoading /> }),
  "sinusoid-builder": dynamic(() => import("./interactive/sinusoid-builder"), { ssr: false, loading: () => <VizLoading /> }),
  "ferris-wheel": dynamic(() => import("./interactive/ferris-wheel"), { ssr: false, loading: () => <VizLoading /> }),
  "sampling-simulator": dynamic(() => import("./interactive/sampling-simulator"), { ssr: false, loading: () => <VizLoading /> }),
  "margin-of-error-simulator": dynamic(() => import("./interactive/margin-of-error-simulator"), { ssr: false, loading: () => <VizLoading /> }),
  "random-assignment": dynamic(() => import("./interactive/random-assignment"), { ssr: false, loading: () => <VizLoading /> }),
};
