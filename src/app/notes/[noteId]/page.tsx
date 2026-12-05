import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NotesView } from "@/components/notes/notes-view";
import { getLessonContent } from "@/content/lessons";
import { NOTES, getNotes } from "@/content/notes";
import { getLesson } from "@/lib/curriculum";

type Props = { params: Promise<{ noteId: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return NOTES.map((n) => ({ noteId: n.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { noteId } = await params;
  const note = getNotes(noteId);
  return note ? { title: `${note.title} notes`, description: note.subtitle.replace(/\$/g, "") } : { title: "Notes not found" };
}

export default async function NotePage({ params }: Props) {
  const { noteId } = await params;
  const note = getNotes(noteId);
  if (!note) notFound();
  const hasLesson = !!getLesson(noteId) && !!getLessonContent(noteId);
  return <NotesView note={note} existingIds={NOTES.map((n) => n.id)} hasLesson={hasLesson} />;
}
