"use client";

import { ExternalLink, Play, WifiOff } from "lucide-react";
import { useState } from "react";
import { MathText } from "@/components/math/math-text";
import type { NoteVideo } from "@/lib/content/notes-types";
import { useOffline } from "@/lib/offline/sw-client";
import { cn } from "@/lib/utils";

export const VIDEO_CHANNEL = "The Organic Chemistry Tutor";

const pad = (n: number) => String(n).padStart(2, "0");

/** 754 → "12:34", 3725 → "1:02:05". */
export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return h ? `${h}:${pad(m)}:${pad(s % 60)}` : `${m}:${pad(s % 60)}`;
}

export function youtubeWatchUrl(v: Pick<NoteVideo, "youtubeId" | "start">): string {
  return `https://www.youtube.com/watch?v=${v.youtubeId}${v.start ? `&t=${v.start}s` : ""}`;
}

export function youtubeEmbedUrl(v: Pick<NoteVideo, "youtubeId" | "start">): string {
  return `https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0${v.start ? `&start=${v.start}` : ""}`;
}

/**
 * 16:9 player. Nothing is loaded from YouTube except the thumbnail until the
 * student presses play; offline it says so instead of showing a broken frame.
 */
export function VideoPlayer({ video, className }: { video: NoteVideo; className?: string }) {
  const [playing, setPlaying] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);
  const online = useOffline((s) => s.online);

  return (
    <div className={cn("no-print relative aspect-video w-full overflow-hidden bg-surface-3", className)}>
      {/* Once started, keep the player even if the connection drops; it buffers on its own. */}
      {playing ? (
        <iframe
          src={youtubeEmbedUrl(video)}
          title={video.title}
          className="absolute inset-0 size-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          disabled={!online}
          aria-label={online ? `Play video: ${video.title}` : `Video needs an internet connection: ${video.title}`}
          className="group absolute inset-0 flex size-full items-center justify-center text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed"
        >
          {online && !thumbFailed && (
            // A plain <img>: YouTube thumbnails are external and must not go through the image optimizer.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              decoding="async"
              onError={() => setThumbFailed(true)}
              className="absolute inset-0 size-full object-cover"
            />
          )}
          <span className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/15" aria-hidden />
          {online ? (
            <span className="relative flex size-14 items-center justify-center rounded-full bg-black/70 text-white shadow-pop transition-transform group-hover:scale-105" aria-hidden>
              <Play className="ml-0.5 size-6 fill-current" />
            </span>
          ) : (
            <span className="relative flex max-w-[80%] flex-col items-center gap-2 text-center text-[13.5px] font-medium text-white">
              <WifiOff className="size-5" aria-hidden />
              Videos need an internet connection. The notes below work offline.
            </span>
          )}
          <span className="absolute bottom-2 right-2 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[12px] tabular-nums text-white" aria-hidden>
            {formatDuration(video.seconds)}
          </span>
        </button>
      )}
    </div>
  );
}

/** Player plus title, channel, length and what the video covers. */
export function VideoCard({ video, featured }: { video: NoteVideo; featured?: boolean }) {
  return (
    <figure className="overflow-hidden rounded-lg border border-border bg-surface">
      <VideoPlayer video={video} />
      <figcaption className={cn("px-4 py-3", featured && "sm:px-5 sm:py-4")}>
        <p className={cn("font-medium leading-snug text-fg", featured ? "text-[16px]" : "text-[14.5px]")}>{video.title}</p>
        <p className="mt-0.5 text-[12.5px] text-muted">
          {VIDEO_CHANNEL} · YouTube · {formatDuration(video.seconds)}
          {video.start ? ` · starts at ${formatDuration(video.start)}` : ""}
        </p>
        <div className="notes-prose mt-2 text-[14.5px] leading-[1.55] text-fg-2">
          <MathText>{video.why}</MathText>
        </div>
        <a
          href={youtubeWatchUrl(video)}
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-flex items-center gap-1 text-[13px] text-accent-text underline-offset-4 hover:underline pointer-coarse:min-h-9"
        >
          Open on YouTube <ExternalLink className="size-3" aria-hidden />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <p className="hidden text-[12px] text-muted print:block">{youtubeWatchUrl(video)}</p>
      </figcaption>
    </figure>
  );
}
