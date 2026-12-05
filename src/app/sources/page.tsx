import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import type { ReactNode } from "react";
import { PageHeader } from "@/components/shell/page-header";
import { Badge } from "@/components/ui/badge";
import { Panel } from "@/components/ui/panel";
import { COURSE_SOURCES, LESSONS, UNITS, lessonsForUnit } from "@/lib/curriculum";
import { COVERAGE_GAPS, SOURCE_DISCREPANCIES } from "@/lib/curriculum/source-notes.generated";
import { GUIDE_ADDED_COVERAGE, GUIDE_FINDINGS, STUDY_GUIDE } from "@/lib/curriculum/study-guide-audit";
import {
  CALCULATOR_NOTE,
  DOMAIN_WEIGHTS,
  EOC_FACTS,
  NOT_VERIFIED,
  RELEASED_FORM_URL,
  SPEC_URL,
  STANDARDS,
  STANDARDS_SOURCE_URL,
} from "./eoc-facts";

export const metadata: Metadata = {
  title: "Sources and notes",
  description: "What this study platform is built from, what was and was not inspected, and where it corrects its sources.",
};

const SEVERITY: Record<string, { label: string; tone: "danger" | "warning" | "neutral" | "outline" }> = {
  error: { label: "Error", tone: "danger" },
  "missing-qualification": { label: "Missing qualification", tone: "warning" },
  typo: { label: "Typo or notation", tone: "neutral" },
  ambiguity: { label: "Ambiguity", tone: "outline" },
  alignment: { label: "Differs from class", tone: "outline" },
};
const GUIDE_SEVERITY_ORDER = ["error", "missing-qualification", "ambiguity", "alignment", "typo"];
const SEVERITY_ORDER = ["error", "missing-qualification", "typo", "ambiguity"];

const QUALIFICATIONS: { title: string; body: string }[] = [
  {
    title: "Period uses the absolute value of b",
    body: "For y = a sin(bx) + d and y = a cos(bx) + d, the period is 2π / |b| (360° / |b| in degrees). A negative b reflects the graph but does not give a negative period. Amplitude is likewise |a|.",
  },
  {
    title: "Inverses need a one-to-one function or a restricted domain",
    body: "A function has an inverse function only if it passes the horizontal line test. Quadratics, absolute values and even-degree polynomials fail it, so the inverse is only a function after restricting the domain (for example x ≥ 0 for y = x²). Domain and range swap between a function and its inverse.",
  },
  {
    title: "Slant height depends on the solid",
    body: "The slant height of a cone is the distance along the side from apex to rim, l = √(r² + h²). For a regular pyramid it is measured from the apex to the midpoint of a base edge, so it is the hypotenuse of a right triangle with the pyramid's height and the base's apothem (half the edge for a square base), and it is not the lateral edge. It is never the same thing as the height.",
  },
  {
    title: "Holes versus vertical asymptotes depend on remaining multiplicity",
    body: "Cancel common factors first. A zero of the denominator that cancels completely is a hole. A zero that is still left in the denominator after cancelling is a vertical asymptote. When a factor appears more often in the denominator than the numerator, the leftover power decides: the asymptote remains, and its sign behavior depends on whether the leftover power is odd or even.",
  },
  {
    title: "Sampling and confidence-interval assumptions",
    body: "Margin of error and confidence-interval formulas assume a random sample (or randomized experiment), independent observations, and a large enough sample for the sampling distribution to be roughly normal. A margin of error measures sampling variability only. It does not account for bias from convenience samples, nonresponse or poorly worded questions, and it does not make a biased sample trustworthy.",
  },
  {
    title: "Solving rational and logarithmic equations requires a check",
    body: "Multiplying through by a variable expression, or taking logs of both sides, can introduce extraneous solutions. Always substitute back and reject any value that makes a denominator zero or a log argument non-positive.",
  },
  {
    title: "Domain restrictions on radicals and logarithms",
    body: "A square root needs a non-negative radicand and a logarithm needs a positive argument, with base b > 0 and b ≠ 1. Answers to equations and the stated domain of a function must respect these.",
  },
];

