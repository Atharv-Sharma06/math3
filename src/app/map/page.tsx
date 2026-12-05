import type { Metadata } from "next";
import { Suspense } from "react";
import { MapView, MapSkeleton } from "@/components/map/map-view";

export const metadata: Metadata = {
  title: "Knowledge map",
  description: "Every Math 3 skill, how they connect, and what to study next.",
};

export default function MapPage() {
  return (
    <Suspense fallback={<MapSkeleton />}>
      <MapView />
    </Suspense>
  );
}
