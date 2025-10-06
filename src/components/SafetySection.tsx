const securityFeatures = [
  {
    number: "01",
    title: "Regulated",
    description: "SEC-licensed investment advisor and FINRA-registered broker-dealer.",
  },
  {
    number: "02",
    title: "Cold Storage",
    description: "Custody of assets in institutional-grade cold storage, with multi-signature security protocols.",
  },
  {
    number: "03",
    title: "SOC-2 Certified",
    description: "Annual Type II assessment, upholding the highest security standards.",
  },
];

const SafetySection = () => {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="space-y-16">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-body text-muted-foreground uppercase tracking-wider">
              Reliable partner
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-normal text-foreground leading-tight">
              Safety, security, and compliance are fundamental to our offering
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {securityFeatures.map((feature, index) => (
              <div key={index} className="space-y-4">
                <div className="space-y-3">
                  <span className="text-sm font-body text-muted-foreground">
                    {feature.number}
                  </span>
                  <h3 className="text-2xl font-heading font-semibold text-foreground">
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

export default SafetySection;
