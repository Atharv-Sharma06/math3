"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { RotateCcw } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type KeyboardEvent, type ReactNode, type RefObject } from "react";
import * as THREE from "three";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * @react-three/fiber still constructs THREE.Clock internally, which three 0.18x flags as deprecated on
 * every scene mount. We cannot change that from here, so drop exactly that one library notice.
 */
if (typeof window !== "undefined") {
  const w = window as unknown as { __m3ClockWarnFiltered?: boolean };
  if (!w.__m3ClockWarnFiltered) {
    w.__m3ClockWarnFiltered = true;
    const warn = console.warn.bind(console);
    console.warn = (...args: unknown[]) => {
      if (typeof args[0] === "string" && args[0].startsWith("THREE.Clock: This module has been deprecated")) return;
      warn(...args);
    };
  }
}

export const HOME: [number, number, number] = [5.2, 3.6, 6.4];
export const SCENE_SIZE = 4;

/**
 * Stable DOM element that HTML labels attach to. drei's <Html> re-creates its React root
 * whenever its target changes, so giving it a fixed target avoids that churn.
 */
const OverlayContext = createContext<RefObject<HTMLDivElement | null> | null>(null);
export function useOverlay(): RefObject<HTMLElement> | undefined {
  return (useContext(OverlayContext) as RefObject<HTMLElement> | null) ?? undefined;
}

export interface Nudge {
  id: number;
  az: number;
  pol: number;
  zoom: number;
}

interface ControlsLike {
  target: THREE.Vector3;
  update: () => void;
}

function CameraRig({ resetKey, nudge }: { resetKey: number; nudge: Nudge | null }) {
  const camera = useThree((s) => s.camera);
  const controls = useThree((s) => s.controls) as unknown as ControlsLike | null;
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    camera.position.set(...HOME);
    camera.lookAt(0, 0, 0);
    if (controls) {
      controls.target.set(0, 0, 0);
      controls.update();
    }
    invalidate();
  }, [resetKey, camera, controls, invalidate]);
  useEffect(() => {
    if (!nudge) return;
    const target = controls?.target ?? new THREE.Vector3();
    const sph = new THREE.Spherical().setFromVector3(camera.position.clone().sub(target));
    sph.theta += nudge.az;
    sph.phi = Math.min(Math.PI - 0.05, Math.max(0.05, sph.phi + nudge.pol));
    sph.radius = Math.min(30, Math.max(3, sph.radius * nudge.zoom));
    camera.position.copy(target).add(new THREE.Vector3().setFromSpherical(sph));
    camera.lookAt(target);
    controls?.update();
    invalidate();
  }, [nudge, camera, controls, invalidate]);
  return null;
}


/** Canvas with orbit controls, keyboard rotation, reset button and context-loss fallback. */
export function Viewport({
  ariaLabel,
  autoRotate,
  fallback,
  className,
  children,
}: {
  ariaLabel: string;
  autoRotate: boolean;
  fallback?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const [resetKey, setResetKey] = useState(0);
  const [nudge, setNudge] = useState<Nudge | null>(null);
  const [lost, setLost] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const onKey = useCallback((e: KeyboardEvent<HTMLDivElement>) => {
    const step = Math.PI / 18;
    const map: Record<string, Omit<Nudge, "id">> = {
      ArrowLeft: { az: -step, pol: 0, zoom: 1 },
      ArrowRight: { az: step, pol: 0, zoom: 1 },
      ArrowUp: { az: 0, pol: -step, zoom: 1 },
      ArrowDown: { az: 0, pol: step, zoom: 1 },
      "+": { az: 0, pol: 0, zoom: 0.9 },
      "=": { az: 0, pol: 0, zoom: 0.9 },
      "-": { az: 0, pol: 0, zoom: 1.1 },
    };
    const n = map[e.key];
    if (!n) return;
    e.preventDefault();
    setNudge((prev) => ({ ...n, id: (prev?.id ?? 0) + 1 }));
  }, []);

  if (lost && fallback) return <>{fallback}</>;

  return (
    <div
      ref={wrapRef}
      role="group"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={onKey}
      className={cn(
        "relative aspect-[4/3] w-full touch-none overflow-hidden rounded-lg border border-border bg-surface-2 outline-none focus-visible:ring-2 focus-visible:ring-accent",
        className,
      )}
    >
      <Canvas
        dpr={[1, 2]}
        frameloop={autoRotate ? "always" : "demand"}
        camera={{ position: HOME, fov: 38, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        onCreated={({ gl }) => {
          gl.localClippingEnabled = true;
          gl.domElement.addEventListener("webglcontextlost", (ev) => {
            ev.preventDefault();
            setLost(true);
          });
        }}
      >
        <OverlayContext.Provider value={wrapRef}>{children}</OverlayContext.Provider>
        <OrbitControls makeDefault enableDamping dampingFactor={0.12} autoRotate={autoRotate} autoRotateSpeed={1.2} minDistance={3} maxDistance={30} />
        <CameraRig resetKey={resetKey} nudge={nudge} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-2 left-2 right-12 text-[11px] leading-tight text-muted">
        Drag to rotate, pinch or scroll to zoom, two fingers or right-drag to pan. Arrow keys also rotate.
      </div>
      <Button
        variant="secondary"
        size="icon-sm"
        className="absolute right-2 top-2"
        aria-label="Reset view"
        title="Reset view"
        onClick={() => setResetKey((k) => k + 1)}
      >
        <RotateCcw />
      </Button>
    </div>
  );
}
