const WhyUsSection = () => {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <span className="text-xs font-body text-muted-foreground uppercase tracking-wider">
              Why us
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-normal text-foreground leading-tight">
              We've done the heavy lifting{" "}
              <span className="font-normal">for you</span>
            </h2>
          </div>
          
          <p className="text-lg md:text-xl font-body text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            BITSAVE's end-to-end solution reduces technical and security hassles, allowing you to focus entirely on growing your crypto wealth.
          </p>

          <div className="pt-8">
            <div className="grid grid-cols-3 md:grid-cols-5 gap-4 max-w-2xl mx-auto">
              {['Custody', 'Trading', 'Compliance', 'Security', 'Support'].map((service) => (
                <div 
                  key={service}
                  className="aspect-square rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center p-4"
                >
                  <span className="text-xs md:text-sm font-body text-foreground text-center">
                    {service}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