function Section({ id, title, intro, children }: { id: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-12 scroll-mt-16">
      <h2 id={id} className="text-lg font-semibold tracking-tight text-fg">
        {title}
      </h2>
      {intro && <div className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted">{intro}</div>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

function ExtLink({ href, children, tap }: { href: string; children: ReactNode; tap?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex max-w-full items-center gap-1 text-accent-text underline-offset-2 [overflow-wrap:anywhere] hover:underline${tap ? " max-md:min-h-9" : ""}`}
    >
      {children}
      <ExternalLink className="size-3 shrink-0" aria-hidden />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

function Summary({ children }: { children: ReactNode }) {
  return (
    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-4 py-3 text-sm font-medium text-fg hover:bg-surface-2 [&::-webkit-details-marker]:hidden">
      {children}
    </summary>
  );
}

export default function SourcesPage() {
  const allResources = LESSONS.flatMap((l) => l.resources);
  const inspected = allResources.filter((r) => r.inspected).length;
  const notInspected = allResources.length - inspected;
  const byMethod = (m: string) => allResources.filter((r) => r.inspected && r.method === m).length;

  const discByUnit = UNITS.map((u) => ({
    unit: u,
    items: SOURCE_DISCREPANCIES.filter((d) => d.unitId === u.id).sort(
      (a, b) => SEVERITY_ORDER.indexOf(a.severity) - SEVERITY_ORDER.indexOf(b.severity),
    ),
  }));
  const gapsByUnit = UNITS.map((u) => ({ unit: u, items: COVERAGE_GAPS.filter((g) => g.unitId === u.id) }));
  const sevCount = (s: string) => SOURCE_DISCREPANCIES.filter((d) => d.severity === s).length;

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 md:px-6 md:py-10">
      <PageHeader
        title="Sources and notes"
        description="What this platform is built from, what was and was not read, and every place it corrects or goes beyond the course materials."
      />

      <Section id="overview" title="Where the course content comes from">
        <div className="max-w-3xl space-y-3 text-sm leading-relaxed text-fg-2">
          <p>
            The order of lessons, the notation, the methods and the kinds of problems follow Mr. Gloade&rsquo;s NC Math 3 Honors course site:{" "}
            <ExtLink href={COURSE_SOURCES.site}>{COURSE_SOURCES.site.replace(/^https?:\/\//, "")}</ExtLink>. Its notes, keys, homework, slides, review packets
            and syllabus were read to decide what to teach and how to phrase it.
          </p>
          <p>
            Nothing is copied from those files. Every explanation, example and practice question here is original and written for this app, so it matches how
            the class does the math without reproducing the teacher&rsquo;s documents.
          </p>
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["Lessons", LESSONS.length],
            ["Resources listed", allResources.length],
            ["Read", inspected],
            ["Not read", notInspected],
          ].map(([k, v]) => (
            <Panel key={k as string} className="px-4 py-3">
              <dt className="text-[13px] text-muted">{k}</dt>
              <dd className="mt-0.5 text-xl font-semibold tabular-nums text-fg">{v}</dd>
            </Panel>
          ))}
        </dl>
        <p className="mt-3 text-[13px] text-muted">
          Of the {inspected} resources that were read, {byMethod("text")} were read from extracted text, {byMethod("visual")} by visually reading the scanned
          pages and {byMethod("text+visual")} with both.
        </p>
      </Section>

      <Section
        id="inspected"
        title="What was inspected, lesson by lesson"
        intro="Every resource linked from each lesson page is listed. A resource marked not read was not used as evidence, and the reason is given. Content for those lessons relies on the resources that were read, on the unit review materials and on standard course content, and is flagged as supplemental where it goes beyond the teacher's materials."
      >
        <div className="grid gap-2">
          {UNITS.map((u) => {
            const lessons = lessonsForUnit(u.id);
            const res = lessons.flatMap((l) => l.resources);
            const read = res.filter((r) => r.inspected).length;
            return (
              <details key={u.id} className="group rounded-lg border border-border bg-surface open:bg-surface">
                <Summary>
                  <span>
                    Unit {u.number}: {u.title}
                  </span>
                  <span className="shrink-0 text-[13px] font-normal tabular-nums text-muted">
                    {read} of {res.length} read
                  </span>
                </Summary>
                <div className="border-t border-border px-4 py-3">
                  <p className="mb-3 text-[13px] text-muted">
                    <ExtLink href={u.sourceUrl} tap>Teacher&rsquo;s unit page</ExtLink>
                  </p>
                  <ul className="grid gap-4">
                    {lessons.map((l) => (
                      <li key={l.id}>
                        <p className="text-[13px] font-medium text-fg">
                          {l.day}: {l.title}
                        </p>
                        {l.resources.length === 0 ? (
                          <p className="mt-1 text-[13px] text-muted">No linked resources on the lesson page.</p>
                        ) : (
                          <ul className="mt-1.5 grid gap-1">
                            {l.resources.map((r) => (
                              <li key={r.url + r.name} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[13px]">
                                <Badge tone={r.inspected ? "success" : "warning"}>{r.inspected ? "Read" : "Not read"}</Badge>
                                <ExtLink href={r.url} tap>{r.name}</ExtLink>
                                <span className="text-muted">
                                  {r.inspected
                                    ? r.method === "text+visual"
                                      ? "text and visual reading"
                                      : r.method === "visual"
                                        ? "read visually"
                                        : "read as text"
                                    : r.reason ?? "not opened"}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            );
          })}
        </div>
      </Section>

      <Section
        id="study-guide"
        title="Audit of your study guide"
        intro={
          <>
            <p>
              Your &ldquo;{STUDY_GUIDE.title}&rdquo; was read in full and every worked example and practice answer was recomputed ({STUDY_GUIDE.numericChecks.correct} of{" "}
              {STUDY_GUIDE.numericChecks.checked} numeric results are correct). {STUDY_GUIDE.summary}
            </p>
            <p className="mt-2">
              The guide itself is not changed. Each finding below says what the guide says, what is wrong or missing, and what the app teaches instead; the
              corrections also appear in the matching lessons under &ldquo;Correction to source material&rdquo;.
            </p>
          </>
        }
      >
        <ul className="grid gap-3">
          {[...GUIDE_FINDINGS]
            .sort((a, b) => GUIDE_SEVERITY_ORDER.indexOf(a.severity) - GUIDE_SEVERITY_ORDER.indexOf(b.severity))
            .map((f) => {
              const sev = SEVERITY[f.severity] ?? { label: f.severity, tone: "neutral" as const };
              return (
                <li key={f.id}>
                  <Panel className="grid gap-1.5 px-4 py-3 text-[13px] leading-relaxed">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={sev.tone}>{sev.label}</Badge>
                      <span className="text-muted">{f.location}</span>
                    </div>
                    <p className="text-fg-2">
                      <span className="font-medium text-fg">The guide says. </span>&ldquo;{f.quote}&rdquo;
                    </p>
                    <p className="text-fg-2">
                      <span className="font-medium text-fg">Issue. </span>
                      {f.issue}
                    </p>
                    <p className="text-fg-2">
                      <span className="font-medium text-fg">What to use instead. </span>
                      {f.correction}
                    </p>
                    {f.lessonIds.length > 0 && (
                      <p className="flex flex-wrap gap-x-3 gap-y-1">
                        {f.lessonIds.map((id) => {
                          const l = LESSONS.find((x) => x.id === id);
                          return l ? (
                            <a key={id} href={`/learn/${id}`} className="inline-flex min-h-9 items-center text-accent-text underline-offset-2 hover:underline sm:min-h-0">
                              {l.title}
                            </a>
                          ) : null;
                        })}
                      </p>
                    )}
                  </Panel>
                </li>
              );
            })}
        </ul>
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-fg">Practice added for topics in your guide</h3>
          <p className="mt-1 text-[13px] text-muted">
            These appear in the guide but not in Mr. Gloade&rsquo;s notes, so they are taught as labeled supplemental sections with their own practice.
          </p>
          <ul className="mt-2 grid gap-1 text-[13px]">
            {GUIDE_ADDED_COVERAGE.map((c) => {
              const l = LESSONS.find((x) => x.id === c.lessonId);
              return (
                <li key={c.topic} className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-fg">{c.topic}</span>
                  {l && (
                    <a href={`/learn/${l.id}`} className="text-accent-text underline-offset-2 hover:underline">
                      {l.title}
                    </a>
                  )}
                  <a href={`/practice?skill=${c.skillId}`} className="text-accent-text underline-offset-2 hover:underline">
                    Practice
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-fg">Qualifications the app enforces everywhere</h3>
          <ul className="mt-2 grid gap-3">
            {QUALIFICATIONS.map((q) => (
              <li key={q.title}>
                <Panel className="px-4 py-3">
                  <p className="text-sm font-medium text-fg">{q.title}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-fg-2">{q.body}</p>
                </Panel>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section
        id="discrepancies"
        title="Corrections to the teacher's materials"
        intro={`While reading the notes, keys and homework, ${SOURCE_DISCREPANCIES.length} places were found that are wrong, ambiguous or missing a needed condition. They are listed here and corrected in the app, never silently. ${sevCount("error")} are errors, ${sevCount("missing-qualification")} lack a qualification, ${sevCount("typo")} are typos or notation slips and ${sevCount("ambiguity")} are ambiguities. Findings come from the materials as read, so a scanned key that was read visually may contain a misreading on our side.`}
      >
        <div className="grid gap-2">
          {discByUnit.map(({ unit, items }) => (
            <details key={unit.id} className="rounded-lg border border-border bg-surface">
              <Summary>
                <span>
                  Unit {unit.number}: {unit.title}
                </span>
                <span className="shrink-0 text-[13px] font-normal tabular-nums text-muted">{items.length} found</span>
              </Summary>
              <ul className="grid gap-3 border-t border-border px-4 py-3">
                {items.length === 0 && <li className="text-[13px] text-muted">None recorded.</li>}
                {items.map((d, i) => {
                  const sev = SEVERITY[d.severity] ?? { label: d.severity, tone: "neutral" as const };
                  return (
                    <li key={i} className="grid gap-1 border-b border-border pb-3 text-[13px] leading-relaxed last:border-b-0 last:pb-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone={sev.tone}>{sev.label}</Badge>
                        <span className="text-muted">{d.location}</span>
                      </div>
                      <p className="text-fg-2">
                        <span className="font-medium text-fg">Issue. </span>
                        {d.issue}
                      </p>
                      <p className="text-fg-2">
                        <span className="font-medium text-fg">Correction. </span>
                        {d.correction}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </details>
          ))}
        </div>
      </Section>

      <Section
        id="notes-videos"
        title="Notes from scratch and videos"
        intro="The Notes pages are written for a student starting from zero. They are original explanations that follow Mr. Gloade's lessons and notation; the 18 &ldquo;Math from zero&rdquo; topics before Unit 1 are extra material, not part of his course."
      >
        <ul className="grid gap-2 text-[14px] leading-relaxed text-fg-2">
          <li>
            Every video is by <ExtLink href="https://www.youtube.com/@TheOrganicChemistryTutor">The Organic Chemistry Tutor</ExtLink> on YouTube, chosen
            by matching the topic against the channel&apos;s video titles and descriptions. Each one was checked to be public, playable without a channel
            membership and allowed to be embedded. The videos themselves were not watched, so each note says what a video covers based on its title and
            description.
          </li>
          <li>
            Videos play from YouTube (using its privacy-enhanced youtube-nocookie.com player) only after you press play; the thumbnail is loaded from
            YouTube when a notes page opens. Videos need an internet connection; the notes work offline.
          </li>
        </ul>
      </Section>

      <Section
        id="gaps"
        title="Coverage gaps and supplemental content"
        intro="Topics the teacher's materials do not cover, or cover only briefly, but that the course standards or the end-of-course exam can reach. Lessons, practice and flashcards for these are added and labeled supplemental so you can tell them apart from what was taught in class."
      >
        <div className="grid gap-2">
          {gapsByUnit.map(({ unit, items }) => (
            <details key={unit.id} className="rounded-lg border border-border bg-surface">
              <Summary>
                <span>
                  Unit {unit.number}: {unit.title}
                </span>
                <span className="shrink-0 text-[13px] font-normal tabular-nums text-muted">{items.length} gaps</span>
              </Summary>
              <ul className="grid gap-2 border-t border-border px-4 py-3">
                {items.length === 0 && <li className="text-[13px] text-muted">None recorded.</li>}
                {items.map((g, i) => (
                  <li key={i} className="flex gap-2.5 text-[13px] leading-relaxed text-fg-2">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-faint" aria-hidden />
                    <span>{g.gap}</span>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </Section>

      <Section
        id="eoc"
        title="NC Math 3 end-of-course exam facts"
        intro={
          <>
            Facts about the state exam, with the document each came from. &ldquo;Verified&rdquo; means it was read in an NC Department of Public Instruction document.
            &ldquo;Likely&rdquo; means it came from a sample report or a secondary source and was not independently confirmed. Primary documents:{" "}
            <ExtLink href={SPEC_URL}>test specifications</ExtLink> and <ExtLink href={RELEASED_FORM_URL}>released form</ExtLink>.
          </>
        }
      >
        <ul className="grid gap-2.5">
          {EOC_FACTS.map((f, i) => (
            <li key={i} className="flex gap-3 text-[13px] leading-relaxed text-fg-2">
              <Badge tone={f.status === "verified" ? "success" : "warning"} className="mt-0.5 h-fit shrink-0">
                {f.status === "verified" ? "Verified" : "Likely"}
              </Badge>
              <span>
                {f.text} <ExtLink href={f.url}>Source</ExtLink>
              </span>
            </li>
          ))}
        </ul>

        <h3 className="mt-7 text-sm font-semibold text-fg">Domain weights</h3>
        <table className="mt-2 w-full max-w-md text-[13px]">
          <caption className="sr-only">Share of operational items by domain</caption>
          <thead>
            <tr className="border-b border-border text-left text-muted">
              <th scope="col" className="py-1.5 pr-4 font-medium">Domain</th>
              <th scope="col" className="py-1.5 font-medium">Share of items</th>
            </tr>
          </thead>
          <tbody>
            {DOMAIN_WEIGHTS.map((d) => (
              <tr key={d.domain} className="border-b border-border last:border-b-0">
                <td className="py-1.5 pr-4 text-fg-2">{d.domain}</td>
                <td className="py-1.5 tabular-nums text-fg">{d.range}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3 className="mt-7 text-sm font-semibold text-fg">Calculator policy</h3>
        <p className="mt-1 max-w-3xl text-[13px] leading-relaxed text-fg-2">{CALCULATOR_NOTE}</p>

        <details className="mt-7 rounded-lg border border-border bg-surface">
          <Summary>
            <span>Standards by code ({STANDARDS.length})</span>
            <span className="shrink-0 text-[13px] font-normal text-muted">Likely, paraphrased</span>
          </Summary>
          <div className="border-t border-border px-4 py-3">
            <p className="mb-3 text-[13px] text-muted">
              Codes were partly confirmed against the released form&rsquo;s answer table. The descriptions are paraphrased from a{" "}
              <ExtLink href={STANDARDS_SOURCE_URL}>third-party list</ExtLink>, not NCDPI text, and the unit column is our own mapping.
            </p>
            <div className="relative overflow-x-auto">
              <table className="w-full min-w-[560px] text-[13px]">
                <caption className="sr-only">NC Math 3 standards</caption>
                <thead>
                  <tr className="border-b border-border text-left text-muted">
                    <th scope="col" className="py-1.5 pr-3 font-medium">Code</th>
                    <th scope="col" className="py-1.5 pr-3 font-medium">Summary</th>
                    <th scope="col" className="py-1.5 font-medium">Units</th>
                  </tr>
                </thead>
                <tbody>
                  {STANDARDS.map((s) => (
                    <tr key={s.code} className="border-b border-border align-top last:border-b-0">
                      <td className="whitespace-nowrap py-1.5 pr-3 font-mono text-[12px] text-fg">{s.code.replace("NC.M3.", "")}</td>
                      <td className="py-1.5 pr-3 text-fg-2">{s.summary}</td>
                      <td className="whitespace-nowrap py-1.5 text-muted">{s.units.join(", ")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </details>

        <h3 className="mt-7 text-sm font-semibold text-fg">Not verified</h3>
        <ul className="mt-1.5 grid gap-1 text-[13px] text-fg-2">
          {NOT_VERIFIED.map((n) => (
            <li key={n} className="flex gap-2.5">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-faint" aria-hidden />
              {n}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="disclaimer" title="Disclaimer">
        <div className="max-w-3xl space-y-3 text-sm leading-relaxed text-fg-2">
          <p>
            Every question in this app is original practice material written for it. None of it is an official NC end-of-course item, and none of it comes from a
            released exam, from the teacher&rsquo;s files or from a textbook.
          </p>
          <p>
            This is an independent, unofficial study tool. It is not affiliated with or endorsed by Mr. Gloade, the school, the NC Department of Public
            Instruction or any testing program. Doing well here does not guarantee a score on any class test or on the state exam. When this app and your teacher
            disagree, follow your teacher, and use the corrections above to see where we think a source needs care.
          </p>
        </div>
      </Section>
    </div>
  );
}
