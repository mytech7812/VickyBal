import { Button } from "@/components/ui/button";

const Header = () => {
  const navItems = ["Trade", "Pools", "Dashboard", "Analytics", "Content Studio", "More"];

  return (
    <header className="border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center">
              <span className="text-primary font-bold text-xl">Π</span>
            </div>
            <span className="text-xl font-bold">THENA</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            <span>$0.453</span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
            <span>🌐</span>
            <span>EN</span>
          </div>
          <Button variant="default" className="bg-primary hover:bg-primary/90">
            Connect Wallet
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
