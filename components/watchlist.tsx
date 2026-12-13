"use client";

import { ChartNoAxesCombined, Pencil, Plus, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const suggestions = [
  ["NASDAQ:GOOGL", "Alphabet (Google)"], ["NASDAQ:AAPL", "Apple"],
  ["NASDAQ:MSFT", "Microsoft"], ["NASDAQ:NVDA", "NVIDIA"],
  ["NASDAQ:TSLA", "Tesla"], ["NASDAQ:AMZN", "Amazon"],
  ["AMEX:SPY", "S&P 500 ETF"], ["NASDAQ:QQQ", "Nasdaq 100 ETF"],
  ["BITSTAMP:BTCUSD", "Bitcoin"], ["OANDA:XAUUSD", "Gold"],
  ["FX_IDC:EURCZK", "EUR/CZK"],
];

type Position = { symbol: string; quantity?: number; price?: number; currency?: string };
const currencies = ["USD", "EUR", "CZK", "GBP", "CHF", "CAD", "JPY"];
const ticker = /^[A-Z0-9_]{1,20}:[A-Z0-9_.!-]{1,24}$/;
const storageKey = "vlastni-smer:watchlist:v1";

function parse(raw: string | null | undefined): Position[] {
  try {
    const data = JSON.parse(raw || "[]");
    return Array.isArray(data) ? data.filter(item =>
      typeof item?.symbol === "string" && ticker.test(item.symbol) &&
      (item.quantity === undefined || (Number.isFinite(item.quantity) && item.quantity > 0 &&
        Number.isFinite(item.price) && item.price > 0 && currencies.includes(item.currency)))
    ) : [];
  } catch {
    return [];
  }
}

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
    return localStorage.getItem(storageKey);
  } catch {
    return undefined;
  }
}

function MiniChart({ symbol, cs }: { symbol: string; cs: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const container = document.createElement("div");
    container.className = "tradingview-widget-container";
    const widget = document.createElement("div");
    widget.className = "tradingview-widget-container__widget";
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js";
    script.textContent = JSON.stringify({
      symbol, width: "100%", height: 210, locale: "en", dateRange: "1M",
      colorTheme: "light", isTransparent: true, noTimeScale: false,
    });
    script.onerror = () => setFailed(true);
    container.append(widget, script);
    host.append(container);
    const timeout = window.setTimeout(() => {
      if (!container.querySelector("iframe")) setFailed(true);
    }, 15000);
    return () => {
      window.clearTimeout(timeout);
      script.onerror = null;
      container.remove();
    };
  }, [symbol]);

  return (
    <div ref={ref} className="min-h-[210px]">
      {failed && <p className="p-3 text-sm">{cs ? "Data nejsou dostupná." : "Data unavailable."}</p>}
    </div>
  );
}

const input = "mt-1 block min-h-11 w-full rounded-md border border-sand bg-surface px-3 text-base";
const primary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-petrol px-4 font-semibold text-cream hover:bg-forest";
const icon = "grid size-10 shrink-0 place-items-center rounded-md text-petrol hover:bg-mist";

