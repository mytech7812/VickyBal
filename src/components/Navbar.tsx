import { Button } from "@/components/ui/button";

const Navbar = () => {
  const navLinks = ["Home", "Markets", "Learn", "About"];

  return (
    <nav className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-12">
          <h1 className="text-2xl font-heading font-bold bg-gradient-primary bg-clip-text text-transparent">
            BITSAVE
          </h1>
          
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors relative group"
              >
                {link}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden sm:inline-flex">
            Login
          </Button>
          <Button variant="default" size="default">
            Sign Up
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
