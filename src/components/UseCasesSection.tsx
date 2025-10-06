import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

const useCases = [
  {
    title: "Individual Investors",
    description: "Build wealth and grow your crypto portfolio with self-service digital investment solutions.",
  },
  {
    title: "Crypto Enthusiasts",
    description: "Drive engagement and retention by empowering yourself to explore DeFi and maximize yields.",
  },
  {
    title: "Business Treasuries",
    description: "Expand your corporate treasury with access to crypto treasury management services.",
  },
];

const UseCasesSection = () => {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-body text-muted-foreground uppercase tracking-wider">
              For who
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-normal text-foreground leading-tight">
              Tailored to your use case
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {useCases.map((useCase, index) => (
              <Card 
                key={index} 
                className="p-8 space-y-4 border-border hover:shadow-lg hover:border-primary/30 transition-all duration-300 bg-card group cursor-pointer"
              >
                <h3 className="text-xl font-heading font-semibold text-foreground">
                  {useCase.title}
                </h3>
                <p className="text-base font-body text-muted-foreground leading-relaxed pb-2">
                  {useCase.description}
                </p>
                <div className="flex items-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCasesSection;
