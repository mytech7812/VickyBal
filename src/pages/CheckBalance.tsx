import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft } from "lucide-react";

const CheckBalance = () => {
  const { cardName } = useParams();
  const navigate = useNavigate();
  const [cardCode, setCardCode] = useState("");

  const handleCheckBalance = () => {
    console.log(`Checking balance for ${cardName} with code: ${cardCode}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Cards
        </Button>

        <div className="bg-card border-2 border-primary rounded-3xl p-8 md:p-12 shadow-2xl animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-4">
            {cardName}
          </h1>
          <p className="text-center text-muted-foreground mb-12">
            Enter your gift card details below
          </p>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Gift Card Code
              </label>
              <Input
                type="text"
                placeholder="Input your gift card code here"
                value={cardCode}
                onChange={(e) => setCardCode(e.target.value)}
                className="text-lg h-16 text-center text-xl"
              />
            </div>
            <Button
              onClick={handleCheckBalance}
              className="w-full h-16 text-xl font-bold"
              size="lg"
            >
              Check Balance
            </Button>
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>🔒 Your information is secure and never stored</p>
        </div>
      </div>
    </div>
  );
};

export default CheckBalance;
