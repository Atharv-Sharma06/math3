"use client";

import { Html, Line } from "@react-three/drei";
import { useEffect, useMemo, type ReactNode } from "react";
import * as THREE from "three";
import { Tex } from "@/components/math/tex";
import {
  DIM_SPECS,
  dimensionMarkers,
  fmt,
  slantInfo,
  solidExtent,
  solidHeight,
  solidMesh,
  type Dims,
  type Section,
  type SolidKind,
  type Vec3,
} from "@/lib/viz-math/solids";
import { useSceneColors, type SceneColors } from "./scene-colors";
import { SCENE_SIZE, Viewport, useOverlay } from "./viewport";

export interface SolidCanvasProps {
  kind: SolidKind;
  dims: Dims;
  showDims?: boolean;
  showSlant?: boolean;
  section?: Section | null;
  /** Remove the part of the solid on the far side of the plane so the cut face is visible. */
  cutAway?: boolean;
  autoRotate?: boolean;
  ariaLabel: string;
  /** Shown instead of the scene if the WebGL context is lost. */
  fallback?: ReactNode;
  className?: string;
}

/* ---------------------------------------------------------------- geometry */

function fanGeometry(positions: Vec3[][]): THREE.BufferGeometry {
  const arr: number[] = [];
  for (const ring of positions) {
    for (let i = 1; i < ring.length - 1; i++) arr.push(...ring[0]!, ...ring[i]!, ...ring[i + 1]!);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
  g.computeVertexNormals();
  return g;
}

function buildGeometries(kind: SolidKind, d: Dims): THREE.BufferGeometry[] {
  switch (kind) {
    case "cylinder": {
      const g = new THREE.CylinderGeometry(d.r!, d.r!, d.h!, 64);
      g.translate(0, d.h! / 2, 0);
      return [g];
    }
    case "cone": {
      const g = new THREE.ConeGeometry(d.r!, d.h!, 64);
      g.translate(0, d.h! / 2, 0);
      return [g];
    }
    case "sphere": {
      const g = new THREE.SphereGeometry(d.r!, 64, 48);
      g.translate(0, d.r!, 0);
      return [g];
    }
    case "hemisphere": {
      const dome = new THREE.SphereGeometry(d.r!, 64, 24, 0, Math.PI * 2, 0, Math.PI / 2);
      const cap = new THREE.CircleGeometry(d.r!, 64);
      cap.rotateX(Math.PI / 2);
      return [dome, cap];
    }
    default: {
      const mesh = solidMesh(kind, d)!;
      return [fanGeometry(mesh.faces.map((f) => f.v.map((i) => mesh.vertices[i]!)))];
    }
  }
}

function circlePts(r: number, y: number, plane: "xz" | "xy" | "zy", arc = Math.PI * 2, count = 96): Vec3[] {
  const pts: Vec3[] = [];
  for (let i = 0; i <= count; i++) {
    const t = (arc * i) / count;
    const a = r * Math.cos(t);
    const b = r * Math.sin(t);
    pts.push(plane === "xz" ? [a, y, b] : plane === "xy" ? [a, y + b, 0] : [0, y + b, a]);
  }
  return pts;
}

/* ---------------------------------------------------------------- scene parts */

function Tag({ position, tex, color }: { position: Vec3; tex: string; color?: string }) {
  const portal = useOverlay();
  return (
    <Html position={position} center zIndexRange={[10, 0]} portal={portal} style={{ pointerEvents: "none" }}>
      <span
        className="whitespace-nowrap rounded bg-surface/85 px-1 py-px text-[12px] text-fg shadow-sm ring-1 ring-border"
        style={color ? { color } : undefined}
      >
        <Tex>{tex}</Tex>
      </span>
    </Html>
  );
}

function Body({ kind, dims, colors, clip }: { kind: SolidKind; dims: Dims; colors: SceneColors; clip: THREE.Plane[] }) {
  const geoms = useMemo(() => buildGeometries(kind, dims), [kind, dims]);
  const edges = useMemo(() => geoms.map((g) => new THREE.EdgesGeometry(g, 25)), [geoms]);
  useEffect(
    () => () => {
      geoms.forEach((g) => g.dispose());
      edges.forEach((g) => g.dispose());
    },
    [geoms, edges],
  );
  const r = dims.r ?? 0;
  const rings: Vec3[][] =
    kind === "sphere"
      ? [circlePts(r, r, "xz"), circlePts(r, r, "xy"), circlePts(r, r, "zy")]
      : kind === "hemisphere"
        ? [circlePts(r, 0, "xz"), circlePts(r, 0, "xy", Math.PI), circlePts(r, 0, "zy", Math.PI)]
        : [];
  return (
    <group>
      {geoms.map((g, i) => (
        <mesh key={i} geometry={g}>
          <meshStandardMaterial
            color={colors.fg2}
            transparent
            opacity={0.18}
            side={THREE.DoubleSide}
            depthWrite={false}
            clippingPlanes={clip}
            roughness={0.8}
          />
        </mesh>
      ))}
      {edges.map((g, i) => (
        <lineSegments key={i} geometry={g}>
          <lineBasicMaterial color={colors.fg2} clippingPlanes={clip} />
        </lineSegments>
      ))}
      {rings.map((pts, i) => (
        <Line key={i} points={pts} color={colors.muted} lineWidth={1} transparent opacity={0.6} />
      ))}
    </group>
  );
}

function Dimensions({ kind, dims, colors, centerY }: { kind: SolidKind; dims: Dims; colors: SceneColors; centerY: number }) {
  const extent = solidExtent(kind, dims);
  const labels = Object.fromEntries(DIM_SPECS[kind].map((s) => [s.key, s.label]));
  return (
    <>
      {dimensionMarkers(kind, dims).map((m) => {
        const mid: Vec3 = [(m.a[0] + m.b[0]) / 2, (m.a[1] + m.b[1]) / 2, (m.a[2] + m.b[2]) / 2];
        const dir = [mid[0], mid[1] - centerY, mid[2]];
        const dl = Math.hypot(dir[0]!, dir[1]!, dir[2]!) || 1;
        const off = m.dashed ? 0 : 0.07 * extent;
        const pos: Vec3 = [mid[0] + (dir[0]! / dl) * off, mid[1] + (dir[1]! / dl) * off, mid[2] + (dir[2]! / dl) * off];
        const length = Math.hypot(m.b[0] - m.a[0], m.b[1] - m.a[1], m.b[2] - m.a[2]);
        return (
          <group key={m.key}>
            <Line points={[m.a, m.b]} color={colors.fg} lineWidth={2} dashed={m.dashed} dashSize={0.12 * extent} gapSize={0.08 * extent} />
            <Tag position={pos} tex={`${labels[m.key] ?? m.key}=${fmt(length)}`} />
          </group>
        );
      })}
    </>
  );
}

function Slant({ kind, dims, colors }: { kind: SolidKind; dims: Dims; colors: SceneColors }) {
  const info = slantInfo(kind, dims);
  const geom = useMemo(() => (info ? fanGeometry([info.triangle]) : null), [info]);
  if (!info || !geom) return null;
  const [a, b, c] = info.triangle;
  const hyp: Vec3 = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2];
  return (
    <group>
      <mesh geometry={geom}>
        <meshBasicMaterial color={colors.warning} transparent opacity={0.4} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <Line points={[a, b, c, a]} color={colors.warning} lineWidth={3} />
      <Tag position={hyp} tex={`${info.symbol}=${fmt(info.value)}`} color={colors.warning} />
    </group>
  );
}

