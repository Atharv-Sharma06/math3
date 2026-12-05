import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonView } from "@/components/lesson/lesson-view";
import { getNotes } from "@/content/notes";
import { LESSONS, getLesson } from "@/lib/curriculum";

type Props = { params: Promise<{ lessonId: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LESSONS.map((l) => ({ lessonId: l.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lessonId } = await params;
  const lesson = getLesson(lessonId);
  return lesson ? { title: lesson.title, description: lesson.summary } : { title: "Lesson not found" };
}

export default async function LessonPage({ params }: Props) {
  const { lessonId } = await params;
  if (!getLesson(lessonId)) notFound();
  // Only the main video and the note id cross to the client, not the whole note.
  const note = getNotes(lessonId);
  return <LessonView lessonId={lessonId} notes={note ? { noteId: note.id, video: note.videos[0] } : undefined} />;
}
