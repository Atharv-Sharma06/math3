"use client";

import { Html, Line } from "@react-three/drei";
import { useEffect, useMemo, type ReactNode } from "react";
import * as THREE from "three";
import {
  revolutionHeight,
  revolutionProfile,
  type RevParams,
  type RevShape,
} from "@/lib/viz-math/solids";
import { useSceneColors } from "./scene-colors";
import { SCENE_SIZE, Viewport, useOverlay } from "./viewport";

export interface RevolutionCanvasProps {
  shape: RevShape;
  params: RevParams;
  /** How far the shape has swept around the axis, in degrees (0-360). */
  sweepDeg: number;
  ariaLabel: string;
  fallback?: ReactNode;
}

function Flag({ points, angle, color, opacity }: { points: [number, number][]; angle: number; color: string; opacity: number }) {
  const geom = useMemo(() => new THREE.ShapeGeometry(new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)))), [points]);
  useEffect(() => () => geom.dispose(), [geom]);
  return (
    <group rotation={[0, angle - Math.PI / 2, 0]}>
      <mesh geometry={geom}>
        <meshBasicMaterial color={color} transparent opacity={opacity} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <Line points={[...points, points[0]!].map(([x, y]) => [x, y, 0] as [number, number, number])} color={color} lineWidth={2} />
    </group>
  );
}

function RevScene({ shape, params, sweepDeg }: Omit<RevolutionCanvasProps, "ariaLabel" | "fallback">) {
  const colors = useSceneColors();
  const portal = useOverlay();
  const profile = useMemo(() => revolutionProfile(shape, params), [shape, params]);
  const H = revolutionHeight(shape, params);
  const maxRho = Math.max(...profile.map((p) => p[0]));
  const k = SCENE_SIZE / Math.max(H, 2 * maxRho, 1e-6);
  const phi = (Math.max(0.5, sweepDeg) * Math.PI) / 180;
  const lathe = useMemo(() => {
    const pts = profile.map(([x, y]) => new THREE.Vector2(x, y));
    // Close the loop so the swept solid has a surface on every side of the shape.
    if (shape === "semicircle") pts.push(pts[0]!.clone());
    return new THREE.LatheGeometry(pts, 128, 0, phi);
  }, [profile, phi, shape]);
  useEffect(() => () => lathe.dispose(), [lathe]);
  const edges = useMemo(() => new THREE.EdgesGeometry(lathe, 40), [lathe]);
  useEffect(() => () => edges.dispose(), [edges]);
  const axisTop = H + 0.25 * H;
  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 8, 5]} intensity={1.2} />
      <group position={[0, (-H * k) / 2, 0]} scale={k}>
        <mesh geometry={lathe}>
          <meshStandardMaterial color={colors.fg2} transparent opacity={0.2} side={THREE.DoubleSide} depthWrite={false} roughness={0.8} />
        </mesh>
        <lineSegments geometry={edges}>
          <lineBasicMaterial color={colors.fg2} transparent opacity={0.5} />
        </lineSegments>
        <Line points={[[0, -0.12 * H, 0], [0, axisTop, 0]]} color={colors.fg} lineWidth={1.5} dashed dashSize={0.06 * H} gapSize={0.04 * H} />
        <Html position={[0, axisTop, 0]} center zIndexRange={[10, 0]} portal={portal} style={{ pointerEvents: "none" }}>
          <span className="whitespace-nowrap rounded bg-surface/85 px-1 text-[12px] text-fg ring-1 ring-border">axis</span>
        </Html>
        <Flag points={profile} angle={0} color={colors.muted} opacity={0.35} />
        <Flag points={profile} angle={phi} color={colors.accent} opacity={0.6} />
      </group>
    </>
  );
}

/** The 2-D shape sweeping around a vertical axis, with the swept solid drawn up to the current angle. */
export default function RevolutionCanvas({ shape, params, sweepDeg, ariaLabel, fallback }: RevolutionCanvasProps) {
  return (
    <Viewport ariaLabel={ariaLabel} autoRotate={false} fallback={fallback}>
      <RevScene shape={shape} params={params} sweepDeg={sweepDeg} />
    </Viewport>
  );
}
