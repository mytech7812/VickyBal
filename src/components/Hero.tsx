import { Button } from "@/components/ui/button";
import heroPhone from "@/assets/hero-phone.png";
import { ArrowRight, ChevronRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 py-24 md:py-32 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8 max-w-xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-normal leading-[1.1] text-foreground">
              The easy way to invest in{" "}
              <span className="font-normal">
                crypto and DeFi
              </span>
            </h1>
            
            <p className="text-lg md:text-xl font-body text-muted-foreground max-w-lg leading-relaxed">
              A single platform for individuals to access cryptocurrency investing and DeFi products.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                size="lg" 
                className="font-body font-medium text-sm rounded-full group"
              >
                <ArrowRight className="w-4 h-4 mr-2" />
                INVEST NOW
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="font-body font-medium text-sm rounded-full"
              >
                <ChevronRight className="w-4 h-4 mr-1" />
                SEE MORE
              </Button>
            </div>
          </div>

          {/* Right Column - Hero Image */}
          <div className="relative lg:ml-auto">
            <div className="relative z-10">
              <img 
                src={heroPhone} 
                alt="Hand holding phone with BITSAVE app interface" 
                className="w-full max-w-lg h-auto mx-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
