import { Button } from "@/components/ui/button";
import heroPhone from "@/assets/hero-phone.png";
import { useEffect, useState } from "react";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative overflow-hidden bg-background">
      {/* Background glow effects */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-glow opacity-30 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-glow opacity-20 blur-3xl"></div>
      
      <div className="container mx-auto px-6 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight">
              The Future of{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Crypto Investing
              </span>{" "}
              is Here
            </h1>
            
            <p className="text-lg md:text-xl font-body text-muted-foreground max-w-xl">
              BITSAVE makes secure, smart cryptocurrency investment accessible to everyone.
              Grow your wealth in the digital age.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="font-heading font-semibold text-lg group animate-pulse hover:animate-none"
              >
                Invest Now
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="font-heading font-semibold text-lg"
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Right Column - Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              <img 
                src={heroPhone} 
                alt="BITSAVE App Interface" 
                className="w-full h-auto drop-shadow-2xl animate-fade-in"
              />
            </div>
            
            {/* Tech elements */}
            <div className="absolute inset-0 -z-10">
              <div className="absolute top-1/4 left-0 w-32 h-32 border border-primary/30 rounded-full animate-ping"></div>
              <div className="absolute bottom-1/4 right-0 w-40 h-40 border border-secondary/30 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
