import { IncomeOverview } from "@/components/income-overview";

export const metadata = {
  title: "Příjmy a investice | Vlastní směr",
  description: "Sleduj trhy, eviduj své investice a vyzkoušej investiční kalkulačku.",
};

export default function IncomePage() {
  return <IncomeOverview language="cs" />;
}
