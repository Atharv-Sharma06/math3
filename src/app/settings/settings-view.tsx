"use client";

import { useRef, useState, type ReactNode } from "react";
import { Download, Upload } from "lucide-react";
import { PageHeader } from "@/components/shell/page-header";
import { OfflinePanel } from "@/components/offline/offline-panel";
import { downloadProgress } from "@/components/shell/export-progress";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { Input, Label, Select } from "@/components/ui/input";
import { Panel } from "@/components/ui/panel";
import { Segmented } from "@/components/ui/segmented";
import { Switch } from "@/components/ui/switch";
import { DIFFICULTY_LEVELS, type Difficulty } from "@/lib/questions/types";
import { useStudy } from "@/lib/store/store";
import type { Settings } from "@/lib/store/types";

function Row({ title, description, htmlFor, children }: { title: string; description?: ReactNode; htmlFor?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 border-t border-border px-4 py-3.5 first:border-t-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <div className="min-w-0 sm:max-w-md">
        <Label htmlFor={htmlFor} className="text-sm text-fg">
          {title}
        </Label>
        {description && <p className="mt-0.5 text-[13px] text-muted">{description}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function Section({ id, title, description, children }: { id: string; title: string; description?: ReactNode; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-2.5">
      <div>
        <h2 id={id} className="text-[15px] font-semibold text-fg">
          {title}
        </h2>
        {description && <p className="mt-0.5 max-w-2xl text-[13px] text-muted">{description}</p>}
      </div>
      <Panel>{children}</Panel>
    </section>
  );
}

function PreferencesSection({ settings }: { settings: Settings }) {
  const update = useStudy((s) => s.updateSettings);
  const [name, setName] = useState(settings.name);
  const [goal, setGoal] = useState(String(settings.dailyGoalMinutes));

  // Re-seed the text fields when the stored values change from elsewhere (import, reset).
  const [seen, setSeen] = useState({ name: settings.name, goal: settings.dailyGoalMinutes });
  if (seen.name !== settings.name || seen.goal !== settings.dailyGoalMinutes) {
    setSeen({ name: settings.name, goal: settings.dailyGoalMinutes });
    setName(settings.name);
    setGoal(String(settings.dailyGoalMinutes));
  }

  const commitName = () => {
    const v = name.trim().slice(0, 60);
    setName(v);
    if (v !== settings.name) update({ name: v });
  };
  const commitGoal = () => {
    const n = goal.trim() === "" ? NaN : Math.round(Number(goal));
    const v = Number.isFinite(n) ? Math.min(240, Math.max(5, n)) : settings.dailyGoalMinutes;
    setGoal(String(v));
    if (v !== settings.dailyGoalMinutes) update({ dailyGoalMinutes: v });
  };

  return (
    <Section id="prefs" title="Preferences">
      <Row title="Name" description="Optional. Used only to greet you on this device." htmlFor="set-name">
        <Input
          id="set-name"
          value={name}
          maxLength={60}
          placeholder="Your name"
          autoComplete="off"
          className="w-full sm:w-56"
          onChange={(e) => setName(e.target.value)}
          onBlur={commitName}
          onKeyDown={(e) => e.key === "Enter" && commitName()}
        />
      </Row>
      <Row title="Theme" description="System follows your device setting.">
        <Segmented
          ariaLabel="Theme"
          value={settings.theme}
          onChange={(theme) => update({ theme })}
          options={[
            { value: "system", label: "System" },
            { value: "light", label: "Light" },
            { value: "dark", label: "Dark" },
          ]}
        />
      </Row>
      <Row title="Reduced motion" description="Turns off animations and transitions. System follows your device setting.">
        <Segmented
          ariaLabel="Reduced motion"
          value={settings.reducedMotion}
          onChange={(reducedMotion) => update({ reducedMotion })}
          options={[
            { value: "system", label: "System" },
            { value: "on", label: "On" },
            { value: "off", label: "Off" },
          ]}
        />
      </Row>
      <Row
        title="Default practice difficulty"
        description="Adaptive picks the level from your mastery of each skill. A fixed level is used for every question."
        htmlFor="set-difficulty"
      >
        <Select
          id="set-difficulty"
          className="w-full sm:w-56"
          value={String(settings.defaultDifficulty)}
          onChange={(e) => {
            const v = e.target.value;
            update({ defaultDifficulty: v === "adaptive" ? "adaptive" : (Number(v) as Difficulty) });
          }}
        >
          <option value="adaptive">Adaptive</option>
          {DIFFICULTY_LEVELS.map((d) => (
            <option key={d.level} value={d.level}>
              {d.level}. {d.label}
            </option>
          ))}
        </Select>
      </Row>
      <Row
        title="Math input"
        description="Plain text is typed like a calculator, for example x^2 + 3x. The visual editor shows typeset math as you type and has an on-screen keyboard."
      >
        <Segmented
          ariaLabel="Math input mode"
          value={settings.mathEditor ? "visual" : "plain"}
          onChange={(v) => update({ mathEditor: v === "visual" })}
          options={[
            { value: "plain", label: "Plain text" },
            { value: "visual", label: "Visual editor" },
          ]}
        />
      </Row>
      <Row title="Show timer" description="Show elapsed time while you practice and take exams.">
        <Switch checked={settings.showTimer} onChange={(showTimer) => update({ showTimer })} label={settings.showTimer ? "On" : "Off"} />
      </Row>
      <Row title="Daily goal" description="Minutes of study per day, from 5 to 240." htmlFor="set-goal">
        <div className="flex items-center gap-2">
          <Input
            id="set-goal"
            type="number"
            inputMode="numeric"
            min={5}
            max={240}
            step={5}
            value={goal}
            className="w-24 tabular-nums"
            onChange={(e) => setGoal(e.target.value)}
            onBlur={commitGoal}
            onKeyDown={(e) => e.key === "Enter" && commitGoal()}
          />
          <span className="text-[13px] text-muted">minutes</span>
        </div>
      </Row>
    </Section>
  );
}

function TutorSection({ settings }: { settings: Settings }) {
  const update = useStudy((s) => s.updateSettings);
  const t = settings.tutor;
  return (
    <Section
      id="tutor"
      title="AI tutor (optional)"
      description="Everything in this app works without it: lessons, practice, hints, worked solutions, exams and review are all built in. The AI tutor only adds a chat-style explanation of a problem you are stuck on."
    >
      <div className="border-b border-border px-4 py-3.5 text-[13px] text-muted">
        The tutor needs the site owner to set an <code className="rounded bg-surface-2 px-1 py-px font-mono text-[12px] text-fg-2">ANTHROPIC_API_KEY</code> on the
        server. The key is never stored in or sent to your browser. If the owner has not set one, these switches have no effect and the tutor stays unavailable.
      </div>
      <Row title="Enable AI tutor" description="Show the tutor option on practice and lesson questions when the server has a key.">
        <Switch
          checked={t.aiEnabled}
          onChange={(aiEnabled) => update({ tutor: aiEnabled ? { ...t, aiEnabled } : { aiEnabled: false, consent: false, shareProgress: false } })}
          label={t.aiEnabled ? "On" : "Off"}
        />
      </Row>
      <Row
        title="Send my current problem and attempts"
        description="When you ask the tutor for help, the text of the current question and the answers you entered for it are sent to Anthropic, the AI provider, to generate a reply. Nothing is sent until you ask, and nothing else about you is included unless you turn on the next option."
      >
        <Switch
          checked={t.consent}
          onChange={(consent) => update({ tutor: consent ? { ...t, consent } : { ...t, consent: false, shareProgress: false } })}
          label={t.consent ? "I agree" : "Off"}
        />
      </Row>
      <Row
        title="Share a summary of my progress"
        description="Also sends a short summary of which skills you have mastered or find hard, so the tutor can pitch its help at your level. Off by default. Requires the permission above."
      >
        <Switch
          checked={t.shareProgress}
          onChange={(shareProgress) => update({ tutor: { ...t, shareProgress } })}
          label={t.shareProgress ? "On" : "Off"}
        />
      </Row>
      {t.aiEnabled && !t.consent && (
        <p className="border-t border-border px-4 py-3 text-[13px] text-warning">
          The tutor is enabled but has no permission to send your problem, so it will not run until you agree above.
        </p>
      )}
    </Section>
  );
}

function DataSection() {
  const importJson = useStudy((s) => s.importJson);
  const resetAll = useStudy((s) => s.resetAll);
  const fileRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [resetting, setResetting] = useState(false);

  const onExport = () => {
    const file = downloadProgress();
    setStatus({ tone: "ok", text: `Downloaded ${file}.` });
  };

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const res = importJson(await file.text());
      setStatus(res.ok ? { tone: "ok", text: `Imported ${file.name}. Your progress was replaced with the contents of that file.` } : { tone: "error", text: res.error });
    } catch {
      setStatus({ tone: "error", text: "That file could not be read." });
    } finally {
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const onReset = async () => {
    setResetting(true);
    try {
      await resetAll();
      setConfirmOpen(false);
      setStatus({ tone: "ok", text: "All progress was erased from this device." });
    } finally {
      setResetting(false);
    }
  };

  return (
    <Section
      id="data"
      title="Your data"
      description="Your progress is stored only in this browser (IndexedDB). It is never uploaded, and there is no account. Clearing site data, switching browsers or using a private window starts you fresh, so export a backup now and then."
    >
      <Row title="Export progress" description="Download everything (attempts, mastery, flashcards, exams, settings) as a JSON file.">
        <Button onClick={onExport}>
          <Download /> Export
        </Button>
      </Row>
      <Row title="Import progress" description="Load a file exported from this app. This replaces the progress on this device.">
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          id="import-file"
          aria-label="Choose a progress file to import"
          onChange={(e) => void onFile(e.target.files?.[0])}
        />
        <Button onClick={() => fileRef.current?.click()}>
          <Upload /> Choose file
        </Button>
      </Row>
      <Row title="Reset all progress" description="Erase attempts, mastery, mistakes, flashcards, exams, plans and settings from this device. This cannot be undone.">
        <Button variant="danger" onClick={() => setConfirmOpen(true)}>
          Reset
        </Button>
      </Row>
      <div aria-live="polite" className="empty:hidden">
        {status && (
          <p className={`border-t border-border px-4 py-3 text-[13px] ${status.tone === "ok" ? "text-success" : "text-danger"}`}>
            {status.tone === "error" ? "Import failed: " : ""}
            {status.text}
          </p>
        )}
      </div>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent title="Reset all progress?" description="This permanently erases everything stored on this device, including your settings.">
          <p className="text-[13px] text-fg-2">Export a backup first if you might want it back.</p>
          <div className="mt-4 flex justify-end gap-2">
            <DialogClose asChild>
              <Button>Cancel</Button>
            </DialogClose>
            <Button variant="danger" onClick={() => void onReset()} disabled={resetting}>
              {resetting ? "Erasing" : "Erase everything"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </Section>
  );
}

export function SettingsView() {
  const hydrated = useStudy((s) => s.hydrated);
  const settings = useStudy((s) => s.settings);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 md:px-6 md:py-10">
      <PageHeader title="Settings" description="Preferences are saved on this device and apply right away." />
      {!hydrated ? (
        <p className="text-sm text-muted" role="status">
          Loading your settings.
        </p>
      ) : (
        <div className="grid gap-8">
          <PreferencesSection settings={settings} />
          <TutorSection settings={settings} />
          <Section
            id="offline"
            title="Offline access"
            description="Study without internet. The main screens are saved automatically after your first visit; download the rest to have every lesson and lab tool available offline."
          >
            <OfflinePanel />
          </Section>
          <DataSection />
        </div>
      )}
    </div>
  );
}
