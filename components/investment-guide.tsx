import { ArrowUpRight, Building2, Bitcoin, House, Gem, Layers3, ScrollText } from "lucide-react";

const products = "https://www.investor.gov/introduction-investing/investing-basics/investment-products/";
const guides = [
  {
    icon: Building2,
    url: products + "stocks",
    cs: ["Akcie", "Podíl ve firmě", "Když koupíš akcii Applu, vlastníš malý díl firmy. Kolik za něj dostaneš při prodeji, záleží na ceně akcie v tu chvíli.",
      "Co by s mými penězi udělal propad jediné firmy?"],
    en: ["Stocks", "A stake in a company", "Buying a share of Apple makes you a part owner. What you receive when you sell depends on the share price at that moment.",
      "How much would one company’s decline cost me?"],
  },
  {
    icon: Layers3,
    url: products + "mutual-funds-and-exchange-traded-2",
    cs: ["ETF", "Fond obchodovaný na burze", "SPY z grafu sleduje index S&P 500. Jedním nákupem získáš podíl ve fondu, který drží akcie mnoha firem. I celý index ale může klesnout.",
      "Co fond skutečně drží a kolik si účtuje ročně?"],
    en: ["ETFs", "An exchange-traded fund", "SPY in the chart tracks the S&P 500. One purchase gives you a share of a fund holding many companies’ stocks. The whole index can still fall.",
      "What does the fund hold and what does it charge each year?"],
  },
  {
    icon: ScrollText,
    url: products + "bonds-or-fixed-income-products/bonds",
    cs: ["Dluhopisy", "Půjčka firmě nebo státu", "U firemního dluhopisu s ročním kuponem 5 % připadá na jmenovitou hodnotu 10 000 Kč úrok 500 Kč ročně před zdaněním. Firma ale nemusí zvládnout splatit ani dluh.",
      "Z čeho firma zaplatí úroky a vrátí půjčené peníze?"],
    en: ["Bonds", "A loan to a company or government", "A corporate bond with a 5% annual coupon and a face value of CZK 10,000 promises CZK 500 a year before tax. The issuer could fail to pay interest or repay the loan.",
      "How will the company pay interest and repay the loan?"],
  },
  {
    icon: House,
    url: products + "real-estate-investment-trusts-reits",
    cs: ["Nemovitosti", "Byt nebo podíl v REIT", "Byt s nájmem 15 000 Kč vydělá při dvou prázdných měsících 150 000 Kč ročně před náklady. Přes REIT můžeš mít podíl ve společnosti vlastnící nemovitosti místo celého bytu.",
      "Kolik mi zbude po opravách a měsících bez nájemníka?"],
    en: ["Real estate", "A rental or shares in a REIT", "At CZK 15,000 a month, a flat vacant for two months brings in CZK 150,000 a year before costs. A REIT lets you own shares in a property company instead of buying a flat.",
      "What remains after repairs and vacancies?"],
  },
  {
    icon: Bitcoin,
    url: "https://www.cnb.cz/en/supervision-financial-market/consumer-protection-and-financial-literacy/consumer-protection/What-to-watch-out-for-before-investing-in-crypto-assets/",
    cs: ["Kryptoměny", "Digitální aktiva", "I zlomek bitcoinu může prudce změnit hodnotu. Pokud cena klesne o 40 %, z 10 000 Kč zbude 6 000 Kč. Návrat na původní částku pak vyžaduje růst asi o 67 %.",
      "Kdo má přístup k mé peněžence a co se stane, když ho ztratím?"],
    en: ["Crypto", "Digital assets", "Even a fraction of a bitcoin can change sharply in value. A 40% fall turns CZK 10,000 into CZK 6,000. Getting back to the starting value then takes a rise of about 67%.",
      "Who controls my wallet and what if I lose access?"],
  },
  {
    icon: Gem,
    url: "https://syndication.finra.org/content/investor-bulletin-10-things-ask-buying-physical-gold-silver-or-other-metals",
    cs: ["Komodity", "Zlato, stříbro nebo ropa", "U zlatého slitku se cena na grafu liší od nabídky obchodníka. Když ho koupíš za 25 000 Kč a obchodník ho vykupuje za 24 000 Kč, okamžitým prodejem ztratíš 1 000 Kč.",
      "Kolik stojí úschova a za kolik můžu dnes prodat?"],
    en: ["Commodities", "Gold, silver or oil", "A gold bar trades at a different price from the chart. If you pay CZK 25,000 and the dealer offers CZK 24,000 to buy it back, selling immediately costs you CZK 1,000.",
      "How much does storage cost and what could I sell for today?"],
  },
];

export function InvestmentGuide({ language }: { language: "cs" | "en" }) {
  const cs = language === "cs";
  return (
    <section id="katalog" className="scroll-mt-24 border-b border-sand py-8">
      <h2 className="mb-5 font-display text-2xl font-semibold">{cs ? "Co vlastně kupuju?" : "What am I buying?"}</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {guides.map(({ icon: Icon, url, ...guide }) => {
          const [name, subtitle, example, question] = guide[language];
          const bond = cs && Icon === ScrollText;
          const crypto = cs && Icon === Bitcoin;
          const source = bond ? "ČNB: Firemní dluhopisy" : crypto ? "ČNB: Kryptoaktiva"
            : Icon === Bitcoin ? "CNB: Crypto" : Icon === Gem ? "FINRA: Gold & silver" : `Investor.gov: ${guide.en[0]}`;
          return (
            <article key={name} className="flex flex-col rounded-lg border border-sand bg-surface p-5">
              <div className="mb-4 flex items-center gap-3">
                <Icon className="shrink-0 text-petrol" size={26} aria-hidden />
                <div>
                  <h3 className="font-display text-xl font-semibold">{name}</h3>
                  <p className="text-sm text-muted">{subtitle}</p>
                </div>
              </div>
              <p className="mb-5 text-sm leading-6">{example}</p>
              <p className="mt-auto border-t border-sand pt-4 text-sm font-semibold text-forest">{question}</p>
              <a className="mt-4 inline-flex items-center gap-1 self-start text-sm font-semibold text-petrol hover:underline"
                target="_blank" rel="noopener noreferrer"
                href={crypto ? "https://www.cnb.cz/cs/dohled-financni-trh/ochrana-spotrebitele/Na-co-byste-si-meli-dat-pozor-pred-investovanim-do-kryptoaktiv/" : bond ? "https://www.cnb.cz/cs/dohled-financni-trh/ochrana-spotrebitele/desatero_investor_korporat_dluhopisy/" : url}>
                {source}<ArrowUpRight size={16} aria-hidden />
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
