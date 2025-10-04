import Header from "@/components/Header";
import SwapCard from "@/components/SwapCard";
import PriceChart from "@/components/PriceChart";
import SwapTabs from "@/components/SwapTabs";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-6 max-w-7xl mx-auto">
          {/* Left Column - Swap Interface */}
          <div className="space-y-4">
            <SwapTabs />
            <SwapCard />
          </div>

          {/* Right Column - Price Chart */}
          <div>
            <PriceChart />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
