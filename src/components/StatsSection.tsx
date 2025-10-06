import { useEffect, useState, useRef } from "react";
import { TrendingUp, Users, Shield, Globe, Clock, Headphones } from "lucide-react";

const stats = [
  { icon: TrendingUp, label: "Trading Volume", value: 500, suffix: "M+", prefix: "$" },
  { icon: Users, label: "Total Users", value: 150, suffix: "K+" },
  { icon: Shield, label: "Assets Secured", value: 1.2, suffix: "B+", prefix: "$" },
  { icon: Globe, label: "Countries", value: 50, suffix: "+" },
  { icon: Clock, label: "Uptime", value: 99.9, suffix: "%" },
  { icon: Headphones, label: "Support", value: 24, suffix: "/7" },
];

const StatsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, index) => (
            <StatCard 
              key={stat.label} 
              {...stat} 
              isVisible={isVisible}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface StatCardProps {
  icon: any;
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  isVisible: boolean;
  delay: number;
}

const StatCard = ({ icon: Icon, label, value, suffix, prefix = "", isVisible, delay }: StatCardProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isVisible) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      const stepDuration = duration / steps;

      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(current);
        }
      }, stepDuration);

      return () => clearInterval(timer);
    }
  }, [isVisible, value]);

  return (
    <div 
      className="group relative bg-card border border-glass-border rounded-xl p-6 backdrop-blur-sm transition-all duration-300 hover:translate-y-[-4px] hover:shadow-[0_0_30px_hsl(var(--glow-primary)/0.3)]"
      style={{ 
        transitionDelay: `${delay}ms`,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)'
      }}
    >
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <div className="space-y-1">
          <div className="text-2xl md:text-3xl font-heading font-bold text-foreground">
            {prefix}{count.toFixed(value % 1 !== 0 ? 1 : 0)}{suffix}
          </div>
          <div className="text-xs font-body text-muted-foreground">{label}</div>
        </div>
      </div>
      
      {/* Subtle glow effect */}
      <div className="absolute inset-0 rounded-xl bg-gradient-primary opacity-0 group-hover:opacity-10 transition-opacity blur-xl"></div>
    </div>
  );
};

export default StatsSection;
