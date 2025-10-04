import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const SwapTabs = () => {
  return (
    <Tabs defaultValue="swap" className="w-full">
      <TabsList className="grid w-full grid-cols-3 bg-secondary">
        <TabsTrigger value="swap">Swap</TabsTrigger>
        <TabsTrigger value="twap">TWAP</TabsTrigger>
        <TabsTrigger value="limit">Limit</TabsTrigger>
      </TabsList>
    </Tabs>
  );
};

export default SwapTabs;
