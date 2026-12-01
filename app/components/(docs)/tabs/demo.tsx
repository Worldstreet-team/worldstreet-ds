import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function TabsDemo() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-stack-xl p-card">
      <Tabs defaultValue="buy" className="w-full max-w-sm">
        <TabsList className="w-full">
          <TabsTrigger value="buy">Buy</TabsTrigger>
          <TabsTrigger value="sell">Sell</TabsTrigger>
          <TabsTrigger value="swap">Swap</TabsTrigger>
        </TabsList>
        <TabsContent value="buy" className="text-fg-muted">Buy gold at today&apos;s price.</TabsContent>
        <TabsContent value="sell" className="text-fg-muted">Sell from your holdings, paid out in minutes.</TabsContent>
        <TabsContent value="swap" className="text-fg-muted">Swap between any two of your wallets.</TabsContent>
      </Tabs>

      <Tabs defaultValue="overview" className="w-full max-w-sm">
        <TabsList variant="line">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="statements">Statements</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="text-fg-muted">Balances across every wallet.</TabsContent>
        <TabsContent value="activity" className="text-fg-muted">Every transfer, newest first.</TabsContent>
        <TabsContent value="statements" className="text-fg-muted">Monthly PDFs for your records.</TabsContent>
      </Tabs>
    </div>
  );
}
