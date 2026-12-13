"use client";

import { Watchlist } from "./watchlist";
import { InvestmentGuide } from "./investment-guide";
import { InvestmentCalculator } from "./investment-tools";
import { MarketChart } from "./market-chart";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useState } from "react";

export function IncomeOverview({ language }: { language: "cs" | "en" }) {
  const cs = language === "cs";
  const home = cs ? "/" : "/en";
  const [symbol, setSymbol] = useState("AMEX:SPY");

  return (
    <main className="mx-auto max-w-[1536px] px-4 pb-14 pt-6 sm:px-6 lg:px-8">
      <Link href={home + "#map-finance"} className="inline-flex items-center gap-2 text-sm font-semibold text-petrol hover:underline">
        <ArrowLeft size={16} aria-hidden />Finance
      </Link>
      <header className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-petrol py-5">
        <h1 className="font-display text-3xl font-semibold text-forest-deep sm:text-5xl">
          {cs ? "Příjmy a investice" : "Income and investments"}
        </h1>
        <a className="inline-flex items-center gap-1 text-sm font-semibold text-petrol hover:underline"
          href={cs ? "https://www.cnb.cz/cs/dohled-financni-trh/ochrana-spotrebitele/desatero-pro-investory/" : "https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks"}>
          {cs ? "ČNB: Desatero pro investory" : "Investor.gov: Stocks"}<ArrowUpRight size={16} aria-hidden />
        </a>
        <nav className="flex w-full flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-petrol" aria-label={cs ? "Na stránce" : "On this page"}>
          <a className="hover:underline" href="#portfolio">{cs ? "Moje portfolio" : "My portfolio"}</a>
          <a className="hover:underline" href="#katalog">{cs ? "Druhy investic" : "Asset classes"}</a>
          <a className="hover:underline" href="#kalkulacka">{cs ? "Investiční kalkulačka" : "Investment calculator"}</a>
        </nav>
      </header>

      <MarketChart language={language} symbol={symbol} onSelect={setSymbol} />
      <Watchlist language={language} onSelect={setSymbol} />
      <InvestmentGuide language={language} />
      <InvestmentCalculator language={language} />
    </main>
  );
}
