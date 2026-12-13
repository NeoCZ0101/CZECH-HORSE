"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, ChevronRight, CircleCheck, Pencil, Ruler, Trash2 } from "lucide-react";
import { useState } from "react";
import { activities, plans, type Activity, type Language } from "@/lib/movement";
import { useMovementLog, type Entry } from "./movement-log";

function localDay(day = new Date()) {
  return [day.getFullYear(), String(day.getMonth() + 1).padStart(2, "0"), String(day.getDate()).padStart(2, "0")].join("-");
}

const heading = "font-display text-2xl font-semibold text-forest-deep";
const input = "min-h-11 min-w-0 rounded-md border border-sand bg-surface px-3 text-base tabular-nums";
const icon = "grid size-10 shrink-0 place-items-center rounded-md text-forest hover:bg-mist";

function Progress({ entries, language, onMeasure }: { entries: Entry[]; language: Language; onMeasure: () => void }) {
  const cs = language === "cs";
  const locale = cs ? "cs-CZ" : "en-GB";
  const days = Array.from({ length: 7 }, (_, i) => {
    const day = new Date();
    day.setDate(day.getDate() - 6 + i);
    return day;
  });
  const workouts = entries.filter(row => row.activity !== "measure" && row.date >= localDay(days[0]) && row.date <= localDay());
  const measures = entries.filter(row => row.activity === "measure");
  return (
    <aside className="min-w-0 border-t border-sand pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
      <h2 className={heading}>{cs ? "Můj progres" : "My progress"}</h2>
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2 text-sm">
        <strong>{cs ? "Posledních 7 dní" : "Last 7 days"}</strong>
        <span className="text-muted">{cs ? "Tréninky" : "Workouts"}: {workouts.length}</span>
      </div>
      <ol className="mt-3 grid grid-cols-7 gap-1">
        {days.map(day => {
          const key = localDay(day);
          const labels = workouts.filter(row => row.date === key).map(row => plans[row.activity].name[language]);
          const text = day.toLocaleDateString(locale) + ": " + (labels.join(", ") || (cs ? "Bez tréninku" : "No workout"));
          return (
            <li key={key} title={text} className="grid justify-items-center gap-1 text-xs text-muted">
              <span className="sr-only">{text}</span>
              <span aria-hidden>{day.toLocaleDateString(locale, { weekday: "short" })}</span>
              <span aria-hidden className={`grid size-8 place-items-center rounded-full ${labels.length ? "bg-olive text-white" : "bg-mist text-forest"}`}>
                {labels.length ? <Check size={16} /> : day.getDate()}
              </span>
            </li>
          );
        })}
      </ol>
      <div className="mt-7 flex items-center gap-2 border-t border-sand pt-5">
        <Ruler size={18} aria-hidden className="text-olive" />
        <h3 className="font-semibold">{plans.measure.name[language]}</h3>
      </div>
      <dl className="my-4 space-y-3 text-sm">
        {plans.measure.fields.filter(f => f.id !== "height" && f.id !== "energy").map(field => {
          const [current, previous] = measures.filter(m => m.values[field.id]);
          const value = current?.values[field.id];
          const delta = previous ? Number(value) - Number(previous.values[field.id]) : 0;
          return (
            <div key={field.id} className="flex items-center justify-between gap-2">
              <dt>{field.label[language]}{current && <small className="ml-2 text-muted">{new Date(current.date + "T12:00").toLocaleDateString(locale)}</small>}</dt>
              <dd className="text-right font-semibold tabular-nums">
                {value ? Number(value).toLocaleString(locale) + " " + field.unit : "–"}
                {previous && <span className="block text-xs font-normal text-muted">
                  {cs ? "Změna: " : "Change: "}{delta.toLocaleString(locale, { signDisplay: "exceptZero", maximumFractionDigits: 2 })} {field.unit}
                </span>}
              </dd>
            </div>
          );
        })}
      </dl>
      <button type="button" className="flex min-h-11 w-full items-center justify-between rounded-md border border-olive px-4 text-sm font-semibold text-forest hover:bg-mist" onClick={onMeasure}>
        {cs ? "Zapsat měření" : "Log measurements"}<ChevronRight size={17} aria-hidden />
      </button>
    </aside>
  );
}

