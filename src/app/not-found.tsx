import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-start gap-3 px-4 py-20 md:px-6">
      <p className="text-sm text-muted">Error 404</p>
      <h1 className="text-[24px] font-semibold leading-tight tracking-tight text-fg">That page is not on the graph</h1>
      <p className="text-sm leading-relaxed text-muted">
        The address may be mistyped, or the lesson or tool it pointed to has moved. Try the curriculum for lessons, or search with Ctrl K (Cmd K on a Mac).
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        <Button variant="primary" asChild>
          <Link href="/">Back to overview</Link>
        </Button>
        <Button asChild>
          <Link href="/curriculum">Browse the curriculum</Link>
        </Button>
        <Button asChild>
          <Link href="/lab">Math Laboratory</Link>
        </Button>
      </div>
    </div>
  );
}
