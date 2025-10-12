import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  ShoppingCart, 
  Apple, 
  Gamepad2, 
  Tag, 
  CreditCard, 
  Sparkles,
  Gift,
  Zap,
  MoreHorizontal
} from "lucide-react";

const giftCards = [
  { 
    id: 1, 
    name: "Amazon", 
    icon: ShoppingCart,
    bgColor: "bg-gradient-to-br from-orange-400 to-orange-600",
    iconColor: "text-white"
  },
  { 
    id: 2, 
    name: "Apple/iTunes", 
    icon: Apple,
    bgColor: "bg-gradient-to-br from-gray-700 to-gray-900",
    iconColor: "text-white"
  },
  { 
    id: 3, 
    name: "Steam", 
    icon: Gamepad2,
    bgColor: "bg-gradient-to-br from-blue-500 to-blue-700",
    iconColor: "text-white"
  },
  { 
    id: 4, 
    name: "eBay", 
    icon: Tag,
    bgColor: "bg-gradient-to-br from-red-500 to-red-700",
    iconColor: "text-white"
  },
  { 
    id: 5, 
    name: "Vanilla Gift Card", 
    icon: Gift,
    bgColor: "bg-gradient-to-br from-yellow-400 to-yellow-600",
    iconColor: "text-white"
  },
  { 
    id: 6, 
    name: "Visa Gift Card", 
    icon: CreditCard,
    bgColor: "bg-gradient-to-br from-blue-600 to-blue-800",
    iconColor: "text-white"
  },
  { 
    id: 7, 
    name: "Sephora", 
    icon: Sparkles,
    bgColor: "bg-gradient-to-br from-black to-gray-800",
    iconColor: "text-white"
  },
  { 
    id: 8, 
    name: "Razer Gold", 
    icon: Zap,
    bgColor: "bg-gradient-to-br from-green-500 to-green-700",
    iconColor: "text-white"
  },
  { 
    id: 9, 
    name: "PlayStation", 
    icon: Gamepad2,
    bgColor: "bg-gradient-to-br from-blue-700 to-blue-900",
    iconColor: "text-white"
  },
  { 
    id: 10, 
    name: "Others", 
    icon: MoreHorizontal,
    bgColor: "bg-gradient-to-br from-gray-400 to-gray-600",
    iconColor: "text-white"
  },
];

const GiftCardChecker = () => {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [cardCode, setCardCode] = useState("");

  const handleCardClick = (cardName: string) => {
    setSelectedCard(cardName);
    setCardCode("");
    // Scroll to balance checker
    setTimeout(() => {
      document.getElementById('balance-checker')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'center'
      });
    }, 100);
  };

  const handleCheckBalance = () => {
    console.log(`Checking balance for ${selectedCard} with code: ${cardCode}`);
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Check Your Gift Card Balance
          </h1>
          <p className="text-muted-foreground text-lg">
            Select your gift card to check your balance
          </p>
        </header>

        <section className="mb-12">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {giftCards.map((card) => {
              const IconComponent = card.icon;
              return (
                <button
                  key={card.id}
                  onClick={() => handleCardClick(card.name)}
                  className={`group relative overflow-hidden rounded-xl border-2 transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                    selectedCard === card.name 
                      ? 'border-primary shadow-lg' 
                      : 'border-transparent hover:border-primary/50'
                  }`}
                >
                  <div className={`${card.bgColor} w-full aspect-square flex flex-col items-center justify-center p-6`}>
                    <IconComponent className={`${card.iconColor} w-16 h-16 md:w-20 md:h-20 mb-3`} strokeWidth={1.5} />
                    <span className="text-white font-bold text-sm md:text-base text-center">
                      {card.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

  {selectedCard && (
  <section 
    id="balance-checker"
    className={`bg-card border-2 rounded-2xl p-8 md:p-12 shadow-2xl transition-all duration-300 ${
      showRejection 
        ? 'border-red-500 animate-shake' 
        : 'border-primary'
    }`}
  >
    <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-8">
      {selectedCard}
    </h2>
    <div className="max-w-md mx-auto space-y-6">
      <div>
        <Input
          type="text"
          placeholder="Input your gift card code here"
          value={cardCode}
          onChange={(e) => setCardCode(e.target.value)}
          className={`text-lg h-14 text-center transition-colors ${
            showRejection 
              ? 'border-red-500 focus:border-red-500 text-red-600' 
              : 'border-input'
          }`}
          disabled={isSubmitting}
        />
      </div>
      <Button
        onClick={handleCheckBalance}
        className={`w-full h-16 text-xl font-bold transition-colors ${
          showRejection 
            ? 'bg-red-600 hover:bg-red-700' 
            : 'bg-primary hover:bg-primary/90'
        }`}
        size="lg"
        disabled={isSubmitting || (!cardCode.trim() && uploadedFiles.length === 0)}
      >
        {isSubmitting ? "Submitting..." : "Check Balance"}
      </Button>
      
      {/* Show rejection message only after submission */}
      {showRejection && (
        <div className="text-center mt-4 animate-fade-in">
          <p className="text-red-500 font-medium">
            Please try another card.
          </p>
        </div>
      )}
    </div>
  </section>
)}  
</div>
    </div>
  );
};

export default GiftCardChecker;
