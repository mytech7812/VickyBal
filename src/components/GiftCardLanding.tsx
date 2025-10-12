import { useNavigate } from "react-router-dom";
import { Shield, Zap, CreditCard } from "lucide-react";
import LandingNavbar from "./LandingNavbar";
import amazonImg from "@/assets/cards/amazon.png";
import appleImg from "@/assets/cards/apple.png";
import steamImg from "@/assets/cards/steam.png";
import ebayImg from "@/assets/cards/ebay.png";
import vanillaImg from "@/assets/cards/vanilla.png";
import visaImg from "@/assets/cards/visa.png";
import sephoraImg from "@/assets/cards/sephora.png";
import razerImg from "@/assets/cards/razer.png";
import playstationImg from "@/assets/cards/playstation.png";
import othersImg from "@/assets/cards/others.png";

const giftCards = [
  { id: 1, name: "Amazon", image: amazonImg },
  { id: 2, name: "Apple/iTunes", image: appleImg },
  { id: 3, name: "Steam", image: steamImg },
  { id: 4, name: "eBay", image: ebayImg },
  { id: 5, name: "Vanilla Gift Card", image: vanillaImg },
  { id: 6, name: "Visa Gift Card", image: visaImg },
  { id: 7, name: "Sephora", image: sephoraImg },
  { id: 8, name: "Razer Gold", image: razerImg },
  { id: 9, name: "PlayStation", image: playstationImg },
  { id: 10, name: "Others", image: othersImg },
];

const GiftCardLanding = () => {
  const navigate = useNavigate();

  const handleCardClick = (cardName: string) => {
    navigate(`/check/${encodeURIComponent(cardName)}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl" />
      </div>
      
      <LandingNavbar />
      {/* Header */}
      <header className="text-center pt-16 pb-12 px-4 relative z-10">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-fade-in">
          Check Your Gift Card Balance Instantly
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Select your gift card type below to check your remaining balance quickly and securely
        </p>
      </header>

      {/* Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-20 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {giftCards.map((card) => (
            <button
              key={card.id}
              onClick={() => handleCardClick(card.name)}
              className="group relative overflow-hidden rounded-2xl bg-card border-2 border-border transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:border-primary hover:-translate-y-2"
            >
              <div className="aspect-square p-6 flex flex-col items-center justify-center bg-gradient-to-br from-card to-muted/10">
                <div className="w-full h-32 mb-4 flex items-center justify-center">
                  <img 
                    src={card.image} 
                    alt={card.name} 
                    className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <span className="text-sm md:text-base font-semibold text-foreground text-center">
                  {card.name}
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/80 backdrop-blur-sm border-t border-border py-16 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
            Why Choose Our Service?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4 p-6 rounded-xl bg-gradient-to-br from-muted/50 to-transparent border border-border hover:border-primary transition-colors duration-300">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Instant Results</h3>
              <p className="text-muted-foreground">
                Get your balance information in seconds
              </p>
            </div>
            <div className="text-center space-y-4 p-6 rounded-xl bg-gradient-to-br from-muted/50 to-transparent border border-border hover:border-primary transition-colors duration-300">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Secure & Private</h3>
              <p className="text-muted-foreground">
                Your card information is never stored
              </p>
            </div>
            <div className="text-center space-y-4 p-6 rounded-xl bg-gradient-to-br from-muted/50 to-transparent border border-border hover:border-primary transition-colors duration-300">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                <CreditCard className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Multiple Cards</h3>
              <p className="text-muted-foreground">
                Support for all major gift card brands
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default GiftCardLanding;
