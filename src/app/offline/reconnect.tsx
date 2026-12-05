"use client";

import { RotateCw } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { useOffline } from "@/lib/offline/sw-client";

/**
 * The service worker shows this page in place of one that isn't saved. When the
 * connection comes back, load the page the student actually asked for.
 */
export function Reconnect() {
  const online = useOffline((s) => s.online);
  const wasOffline = useRef(false);
  useEffect(() => {
    if (!online) {
      wasOffline.current = true;
      return;
    }
    if (wasOffline.current && window.location.pathname !== "/offline") window.location.reload();
  }, [online]);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary" onClick={() => window.location.reload()}>
        <RotateCw /> Try again
      </Button>
      <span className="text-[13px] text-muted">{online ? "You're back online." : "This page will load automatically when you're back online."}</span>
    </div>
  );
}
