"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { VIDEO_CHANNEL, VideoPlayer, formatDuration } from "@/components/notes/video";
import { Button } from "@/components/ui/button";
import type { NoteVideo } from "@/lib/content/notes-types";
import { noteHref } from "@/lib/notes";

export interface LessonNotesLink {
  noteId: string;
  video?: NoteVideo;
}

/** Top-of-lesson pointer to the video and the from-scratch notes for this topic. */
export function StartHere({ notes }: { notes: LessonNotesLink }) {
  const { video } = notes;
  return (
    <section aria-labelledby="l-start-h" className="no-print mt-6 overflow-hidden rounded-lg border border-border bg-surface shadow-card sm:flex">
      {video && <VideoPlayer video={video} className="shrink-0 sm:w-[300px]" />}
      <div className="flex min-w-0 flex-col justify-center gap-2 px-4 py-3.5">
        <h2 id="l-start-h" className="text-[13px] font-black uppercase tracking-[0.06em] text-accent-text">
          New to this topic? Start here
        </h2>
        <p className="text-[15px] leading-snug text-fg">
          {video ? "Watch the video, then read the notes. " : ""}The notes explain every word and every equation from the beginning, with worked examples.
        </p>
        {video && (
          <p className="text-[12.5px] text-muted">
            {video.title} · {VIDEO_CHANNEL} · {formatDuration(video.seconds)}
          </p>
        )}
        <div className="min-w-0">
          <Button asChild variant="primary" size="md" className="h-auto min-h-9.5 max-w-full whitespace-normal py-1.5 text-left">
            <Link href={noteHref(notes.noteId)}>
              Read the notes from scratch <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