export function Watchlist({ language, onSelect }: {
  language: "cs" | "en";
  onSelect: (symbol: string) => void;
}) {
  const cs = language === "cs";
  const raw = useSyncExternalStore(subscribe, snapshot, () => null);
  const [temporary, setTemporary] = useState<Position[] | null>(null);
  const items = temporary ?? parse(raw);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Position | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState("");
  const locale = cs ? "cs-CZ" : "en-GB";
  const close = cs ? "Zavřít" : "Close";
  const edit = cs ? "Upravit pozici" : "Edit holding";
  const remove = cs ? "Odebrat" : "Remove";

  function save(next: Position[]) {
    setError("");
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setTemporary(null);
      window.dispatchEvent(new Event(storageKey));
    } catch {
      setTemporary(next);
    }
  }

  function add(value: string) {
    const key = value.trim().toUpperCase();
    const known = suggestions.find(([symbol, name]) =>
      key === symbol.split(":")[1] || key === name.toUpperCase() || (key === "GOOGLE" && symbol === "NASDAQ:GOOGL"));
    const symbol = known?.[0] ?? key;
    if (!ticker.test(symbol)) return setError(cs ? "Vyber ze seznamu nebo zadej burzu a symbol, např. NASDAQ:AMD." : "Select a suggestion or enter an exchange and ticker, e.g. NASDAQ:AMD.");
    if (items.some(item => item.symbol === symbol)) return setError(cs ? "Tento titul už sleduješ." : "Already on your list.");
    save([{ symbol }, ...items]);
    setQuery("");
  }

  return (
    <section id="portfolio" className="scroll-mt-24 border-b border-sand py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display text-2xl font-semibold">{cs ? "Moje portfolio" : "My portfolio"}</h2>
        <form className="flex w-full gap-2 sm:w-auto" onSubmit={event => { event.preventDefault(); add(query); }}>
          <input list="symbols" className="min-w-0 flex-1 rounded-md border border-sand bg-surface px-3 sm:w-72"
            aria-label={cs ? "Název nebo symbol" : "Name or ticker"} placeholder={cs ? "Např. Apple nebo NASDAQ:AMD" : "Apple or NASDAQ:AMD"}
            value={query} onChange={event => { setError(""); setQuery(event.target.value); }} required />
          <datalist id="symbols">{suggestions.map(([symbol, name]) => <option key={symbol} value={symbol}>{name}</option>)}</datalist>
          <button type="submit" className={primary}><Plus size={16} aria-hidden />{cs ? "Přidat" : "Add"}</button>
        </form>
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-terracotta">{error}</p>}
      <div className="my-4 flex flex-wrap gap-2">
        {suggestions.filter(([symbol]) => !items.some(i => i.symbol === symbol)).slice(0, 6).map(([symbol, name]) => (
          <button type="button" className="inline-flex min-h-10 items-center gap-1 rounded-md border border-petrol/30 px-3 text-sm text-petrol hover:bg-mist"
            key={symbol} onClick={() => add(symbol)}><Plus size={14} aria-hidden />{name}</button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {items.map(item => (
          <article key={item.symbol} className="min-w-0 rounded-lg border border-sand bg-surface p-3">
            <div className="flex items-center gap-1">
              <a href="#graf" onClick={() => onSelect(item.symbol)} className="mr-auto flex min-w-0 items-center gap-2 text-sm font-semibold text-petrol hover:underline">
                <ChartNoAxesCombined size={18} className="shrink-0" aria-hidden /><span className="break-all">{item.symbol}</span>
              </a>
              <button type="button" className={icon} title={edit} aria-label={edit + ": " + item.symbol}
                onClick={() => { setEditing(item); dialog.current?.showModal(); }}><Pencil size={17} aria-hidden /></button>
              <button type="button" className={icon} title={remove} aria-label={remove + ": " + item.symbol} onClick={() => {
                if (window.confirm(remove + " " + item.symbol + "?")) save(items.filter(i => i.symbol !== item.symbol));
              }}><Trash2 size={17} aria-hidden /></button>
            </div>
            <MiniChart symbol={item.symbol} cs={cs} />
            <div className="tradingview-widget-copyright my-2 text-xs text-muted">
              <a href={`https://www.tradingview.com/chart/?symbol=${encodeURIComponent(item.symbol)}`} target="_blank" rel="noopener noreferrer nofollow">TradingView</a>
            </div>
            {item.quantity && item.price ? (
              <div className="border-t border-sand pt-3 text-sm">
                <span>{item.quantity.toLocaleString(locale, { maximumFractionDigits: 8 })} × {item.price.toLocaleString(locale, { maximumFractionDigits: 8 })} {item.currency}</span>
                <strong className="mt-1 block">{cs ? "Pořizovací náklady: " : "Cost basis: "}
                  {(item.quantity * item.price).toLocaleString(locale, { style: "currency", currency: item.currency })}</strong>
              </div>
            ) : <button type="button" className="min-h-10 text-sm font-semibold text-petrol hover:underline"
              onClick={() => { setEditing(item); dialog.current?.showModal(); }}>{cs ? "Zadat nákup" : "Record holding"}</button>}
          </article>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted">{cs ? "Data TradingView mohou být zpožděná. Portfolio se ukládá jen v tomto prohlížeči." : "TradingView quotes may be delayed. Portfolio stored in this browser only."}</p>
      {(temporary || raw === undefined) && <p role="alert">{cs ? "Ukládání není dostupné." : "Storage unavailable."}</p>}
      <dialog ref={dialog} onClose={() => setEditing(null)} aria-labelledby="position-title"
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-lg bg-cream p-5 text-forest backdrop:bg-forest-deep/45 backdrop:backdrop-blur-md">
        <div className="flex items-center justify-between gap-2">
          <h3 id="position-title" className="break-all font-display text-xl font-semibold">{editing?.symbol}</h3>
          <button type="button" className={icon} title={close} aria-label={close} onClick={() => dialog.current?.close()}><X size={20} aria-hidden /></button>
        </div>
        {editing && <form className="mt-4 grid gap-4 text-sm" onSubmit={event => {
          event.preventDefault();
          const fields = new FormData(event.currentTarget);
          const quantity = Number(fields.get("quantity"));
          const price = Number(fields.get("price"));
          const currency = String(fields.get("currency"));
          save(items.map(item => item.symbol === editing.symbol ? { symbol: item.symbol, quantity, price, currency } : item));
          dialog.current?.close();
        }}>
          <label>{cs ? "Množství" : "Quantity"}
            <input className={input} name="quantity" type="number" step="0.00000001" min="0.00000001" max="1000000000" required defaultValue={editing.quantity} />
          </label>
          <label>{cs ? "Průměrná nákupní cena za kus" : "Average purchase price per unit"}
            <input className={input} name="price" type="number" step="0.00000001" min="0.00000001" max="1000000000" required defaultValue={editing.price} />
          </label>
          <label>{cs ? "Měna nákupu" : "Purchase currency"}
            <select className={input} name="currency" defaultValue={editing.currency ?? "USD"}>
              {currencies.map(code => <option key={code}>{code}</option>)}
            </select>
          </label>
          <button type="submit" className={primary}>{cs ? "Uložit" : "Save"}</button>
          {editing.quantity && <button type="button" className="text-petrol" onClick={() => {
            save(items.map(i => i.symbol === editing.symbol ? { symbol: i.symbol } : i));
            dialog.current?.close();
          }}>{cs ? "Pouze sledovat" : "Watch only"}</button>}
        </form>}
      </dialog>
    </section>
  );
}
