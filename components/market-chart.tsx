"use client";

import { ArrowUpRight, Maximize, Minimize, RefreshCw } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const markets = [
  { symbol: "AMEX:SPY", cs: "ETF · S&P 500", en: "ETF · S&P 500" },
  { symbol: "NASDAQ:AAPL", cs: "Akcie · Apple", en: "Stock · Apple" },
  { symbol: "OANDA:XAUUSD", cs: "Zlato", en: "Gold" },
  { symbol: "BITSTAMP:BTCUSD", cs: "Bitcoin", en: "Bitcoin" },
  { symbol: "FX_IDC:EURCZK", cs: "EUR/CZK", en: "EUR/CZK" },
];

function TradingView({ symbol, cs }: { symbol: string; cs: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const node = host.current;
    if (!node || failed) return;

    // Give each mount its own container so late loads cannot replace a newer chart.
    const container = document.createElement("div");
    container.className = "tradingview-widget-container";
    container.style.height = "100%";
    const widget = document.createElement("div");
    widget.className = "tradingview-widget-container__widget";
    widget.style.height = "100%";
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.textContent = JSON.stringify({
      autosize: true, symbol, interval: "D", timezone: "Europe/Prague",
      theme: "light", style: "3", locale: "en", allow_symbol_change: true,
      hide_side_toolbar: true, hide_volume: true, calendar: false,
      backgroundColor: "#fcfbf8", gridColor: "rgba(47, 93, 97, 0.08)",
    });
    script.onerror = () => setFailed(true);
    container.append(widget, script);
    node.append(container);
    const timeout = window.setTimeout(() => {
      if (!container.querySelector("iframe")) setFailed(true);
    }, 15000);
    return () => {
      window.clearTimeout(timeout);
      script.onerror = null;
      container.remove();
    };
  }, [symbol, failed]);

  return (
    <>
      {failed ? (
        <div role="status" className="grid flex-1 place-content-center justify-items-center gap-4 bg-mist text-center">
          <p>{cs ? "Graf se nepodařilo načíst." : "The chart could not load."}</p>
          <button type="button" className="flex items-center gap-2 font-semibold text-petrol" onClick={() => setFailed(false)}>
            <RefreshCw size={16} aria-hidden />{cs ? "Zkusit znovu" : "Retry"}
          </button>
        </div>
      ) : (
        <div ref={host} className="min-h-0 min-w-0 flex-1 bg-surface" />
      )}
      <div className="tradingview-widget-copyright mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <span>{cs ? "Tržní data mohou být zpožděná." : "Market data may be delayed."}</span>
        <a href={`https://www.tradingview.com/chart/?symbol=${encodeURIComponent(symbol)}`} target="_blank" rel="noopener noreferrer nofollow"
          className="inline-flex items-center gap-1 font-semibold text-petrol hover:underline">
          {cs ? "Otevřít v TradingView" : "Open in TradingView"}<ArrowUpRight size={15} aria-hidden />
        </a>
      </div>
    </>
  );
}

export function MarketChart({ language, symbol, onSelect }: {
  language: "cs" | "en";
  symbol: string;
  onSelect: (symbol: string) => void;
}) {
  const cs = language === "cs";
  const panel = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<"inline" | "fullscreen" | "window">("inline");
  const expanded = mode !== "inline";
  const label = expanded
    ? (cs ? "Zmenšit graf" : "Exit full screen")
    : (cs ? "Celá obrazovka" : "Full screen");
  const SizeIcon = expanded ? Minimize : Maximize;

  useEffect(() => {
    function sync() {
      setMode(document.fullscreenElement === panel.current ? "fullscreen" : "inline");
    }
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  useEffect(() => {
    if (mode !== "window") return;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") setMode("inline");
    }
    document.addEventListener("keydown", escape);
    return () => {
      root.style.overflow = overflow;
      document.removeEventListener("keydown", escape);
    };
  }, [mode]);

  async function toggleSize() {
    if (mode === "window") return setMode("inline");
    if (document.fullscreenElement === panel.current) return document.exitFullscreen();
    try {
      if (!document.fullscreenEnabled) return setMode("window");
      await panel.current?.requestFullscreen();
    } catch {
      setMode("window");
    }
  }

  return (
    <section id="graf" ref={panel} aria-labelledby="market-heading"
      className={expanded
        ? "fixed inset-0 z-50 flex h-dvh w-full flex-col bg-cream p-2 sm:p-3"
        : "flex scroll-mt-24 flex-col border-b border-sand py-5"}>
      <div className={`mb-3 flex items-center gap-3 ${expanded ? "" : "flex-wrap"}`}>
        <h2 id="market-heading" className={expanded ? "sr-only" : "font-display text-2xl font-semibold"}>{cs ? "Investice" : "Investments"}</h2>
        <div role="group" aria-labelledby="market-heading" className={expanded
          ? "flex min-w-0 gap-2 overflow-x-auto"
          : "order-last flex w-full flex-wrap gap-2 lg:order-none lg:ml-auto lg:w-auto"}>
          {markets.map(market => (
            <button type="button" key={market.symbol} aria-pressed={symbol === market.symbol}
              className="min-h-10 shrink-0 rounded-md border border-petrol/30 px-3 text-sm font-medium text-petrol hover:border-petrol aria-pressed:bg-petrol aria-pressed:text-cream"
              onClick={() => onSelect(market.symbol)}>
              {market[language]}
            </button>
          ))}
        </div>
        <button type="button" onClick={toggleSize} aria-label={label} title={label}
          className="ml-auto inline-flex size-11 shrink-0 items-center justify-center gap-2 rounded-md border border-petrol/40 text-petrol hover:bg-mist sm:w-auto sm:px-3 lg:ml-0">
          <SizeIcon size={18} aria-hidden /><span className="hidden text-sm font-semibold sm:inline">{label}</span>
        </button>
      </div>
      <div className={expanded ? "flex min-h-0 flex-1 flex-col" : "flex h-[clamp(460px,72svh,900px)] flex-col sm:min-h-[570px]"}>
        <TradingView key={symbol} symbol={symbol} cs={cs} />
      </div>
    </section>
  );
}
