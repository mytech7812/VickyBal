import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import solLogo from "@/assets/sol-logo.png";
import theLogo from "@/assets/the-logo.png";

const PriceChart = () => {
  const timeRanges = ["24H", "1W", "1M", "1Y"];

  return (
    <Card className="bg-card border-glass-border backdrop-blur-sm p-6">
      <div className="space-y-6">
        {/* Token Info */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              <img src={solLogo} alt="SOL" className="w-8 h-8 rounded-full border-2 border-background" />
              <img src={theLogo} alt="THE" className="w-8 h-8 rounded-full border-2 border-background" />
            </div>
            <div>
              <h3 className="font-semibold">SOL/THE</h3>
            </div>
          </div>
          <div className="flex gap-2">
            {timeRanges.map((range) => (
              <Button
                key={range}
                variant="ghost"
                size="sm"
                className="h-8 text-xs"
              >
                {range}
              </Button>
            ))}
          </div>
        </div>

        {/* Price Info */}
        <div>
          <div className="text-3xl font-bold">497.5</div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-destructive">-1.82%</span>
            <span className="text-muted-foreground">Oct 04, 2025, 11:32 AM</span>
          </div>
        </div>

        {/* Chart */}
        <div className="relative h-64 rounded-lg overflow-hidden">
          <svg className="w-full h-full" viewBox="0 0 800 256" preserveAspectRatio="none">
            <defs>
              <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--chart-gradient-start))" stopOpacity="0.4" />
                <stop offset="100%" stopColor="hsl(var(--chart-gradient-end))" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <path
              d="M 0 100 L 100 90 L 200 70 L 300 85 L 400 65 L 500 80 L 600 60 L 700 120 L 800 150"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
            />
            <path
              d="M 0 100 L 100 90 L 200 70 L 300 85 L 400 65 L 500 80 L 600 60 L 700 120 L 800 150 L 800 256 L 0 256 Z"
              fill="url(#chartGradient)"
            />
          </svg>
          <div className="absolute bottom-2 left-2 right-2 flex justify-between text-xs text-muted-foreground">
            <span>14:00</span>
            <span>20:00</span>
            <span>02:00</span>
            <span>08:00</span>
            <span>11:32</span>
          </div>
        </div>

        {/* Order Routing */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold">Order Routing</h4>
            <Button variant="ghost" size="sm" className="h-8 text-xs gap-2">
              <RefreshCw className="h-3 w-3" />
              Refresh Quote
            </Button>
          </div>
          <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
            <div className="flex items-center gap-2">
              <img src={solLogo} alt="SOL" className="w-5 h-5 rounded-full" />
              <span className="text-sm">0 SOL</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm">0 THE</span>
              <img src={theLogo} alt="THE" className="w-5 h-5 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default PriceChart;
