import { OrderTracker } from "@/components/patterns/order-tracker-01/order-tracker";
import { ORDER_ITEM, ORDER_STEPS } from "@/components/patterns/order-tracker-01/order-tracker-01-data";

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl p-card">
      <OrderTracker
        orderNumber="WS-48213"
        placedAt="2026-11-27T09:14:00Z"
        seller="Kanmi Leather Works"
        steps={ORDER_STEPS}
        current={4}
        item={ORDER_ITEM}
        confirmBy="2026-12-03T15:25:00Z"
        currency="NGN"
        locale="en-NG"
      />
    </main>
  );
}
