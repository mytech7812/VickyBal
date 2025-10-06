import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const solutions = [
  {
    tag: "Solutions",
    title: "Crypto Portfolio",
    description: "Build diversified crypto portfolios with advanced rebalancing, from custom allocations to automated DCA strategies, in a fully automated and highly scalable way.",
    link: "#",
  },
  {
    tag: "Solutions",
    title: "Staking & Yield",
    description: "Provide staking and yield generation accounts for individuals, offering access to high-yield instruments such as staking rewards, liquidity pools, and DeFi protocols.",
    link: "#",
  },
  {
    tag: "Solutions",
    title: "Trading",
    description: "Launch modern crypto trading experiences with access to fractional cryptocurrencies, tokens, NFTs, and DeFi assets, spanning both major and emerging markets.",
    link: "#",
  },
];

const SolutionsSection = () => {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <Card 
              key={index} 
              className="p-8 space-y-6 border-border hover:shadow-lg transition-all duration-300 bg-card"
            >
              <div className="space-y-4">
                <span className="text-xs font-body text-muted-foreground uppercase tracking-wider">
                  {solution.tag}
                </span>
                <h2 className="text-3xl font-heading font-normal text-foreground">
                  {solution.title}
                </h2>
                <p className="text-base font-body text-muted-foreground leading-relaxed">
                  {solution.description}
                </p>
              </div>
              <Button 
                variant="link" 
                className="p-0 h-auto text-foreground hover:text-primary transition-colors font-body"
              >
                Learn more <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
