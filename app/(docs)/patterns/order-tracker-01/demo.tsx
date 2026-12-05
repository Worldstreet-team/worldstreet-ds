import { OrderTracker } from "@/components/patterns/order-tracker-01/order-tracker";
import { ORDER_ITEM, ORDER_STEPS } from "@/components/patterns/order-tracker-01/order-tracker-01-data";
import { localizeAssets } from "@/lib/demo-assets";

export default function OrderTrackerDemo() {
  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-4xl px-card pt-section pb-card">
        <OrderTracker
          orderNumber="WS-48213"
          placedAt="2026-11-27T09:14:00Z"
          seller="Kanmi Leather Works"
          steps={ORDER_STEPS}
          current={4}
          item={localizeAssets(ORDER_ITEM)}
          confirmBy="2026-12-03T15:25:00Z"
          currency="NGN"
          locale="en-NG"
        />
      </div>
    </div>
  );
}
