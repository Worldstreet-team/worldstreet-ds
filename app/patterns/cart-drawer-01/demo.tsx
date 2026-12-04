"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CartDrawer } from "@/components/patterns/cart-drawer-01/cart-drawer";
import { FREE_DELIVERY_AT, SAMPLE_CART } from "@/components/patterns/cart-drawer-01/cart-drawer-01-data";
import { localizeAssets } from "@/lib/demo-assets";

const CART = localizeAssets(SAMPLE_CART);

export default function CartDrawerDemo() {
  const [items, setItems] = useState(CART);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-stack-md p-card">
      <div className="flex items-center gap-stack-sm">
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
        <span className="type-body-sm text-fg-muted">Open the cart</span>
      </div>
      {items.length < CART.length && (
        <Button variant="link" onClick={() => setItems(CART)}>
          Put the removed items back
        </Button>
      )}
    </div>
  );
}
