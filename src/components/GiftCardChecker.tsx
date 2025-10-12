import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const giftCards = [
  { id: 1, name: "Amazon", color: "bg-orange-500" },
  { id: 2, name: "Apple/iTunes", color: "bg-gray-800" },
  { id: 3, name: "Steam", color: "bg-blue-600" },
  { id: 4, name: "eBay", color: "bg-red-500" },
  { id: 5, name: "Vanilla Gift Card", color: "bg-yellow-500" },
  { id: 6, name: "Visa Gift Card", color: "bg-blue-700" },
  { id: 7, name: "Sephora", color: "bg-black" },
  { id: 8, name: "Razer Gold", color: "bg-green-500" },
  { id: 9, name: "PlayStation", color: "bg-blue-800" },
];

const GiftCardChecker = () => {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [cardCode, setCardCode] = useState("");
  const [isCheckerVisible, setIsCheckerVisible] = useState(false);

  const handleCardClick = (cardName: string) => {
    setSelectedCard(cardName);
    setIsCheckerVisible(true);
    setCardCode("");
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
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {giftCards.map((card) => (
              <button
                key={card.id}
                onClick={() => handleCardClick(card.name)}
                className="group relative overflow-hidden rounded-lg border border-border bg-card p-6 md:p-8 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-primary"
              >
                <div className={`${card.color} w-full h-32 rounded-md mb-4 flex items-center justify-center`}>
                  <span className="text-white font-bold text-lg md:text-xl text-center px-2">
                    {card.name}
                  </span>
                </div>
                <p className="text-sm font-semibold text-foreground text-center">
                  {card.name}
                </p>
              </button>
            ))}
          </div>
        </section>

        <section className="bg-muted/30 rounded-lg p-6 md:p-8 border border-border">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Other Gift Cards
          </h2>
          <p className="text-muted-foreground">
            More gift cards coming soon...
          </p>
        </section>

        {isCheckerVisible && (
          <section className="mt-12 bg-card border border-border rounded-lg p-6 md:p-8 shadow-lg animate-fade-in">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              Check Your {selectedCard} Balance
            </h2>
            <div className="space-y-4">
              <div>
                <Input
                  type="text"
                  placeholder="Enter your gift card code here"
                  value={cardCode}
                  onChange={(e) => setCardCode(e.target.value)}
                  className="text-lg"
                />
              </div>
              <Button
                onClick={handleCheckBalance}
                className="w-full md:w-auto"
                size="lg"
              >
                Check Balance
              </Button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default GiftCardChecker;
