import { ArrowDownLeft as ArrowDownLeftIcon, ArrowUpRight as ArrowUpRightIcon } from "reicon-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function CardDemo() {
  return (
    <div className="flex h-full items-center justify-center p-card">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Naira wallet</CardTitle>
          <CardDescription>Available balance</CardDescription>
          <CardAction>
            <Badge variant="success">Active</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="type-display-number text-fg tabular-nums">₦482,100.00</p>
          <p className="mt-stack-xs type-body-sm text-gain-text">+₦12,400 this week</p>
        </CardContent>
        <CardFooter>
          <Button className="flex-1">
            <ArrowDownLeftIcon />
            Add money
          </Button>
          <Button variant="outline" className="flex-1">
            <ArrowUpRightIcon />
            Send
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
