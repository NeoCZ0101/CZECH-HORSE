import { useMemo, useState, useSyncExternalStore } from "react";
import { activities, type Activity } from "@/lib/movement";

export type Entry = {
  date: string;
  activity: Activity;
  values: Record<string, string>;
};

const storageKey = "vlastni-smer:movement:v1";

function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  window.addEventListener(storageKey, refresh);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener(storageKey, refresh);
  };
}

function snapshot() {
  try {
    return localStorage.getItem(storageKey) ?? localStorage.getItem("vlastni-smer-progress") ?? "[]";
  } catch {
    return undefined;
  }
}

function parse(raw: string | null | undefined): Entry[] | null {
  try {
    const data = JSON.parse(raw ?? "[]");
    if (!Array.isArray(data)) return null;
    const entries: Entry[] = [];
    for (const item of data) {
      if (!item || typeof item.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(item.date)) return null;
      // The former nutrition journal stored one flat measurement per date.
      const { date, ...legacy } = item;
      const activity = item.activity ?? "measure";
      const values = item.values ?? legacy;
      if ((activity !== "measure" && !activities.includes(activity)) ||
        typeof values !== "object" || Array.isArray(values) ||
        !Object.values(values).every(value => typeof value === "string")) return null;
      entries.push({ date, activity, values });
    }
    return entries.sort((a, b) => b.date.localeCompare(a.date));
  } catch {
    return null;
  }
}

export function useMovementLog() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => null);
  const stored = useMemo(() => parse(raw), [raw]);
  const [temporary, setTemporary] = useState<Entry[] | null>(null);
  const entries = temporary ?? stored ?? [];

  function update(date: string, activity: Activity, values?: Entry["values"]) {
    const next = entries.filter(row => row.date !== date || row.activity !== activity);
    if (values) next.unshift({ date, activity, values });
    try {
      if (stored === null || raw === undefined) throw new Error("Storage unavailable");
      localStorage.setItem(storageKey, JSON.stringify(next));
      setTemporary(null);
      window.dispatchEvent(new Event(storageKey));
    } catch {
      setTemporary(next.sort((a, b) => b.date.localeCompare(a.date)));
    }
  }

  return { entries, update, ready: raw !== null, temporary: !!temporary || raw === undefined || stored === null };
}
