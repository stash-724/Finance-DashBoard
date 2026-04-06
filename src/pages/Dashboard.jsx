import Navbar from "../components/common/Navbar";
import SummaryCards from "../components/dashboard/SummaryCards";
import ChartsSection from "../components/dashboard/ChartsSection";
import TransactionsTable from "../components/transactions/TransactionsTable";
import Insights from "../components/insights/Insights";
export default function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        <SummaryCards />
        <ChartsSection />
        {/* <div className="grid md:grid-cols-2 gap-6"> */}
          <Insights />
        {/* </div> */}
        <TransactionsTable />


      </div>
    </>
  );
}