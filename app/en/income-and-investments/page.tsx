import { IncomeOverview } from "@/components/income-overview";

export const metadata = {
  title: "Income and investments | Vlastní směr",
  description: "Follow markets, track holdings and explore the investment calculator.",
};

export default function IncomePage() {
  return <IncomeOverview language="en" />;
}
