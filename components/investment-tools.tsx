"use client";

import { useState } from "react";
import { project } from "@/lib/investment-model";

type Props = { language: "cs" | "en" };
const input = "mt-1 block w-full min-w-0 rounded-md border border-sand bg-surface px-3 py-2 text-base tabular-nums";
const section = "scroll-mt-24 border-b border-sand py-8";
const title = "font-display text-2xl font-semibold";
const currency = (cs: boolean) => new Intl.NumberFormat(cs ? "cs-CZ" : "en-GB", {
  style: "currency", currency: "CZK", maximumFractionDigits: 0,
}).format;

export function InvestmentCalculator({ language }: Props) {
  const cs = language === "cs";
  const money = currency(cs);
  const [values, setValues] = useState(["10000", "2000", "5", "10"]);
  const fields = [
    [cs ? "Počáteční vklad (Kč)" : "Initial amount (CZK)", 0, 100000000],
    [cs ? "Měsíčně (Kč)" : "Monthly (CZK)", 0, 1000000],
    [cs ? "Roční výnos (%)" : "Annual return (%)", -100, 30],
    [cs ? "Počet let" : "Years", 1, 50],
  ] as const;
  const numbers = values.map(v => v.trim() ? Number(v.replace(",", ".")) : NaN);
  const bad = fields.findIndex(([, min, max], i) => !(numbers[i] >= min && numbers[i] <= max) || (i === 3 && !Number.isInteger(numbers[i])));
  const [initial, monthly, rate, years] = numbers;
  const points = bad < 0 ? project(initial, monthly, rate, years) : [];
  const end = points.at(-1);
  const max = Math.max(1, ...points.flatMap(p => [p.paid, p.balance]));
  return (
    <section id="kalkulacka" className={section}>
      <h2 className={title}>{cs ? "Investiční kalkulačka" : "Investment calculator"}</h2>
      <div className="mt-5 grid items-center gap-8 lg:grid-cols-[2fr_3fr]">
        <div className="grid grid-cols-2 gap-4">
          {fields.map(([label, min, limit], i) => (
            <label key={label} className="flex min-w-0 flex-col justify-end text-sm font-medium">{label}
              <input type="number" step={i === 3 ? 1 : "any"} min={min} max={limit} value={values[i]} className={input}
                aria-invalid={i === bad} onChange={event => setValues(values.map((v, j) => i === j ? event.target.value : v))} />
            </label>
          ))}
          <p className="col-span-2 text-sm text-muted">{cs
            ? "Model počítá s vklady na konci měsíce a stálým efektivním ročním výnosem. Nezahrnuje inflaci, daně ani poplatky. Nejde o předpověď."
            : "Illustration with month-end deposits and a constant effective annual return, excluding inflation, taxes and fees. Not a forecast."}</p>
        </div>
        {end ? (
          <div className="min-w-0">
            <dl aria-live="polite" className="flex flex-wrap justify-between gap-3 text-sm">
              {[[cs ? "Vloženo" : "Deposits", money(end.paid)], [cs ? "Zisk / ztráta" : "Gain / loss", money(end.balance - end.paid)], [cs ? "Konečná hodnota" : "Final value", money(end.balance)]].map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd className="text-lg font-semibold text-petrol">{value}</dd></div>
              ))}
            </dl>
            <div aria-hidden className="mt-5 flex h-36 items-end justify-around gap-0.5 border-b border-sand">
              {points.map((p, year) => (
                <div key={year} className="flex h-full max-w-16 flex-1 items-end" title={year + ": " + money(p.balance)}>
                  <span className="w-1/2 bg-amber" style={{ height: p.paid / max * 100 + "%" }} />
                  <span className="w-1/2 bg-petrol" style={{ height: p.balance / max * 100 + "%" }} />
                </div>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span>{cs ? "Dnes" : "Today"}</span>
              <span><i className="mr-1 inline-block size-2 bg-amber" />{cs ? "Vklady" : "Deposits"}</span>
              <span><i className="mr-1 inline-block size-2 bg-petrol" />{cs ? "Hodnota" : "Value"}</span>
              <span>{cs ? "Rok " : "Year "}{years}</span>
            </div>
          </div>
        ) : <p role="alert">{fields[bad][0]}: {fields[bad][1]} – {fields[bad][2]}{bad === 3 && (cs ? " (celá čísla)" : " (whole numbers)")}</p>}
      </div>
    </section>
  );
}
