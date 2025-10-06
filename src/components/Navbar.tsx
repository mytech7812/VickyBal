import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="border-b border-border bg-background sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-6 py-5">
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-foreground" style={{ clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)' }}></div>
            <h1 className="text-xl font-heading font-semibold tracking-wider">
              BITSAVE
            </h1>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button className="text-sm font-body text-foreground hover:text-foreground/70 transition-colors flex items-center gap-1">
              SOLUTIONS <ChevronDown className="w-4 h-4" />
            </button>
            <button className="text-sm font-body text-foreground hover:text-foreground/70 transition-colors flex items-center gap-1">
              COMPANY <ChevronDown className="w-4 h-4" />
            </button>
            <button className="text-sm font-body text-foreground hover:text-foreground/70 transition-colors flex items-center gap-1">
              LEGAL <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden sm:inline-flex text-sm">
            PARTNER LOGIN
          </Button>
          <Button variant="default" size="default" className="text-sm font-semibold">
            INVEST NOW
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
