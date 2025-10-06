import { Code, Sparkles, LayoutDashboard } from "lucide-react";

const features = [
  {
    icon: Code,
    title: "Developer-first APIs",
    description: "Integrate with ease through our developer-first APIs.",
  },
  {
    icon: Sparkles,
    title: "Pre-built experiences",
    description: "Accelerate your time to market with our pre-built experiences.",
  },
  {
    icon: LayoutDashboard,
    title: "Back-office solutions",
    description: "A complete dashboard to effectively manage all your crypto accounts.",
  },
];

const HowWeHelpSection = () => {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="space-y-16">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-body text-muted-foreground uppercase tracking-wider">
              How we can help
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-normal text-foreground leading-tight">
              Launch and scale{" "}
              <span className="font-normal">with ease</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <div key={index} className="space-y-6">
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-heading font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-base font-body text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowWeHelpSection;