export function Movement({ language }: { language: Language }) {
  const cs = language === "cs";
  const shortDate = (date: string) => new Date(date + "T12:00").toLocaleDateString(cs ? "cs-CZ" : "en-GB");
  const { entries, update, ready, temporary } = useMovementLog();
  const [activity, setActivity] = useState<Activity>("strength");
  const [lastActivity, setLastActivity] = useState<Activity>("strength");
  const [day, setDay] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<Record<string, Entry["values"]>>({});
  const [status, setStatus] = useState("");
  const date = day ?? (ready ? localDay() : "");
  const key = activity + date;
  const plan = plans[activity];
  const measuring = activity === "measure";
  const current = entries.find(row => row.date === date && row.activity === activity);
  const last = entries.find(row => row.date < date && row.activity === activity);
  const values = drafts[key] ?? current?.values ?? {};
  const filled = plan.fields.some(f => values[f.id]) || (measuring && !!values.note?.trim());

  function change(id: string, value: string) {
    setStatus("");
    setDrafts({ ...drafts, [key]: { ...values, [id]: value } });
  }

  function select(kind: Activity, when: string) {
    if (kind === "measure" && !measuring) setLastActivity(activity);
    setActivity(kind);
    setDay(when);
    setStatus("");
    document.getElementById("training")?.scrollIntoView({ block: "start" });
  }

  function clearDraft(id: string) {
    const next = { ...drafts };
    delete next[id];
    setDrafts(next);
  }

  return (
    <main className="mx-auto max-w-7xl px-4 pb-14 pt-6 sm:px-6 lg:px-8">
      <Link href={cs ? "/#map-body" : "/en#map-body"} className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline">
        <ArrowLeft size={16} aria-hidden />{cs ? "Tělo" : "Body"}
      </Link>
      <div className="my-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-semibold text-forest-deep sm:text-5xl">{cs ? "Pohyb a kondice" : "Movement and fitness"}</h1>
        <div className="flex flex-wrap gap-5 text-sm font-semibold text-forest underline-offset-4">
          <button type="button" className="underline lg:hidden" disabled={!ready}
            onClick={() => select("measure", date || localDay())}>{cs ? "Zapsat měření" : "Log measurements"}</button>
          <a href="#history" className="underline">{cs ? "Historie záznamů" : "Log history"}</a>
        </div>
      </div>
      <div role="group" aria-label={cs ? "Tréninky" : "Workouts"} className="grid gap-3 sm:grid-cols-3 lg:gap-5">
        {activities.map((kind, i) => (
          <button type="button" key={kind} aria-pressed={kind === activity}
            onClick={() => { setActivity(kind); setStatus(""); }}
            className="relative flex min-w-0 items-center gap-3 rounded-lg border border-sand bg-surface p-3 text-left hover:border-olive aria-pressed:border-olive aria-pressed:bg-mist aria-pressed:ring-1 aria-pressed:ring-olive sm:flex-col sm:text-center lg:flex-row lg:gap-4 lg:p-5 lg:text-left">
            <span className="relative block size-16 shrink-0 overflow-hidden mix-blend-multiply sm:size-28">
              <Image src="/movement-activities.png" alt="" width={2172} height={724} sizes="(min-width:640px) 336px, 192px"
                className="absolute top-0 h-full w-[300%] max-w-none" style={{ left: -100 * i + "%" }} />
            </span>
            <span className="min-w-0">
              <strong className="block font-display text-xl font-semibold text-forest-deep xl:text-2xl">{plans[kind].name[language]}</strong>
              <span className="mt-1 block text-sm text-muted">{plans[kind].subtitle[language]}</span>
            </span>
            {kind === activity && <CircleCheck size={17} aria-hidden className="absolute right-2 top-2 text-olive" />}
          </button>
        ))}
      </div>
      {ready && <div id="training" className="mt-8 grid scroll-mt-24 items-start gap-8 border-t-2 border-olive pt-6 lg:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
        <form className="min-w-0" onSubmit={event => {
          event.preventDefault();
          if (!filled || !date) return;
          update(date, activity, values);
          clearDraft(key);
          setStatus(cs ? "Zapsáno." : "Recorded.");
        }}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className={heading}>{plan.name[language]}</h2>
            <input type="date" aria-label={cs ? "Datum" : "Date"} required max={localDay()} className={input}
              value={date} onChange={event => { setDay(event.target.value); setStatus(""); }} />
          </div>
          {measuring && <button className="mt-3 inline-flex items-center gap-2 text-sm text-petrol hover:underline" type="button"
            onClick={() => { setActivity(lastActivity); setStatus(""); }}>
            <ArrowLeft size={15} aria-hidden />{cs ? "Zpět ke cvičení" : "Back to exercises"}
          </button>}
          {activity === "stretch" && <p className="mt-2 text-sm text-muted">{cs ? "Jedno opakování zahrnuje obě strany." : "One repetition covers both sides."}</p>}
          <div className={measuring ? "mt-5 grid gap-4 sm:grid-cols-2" : "mt-2 divide-y divide-sand"}>
            {plan.fields.map(field => {
              const name = field.label[language];
              const amount = values[field.id] ?? "";
              const previous = last?.values[field.id];
              return (
                <div key={field.id} className={measuring ? "grid gap-1" : "grid grid-cols-[1fr_auto] items-center gap-3 py-4"}>
                  <div>
                    <label className="text-sm font-semibold sm:text-base" htmlFor={field.id}>{name}</label>
                    {field.hint && <p className="mt-1 text-sm leading-5 text-muted">{field.hint[language]}</p>}
                    {previous && last && <p className="mt-1 text-xs font-medium text-petrol">{cs ? "Minule" : "Last time"} ({shortDate(last.date)}): {previous} {field.unit}</p>}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="relative min-w-0 flex-1">
                      <input id={field.id} type="number" inputMode={measuring ? "decimal" : "numeric"} min={field.id === "sleep" ? 0 : measuring && field.id !== "energy" ? 0.01 : 1}
                        step={measuring && field.id !== "energy" ? "0.01" : "1"} max={field.max ?? 9999}
                        className={`${input} ${measuring ? "w-full" : "w-20"} pl-2 pr-8 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none`}
                        placeholder={String(field.target ?? "")} value={amount} onChange={event => change(field.id, event.target.value)} />
                      <span className="pointer-events-none absolute right-2 top-3 text-xs text-muted">{field.unit}</span>
                    </div>
                    {field.target && <input type="checkbox" className="size-5 cursor-pointer accent-olive"
                      aria-label={name + (cs ? " splněno" : " completed")} checked={Number(amount) > 0}
                      onChange={event => change(field.id, event.target.checked ? String(field.target) : "")} />}
                  </div>
                </div>
              );
            })}
          </div>
          <label className="mt-4 grid gap-1 text-sm font-medium">{cs ? "Poznámka" : "Note"}
            <input type="text" className={input} value={values.note ?? ""} onChange={event => change("note", event.target.value)} />
          </label>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <button type="submit" disabled={!filled || !date} className="inline-flex min-h-11 items-center gap-2 rounded-md bg-forest px-5 font-semibold text-cream hover:bg-forest-deep disabled:opacity-50">
              <Check aria-hidden size={16} />{current ? (cs ? "Uložit změny" : "Save changes") : (cs ? "Uložit záznam" : "Save entry")}
            </button>
            <span role="status" className="text-sm font-semibold text-petrol">{status}</span>
          </div>
          {plan.source && <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
            <p>{cs ? "Začni zlehka. Při bolesti cvičení přeruš." : "Start gently. Stop if you feel pain."}</p>
            <a className="inline-flex items-center gap-1 text-petrol hover:underline" href={"https://www.nhs.uk/live-well/exercise/" + plan.source + "/"} target="_blank" rel="noopener noreferrer">
              {cs ? "Návod NHS" : "NHS guide"}<ArrowUpRight size={14} aria-hidden />
            </a>
          </div>}
        </form>
        <Progress entries={entries} language={language} onMeasure={() => select("measure", date || localDay())} />
      </div>}
      <section id="history" className="mt-8 scroll-mt-24 border-t border-sand pt-6">
        <h2 className={heading}>{cs ? "Historie záznamů" : "Log history"}</h2>
        <p className="my-3 text-sm text-muted">{cs ? "Záznamy zůstávají jen v tomto prohlížeči." : "Entries stay in this browser only."}</p>
        {temporary && <p role="alert" className="text-terracotta">{cs ? "Úložiště není dostupné nebo se data nepodařilo načíst. Změny jsou jen dočasné." : "Storage or saved data unavailable. Changes are temporary."}</p>}
        {ready && !entries.length && <p className="text-sm">{cs ? "Zatím žádné záznamy." : "No entries yet."}</p>}
        <ul className="divide-y divide-sand">
          {entries.map(row => {
            const item = plans[row.activity];
            const name = item.name[language] + " · " + shortDate(row.date);
            const summary = item.fields.filter(f => row.values[f.id]).map(f => f.label[language] + ": " + row.values[f.id] + " " + f.unit);
            const edit = cs ? "Upravit" : "Edit";
            const remove = cs ? "Smazat" : "Delete";
            return (
              <li key={row.activity + row.date} className="flex items-start justify-between gap-3 py-4">
                <div className="min-w-0 [overflow-wrap:anywhere]">
                  <strong>{name}</strong>
                  <p className="mt-1 text-sm text-muted">{summary.join(" · ")}</p>
                  {row.values.movement && <p>{row.values.movement}</p>}
                  {row.values.note && <p className="mt-1 text-sm">{row.values.note}</p>}
                </div>
                <div className="flex">
                  <button type="button" className={icon} title={edit} aria-label={edit + ": " + name} onClick={() => select(row.activity, row.date)}><Pencil size={17} aria-hidden /></button>
                  <button type="button" className={icon} title={remove} aria-label={remove + ": " + name} onClick={() => {
                    if (!window.confirm(remove + " " + name + "?")) return;
                    clearDraft(row.activity + row.date);
                    update(row.date, row.activity);
                    setStatus("");
                  }}><Trash2 size={17} aria-hidden /></button>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