function SectionParts({ section, extent, colors }: { section: Section; extent: number; colors: SceneColors }) {
  const { normal: n, basis } = section;
  const pts = section.points3;
  const face = useMemo(() => (pts.length >= 3 ? fanGeometry([pts]) : null), [pts]);
  const offset = pts.length ? n[0] * pts[0]![0] + n[1] * pts[0]![1] + n[2] * pts[0]![2] : 0;
  const s = extent * 0.62;
  const c: Vec3 = [n[0] * offset, n[1] * offset, n[2] * offset];
  const corner = (a: number, b: number): Vec3 => [
    c[0] + basis.u[0] * a * s + basis.v[0] * b * s,
    c[1] + basis.u[1] * a * s + basis.v[1] * b * s,
    c[2] + basis.u[2] * a * s + basis.v[2] * b * s,
  ];
  const quad = useMemo(() => {
    const p = [corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)];
    return { ring: p, geom: fanGeometry([p]) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [section, extent]);
  if (section.shape === "touch" && pts.length === 0) return null;
  return (
    <group>
      <mesh geometry={quad.geom}>
        <meshBasicMaterial color={colors.accent} transparent opacity={0.1} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <Line points={[...quad.ring, quad.ring[0]!]} color={colors.accent} lineWidth={1} transparent opacity={0.55} />
      {face && (
        <mesh geometry={face}>
          <meshBasicMaterial color={colors.accent} transparent opacity={0.6} side={THREE.DoubleSide} />
        </mesh>
      )}
      {pts.length >= 2 && <Line points={[...pts, pts[0]!]} color={colors.accent} lineWidth={3} />}
    </group>
  );
}

function Scene({
  kind,
  dims,
  showDims,
  showSlant,
  section,
  cutAway,
  colors,
}: Required<Pick<SolidCanvasProps, "kind" | "dims">> &
  Pick<SolidCanvasProps, "showDims" | "showSlant" | "section" | "cutAway"> & { colors: SceneColors }) {
  const extent = solidExtent(kind, dims);
  const H = solidHeight(kind, dims);
  const k = SCENE_SIZE / extent;
  const y0 = (-H * k) / 2;
  const clip = useMemo(() => {
    if (!cutAway || !section || section.points3.length === 0) return [];
    const n = section.normal;
    const p = section.points3[0]!;
    const off = n[0] * p[0] + n[1] * p[1] + n[2] * p[2];
    // Keep n·p <= off. In world space (scale k, shifted down by y0): n·p_w <= k*off + n_y*y0.
    return [new THREE.Plane(new THREE.Vector3(-n[0], -n[1], -n[2]), k * off + n[1] * y0)];
  }, [cutAway, section, k, y0]);
  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 8, 5]} intensity={1.2} />
      <group position={[0, y0, 0]} scale={k}>
        <Body kind={kind} dims={dims} colors={colors} clip={clip} />
        {showDims && <Dimensions kind={kind} dims={dims} colors={colors} centerY={H / 2} />}
        {showSlant && <Slant kind={kind} dims={dims} colors={colors} />}
        {section && <SectionParts section={section} extent={extent} colors={colors} />}
      </group>
    </>
  );
}

/* ---------------------------------------------------------------- canvas */

/** Orbit-controlled 3-D view of a solid with dimension lines, slant triangle and an optional slicing plane. */
export default function SolidCanvas(props: SolidCanvasProps) {
  const { kind, dims, showDims = true, showSlant = false, section = null, cutAway = false, autoRotate = false, ariaLabel, fallback, className } = props;
  const colors = useSceneColors();
  return (
    <Viewport ariaLabel={ariaLabel} autoRotate={autoRotate} fallback={fallback} className={className}>
      <Scene kind={kind} dims={dims} showDims={showDims} showSlant={showSlant} section={section} cutAway={cutAway} colors={colors} />
    </Viewport>
  );
}
