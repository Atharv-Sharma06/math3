/**
 * IndexedDB persistence (local-first). The whole study state is one record;
 * writes are debounced and flushed on page hide so progress survives refresh.
 */
import { openDB, type IDBPDatabase } from "idb";
import type { StudyState } from "./types";

const DB_NAME = "nc-math3-mastery";
const STORE = "kv";
const KEY = "study-state";

let dbPromise: Promise<IDBPDatabase> | null = null;

function db(): Promise<IDBPDatabase> {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, 1, {
      upgrade(d) {
        if (!d.objectStoreNames.contains(STORE)) d.createObjectStore(STORE);
      },
    });
  }
  return dbPromise;
}

export type LoadResult =
  | { status: "ok"; state: StudyState }
  | { status: "empty" }
  /** Couldn't read, or the data was written by a newer version: never overwrite it. */
  | { status: "error"; reason: "read" | "newer-version" };

export async function loadState(): Promise<LoadResult> {
  if (typeof indexedDB === "undefined") return { status: "empty" };
  let v: unknown;
  try {
    v = await (await db()).get(STORE, KEY);
  } catch {
    return { status: "error", reason: "read" };
  }
  if (v === undefined || v === null) return { status: "empty" };
  const version = (v as { version?: unknown }).version;
  if (version !== 1) return { status: "error", reason: "newer-version" };
  return { status: "ok", state: v as StudyState };
}

export async function saveState(state: StudyState): Promise<void> {
  if (typeof indexedDB === "undefined") return;
  await (await db()).put(STORE, state, KEY);
}

export async function clearState(): Promise<void> {
  if (typeof indexedDB === "undefined") return;
  await (await db()).delete(STORE, KEY);
}

/** Test helper: drop the cached connection. */
export function _resetDbForTests(): void {
  dbPromise = null;
}
