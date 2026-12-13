"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

type BudgetDialogProps = {
  language: "cs" | "en";
  title: string;
  incomeValue?: string;
  className: string;
  children: ReactNode;
};

export function BudgetDialog({ language, title, className, children, incomeValue }: BudgetDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeLabel = language === "cs" ? "Zavřít kalkulačku" : "Close calculator";

  useEffect(() => {
    function reveal() {
      if (location.hash === "#finance-kalkulacka") dialog.current?.showModal();
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);

  return (
    <>
      <button type="button" id="finance-kalkulacka" aria-haspopup="dialog" className={className}
        onClick={() => dialog.current?.showModal()}>
        {children}
      </button>
      <dialog ref={dialog} aria-labelledby="budget-title"
        className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto overscroll-contain rounded-lg bg-petrol p-0 text-cream shadow-2xl backdrop:bg-forest-deep/45 backdrop:backdrop-blur-md"
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={() => {
          if (location.hash === "#finance-kalkulacka") {
            history.replaceState(history.state, "", location.pathname + location.search);
          }
        }}>
        <div className="pb-2">
          <div className="flex items-center justify-between gap-2 py-4 pl-5 pr-3 sm:pl-6 sm:pr-4">
            <h2 id="budget-title" className="font-display text-2xl font-semibold">{title}</h2>
            <button type="button" aria-label={closeLabel} title={closeLabel}
              className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-white/10 focus-visible:outline-cream"
              onClick={() => dialog.current?.close()}>
              <X size={20} aria-hidden />
            </button>
          </div>
          <FinanceCalculator language={language} incomeValue={incomeValue} />
        </div>
      </dialog>
    </>
  );
}

function FinanceCalculator({ language, incomeValue }: Pick<BudgetDialogProps, "language" | "incomeValue">) {
  const cs = language === "cs";
  const [inputs, setAmounts] = useState(["", "", ""]);
  const amounts = incomeValue === undefined ? inputs : [incomeValue, inputs[1], inputs[2]];
  const numbers = amounts.map(value => {
    const compact = value.replace(/\s/g, "");
    const normalized = cs ? compact.replace(",", ".") : compact.replace(/,/g, "");
    return /^\d*(\.\d*)?$/.test(normalized) && Number.isFinite(Number(normalized)) ? Number(normalized) : NaN;
  });
  const [income, fixed, variable] = numbers;
  const valid = numbers.every(Number.isFinite);
  const entered = amounts.some(v => v.trim() !== "");
  const balance = income - fixed - variable;
  const share = income > 0 ? Math.round(100 * balance / income) : null;
  const currency = new Intl.NumberFormat(cs ? "cs-CZ" : "en-GB", { style: "currency", currency: "CZK", maximumFractionDigits: 0 });
  const labels = cs ? ["Čistý měsíční příjem", "Pevné výdaje", "Běžné výdaje"] : ["Monthly net income", "Fixed costs", "Everyday spending"];
  return (
    <div className="flex flex-1 flex-col px-5 pb-4 sm:px-6">
      <div className="grid grid-cols-2 gap-x-3 gap-y-2">
        {labels.map((label, i) => (
          <label key={i} className={`min-w-0 text-xs font-semibold ${i === 0 ? "col-span-2" : ""}`}>
            {label}
            <span className="relative mt-1 block text-base">
              <input type="text" inputMode="decimal" maxLength={15} value={amounts[i]} readOnly={i === 0 && incomeValue !== undefined}
                onChange={event => { const next = event.target.value; setAmounts(current => current.map((v, k) => k === i ? next : v)); }}
                aria-invalid={!Number.isFinite(numbers[i])}
                placeholder={i === 0 ? (cs ? "např. 38 000" : "e.g. 38,000") : "0"}
                className="min-h-11 w-full rounded-sm border border-sand bg-surface px-3 pr-11 text-base font-medium text-ink tabular-nums placeholder:text-muted focus-visible:outline-amber" />
              <span aria-hidden className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted">{cs ? "Kč" : "CZK"}</span>
            </span>
          </label>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true" className="mt-4 border-t border-white/30 pt-3">
        <p className="text-xs font-semibold">{cs ? "Zbývá po výdajích" : "Remaining after costs"}</p>
        <p className="mt-1 break-words font-display text-3xl font-semibold tabular-nums [overflow-wrap:anywhere]">{valid ? currency.format(balance) : "–"}</p>
        <p className="mt-1 min-h-5 text-xs leading-5 text-cream/90">{!valid ? (cs ? "Zadej nezápornou částku." : "Enter a non-negative amount.") : entered && share !== null ? (cs ? `${share} % z příjmu` : `${share}% of income`) : (cs ? "Orientační měsíční přehled." : "Estimated monthly balance.")}</p>
      </div>
      <p className="mt-2 text-xs leading-4 text-cream/80">{cs ? "Nejde o finanční ani investiční doporučení." : "Not financial or investment advice."}</p>
    </div>
  );
}
