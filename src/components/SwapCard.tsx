import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowDownUp, ChevronDown, Settings } from "lucide-react";
import solLogo from "@/assets/sol-logo.png";
import theLogo from "@/assets/the-logo.png";

const SwapCard = () => {
  const percentages = ["10%", "25%", "50%", "Max"];

  return (
    <Card className="bg-card border-glass-border backdrop-blur-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Swap</h2>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Settings className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-4">
        {/* From Token */}
        <div className="space-y-2">
          <div className="flex justify-end gap-2">
            {percentages.map((percent) => (
              <Button
                key={percent}
                variant="ghost"
                size="sm"
                className="h-7 text-xs text-muted-foreground hover:text-foreground"
              >
                {percent}
              </Button>
            ))}
          </div>

          <div className="bg-secondary rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <Input
                type="text"
                placeholder="0.0"
                className="bg-transparent border-0 text-2xl font-semibold p-0 h-auto focus-visible:ring-0"
              />
              <Button
                variant="secondary"
                className="bg-muted hover:bg-muted/80 rounded-full flex items-center gap-2"
              >
                <img src={solLogo} alt="SOL" className="w-6 h-6 rounded-full" />
                <span>SOL</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>$0</span>
              <span>Balance: 0</span>
            </div>
          </div>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center -my-2 relative z-10">
          <Button
            variant="secondary"
            size="icon"
            className="rounded-full bg-secondary hover:bg-secondary/80 border-2 border-background"
          >
            <ArrowDownUp className="h-4 w-4" />
          </Button>
        </div>

        {/* To Token */}
        <div className="bg-secondary rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <Input
              type="text"
              placeholder="0.0"
              className="bg-transparent border-0 text-2xl font-semibold p-0 h-auto focus-visible:ring-0"
            />
            <Button
              variant="secondary"
              className="bg-muted hover:bg-muted/80 rounded-full flex items-center gap-2"
            >
              <img src={theLogo} alt="THE" className="w-6 h-6 rounded-full" />
              <span>THE</span>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>$0</span>
            <span>Balance: 0</span>
          </div>
        </div>

        {/* Connect Wallet Button */}
        <Button className="w-full bg-primary hover:bg-primary/90 h-12 text-base font-semibold">
          Connect Wallet
        </Button>
      </div>
    </Card>
  );
};

export default SwapCard;
