"use client";

import { useState } from "react";
import { CartDrawer } from "@/components/patterns/cart-drawer-01/cart-drawer";
import { FREE_DELIVERY_AT, SAMPLE_CART } from "@/components/patterns/cart-drawer-01/cart-drawer-01-data";

export default function Page() {
  const [items, setItems] = useState(SAMPLE_CART);

  return (
    <main className="flex min-h-svh items-start justify-end p-card">
      <CartDrawer
        items={items}
        freeDeliveryAt={FREE_DELIVERY_AT}
        currency="NGN"
        locale="en-NG"
        onQuantityChange={(id, quantity) =>
          setItems((list) => list.map((item) => (item.id === id ? { ...item, quantity } : item)))
        }
        onRemove={(id) => setItems((list) => list.filter((item) => item.id !== id))}
      />
    </main>
  );
}
