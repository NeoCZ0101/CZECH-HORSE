import type { Metadata } from "next";
import { BreadcrumbTrail } from "@/components/breadcrumbs";

export const metadata: Metadata = {
  title: "O mně | Vlastní směr",
  description: "Vlastní směr jsem začal dělat hlavně pro sebe. Vedle péče o tělo řeším práci, sebevědomí a peníze.",
};

export default function AboutPage() {
  return (
    <main className="bg-cream text-ink">
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
        <BreadcrumbTrail items={[{ href: "/", label: "Domů" }, { label: "O mně" }]} />
        <h1 className="mt-8 font-display text-4xl font-semibold leading-tight text-forest-deep">
          O mně
        </h1>
        <div className="mt-6 space-y-5 text-lg leading-8">
          <p>Nejsem motivační kouč, nebudu ti prodávat recept na dokonalý život a nebudu se usmívat na povel jen proto, aby to dobře vypadalo. Jsem spíš vážný a věcný typ. Mám za sebou dost zkušeností – dobrých i těch, které stály za hovno – a jsem rád, že jsem je zažil. Jenže samotná zkušenost v životě nestačí. Pořád je tu chuť něco dotáhnout a zjistit, kam až to člověk dokáže posunout.</p>
          <p>Všichni známe ten mentální kolotoč. Na jedné straně vidíš lidi, kteří to v životě schytali od startu, takže máš pocit, že nemáš právo si stěžovat. Na druhé straně vidíš lidi, kteří jedou v úplně jiné lize a mají zdroje za tisíce běžných životů. A uprostřed toho stojíš ty – víš přesně, co bys měl a chtěl dělat, ale hlava ti každý malý krok okamžitě shodí jako „málo“. Výsledek? Paralýza, odpor a zbytečné bičování se.</p>
          <p><strong>Vlastní směr</strong> vznikl jako způsob, jak tenhle kolotoč rozbít v praxi. Ne přes velké řeči o mindsetu, ale přes konkrétní, mechanické kroky ve třech oblastech, které drží život pohromadě:</p>
          <ul className="list-disc space-y-3 pl-6">
            <li><strong>Tělo:</strong> Žádné složité biohackingové rituály. Základní péče, síla a normální jídlo, které dává smysl – od toho, na co se dívat při nákupu, až po to, jak to doma jednoduše uvařit.</li>
            <li><strong>Mysl:</strong> Jak fungovat s odporem, nechutí a tlakem, aniž by člověk musel hrát divadlo pro okolí nebo si nalhávat, že všechno je super.</li>
            <li><strong>Finance:</strong> První otázka není, kam investovat miliony. První otázka je: kolik mi po zaplacení běžného měsíce reálně zbývá a jak s těmi kartami, které držím v ruce, naložím dál.</li>
          </ul>
          <p>Nedávám sem teorii z knih, ale věci, které sám ověřuju v terénu. Nepotřebujeme mít stejnou startovní čáru ani stejné cíle. Pokud ale řešíš podobné věci a nechceš kolem toho zbytečnou omáčku, možná se ti tady pár konkrétních postupů bude hodit.</p>
        </div>
      </article>
    </main>
  );
}
