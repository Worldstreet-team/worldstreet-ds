"use client";

import * as React from "react";
import { Toaster, toast } from "@/components/ui/toast";
import { HeroCarousel } from "@/components/templates/ecommerce-01/hero-carousel";
import {
  CategoryCarousel,
  DealsSection,
  RecentlyViewed,
  type ProductActions,
} from "@/components/templates/ecommerce-01/product-sections";
import { StoreFooter } from "@/components/templates/ecommerce-01/store-footer";
import { StoreHeader } from "@/components/templates/ecommerce-01/store-header";
import { CategoryNav } from "@/components/patterns/category-nav-01/category-nav";
import {
  FLASH_DEAL_IDS,
  FLASH_SALE_HOURS,
  FLASH_STOCK,
  FREE_DELIVERY_AT,
  PRODUCTS,
  STORE,
  STORE_NAV,
} from "@/components/templates/ecommerce-01/data";
import { CartDrawer, type CartItem } from "@/components/patterns/cart-drawer-01/cart-drawer";
import { FlashDeals, type FlashDeal } from "@/components/patterns/flash-deals-01/flash-deals";

function Storefront() {
  const [cart, setCart] = React.useState<CartItem[]>([]);
  const [endsAt] = React.useState(() =>
    new Date(Date.now() + FLASH_SALE_HOURS * 3600_000).toISOString(),
  );
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const deals: FlashDeal[] = FLASH_DEAL_IDS.flatMap((id) => {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product?.originalPrice) return [];
    const [claimed, stock] = FLASH_STOCK[id];
    return [
      {
        id,
        title: product.title,
        href: "#",
        image: { src: product.image, alt: product.alt },
        // the sale takes a further 15% off the listed price
        price: Math.round((product.price * 0.85) / 100) * 100,
        originalPrice: product.originalPrice,
        claimed,
        stock,
      },
    ];
  });
  const [saved, setSaved] = React.useState<Set<string>>(() => new Set(["lipstick"]));

  const actions: ProductActions = {
    saved,
    onToggleSave: (product, next) => {
      setSaved((current) => {
        const updated = new Set(current);
        if (next) updated.add(product.id);
        else updated.delete(product.id);
        return updated;
      });
      toast(next ? "Saved for later" : "Removed from saved", {
        description: product.title,
      });
    },
    onAddToCart: (product) => {
      setCart((items) =>
        items.some((item) => item.id === product.id)
          ? items.map((item) =>
              item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
            )
          : [
              ...items,
              {
                id: product.id,
                title: product.title,
                image: { src: product.image, alt: product.alt },
                price: product.price,
                quantity: 1,
                variant: product.options.join(", "),
              },
            ],
      );
      toast.success("Added to cart", { description: product.title });
    },
    onChooseOptions: (product) =>
      toast.info("Choose options", {
        description: `Pick ${product.options.join(" and ").toLowerCase()} on the product page.`,
      }),
  };

  return (
    <div data-slot="storefront" className="flex min-h-svh flex-col bg-canvas text-fg">
      <StoreHeader
        cartCount={cartCount}
        savedCount={saved.size}
        cart={
          <CartDrawer
            items={cart}
            freeDeliveryAt={FREE_DELIVERY_AT}
            currency={STORE.currency}
            locale={STORE.locale}
            onQuantityChange={(id, quantity) =>
              setCart((items) => items.map((item) => (item.id === id ? { ...item, quantity } : item)))
            }
            onRemove={(id) => setCart((items) => items.filter((item) => item.id !== id))}
            onCheckout={() => toast.info("Checkout", { description: "This is where payment would start." })}
          />
        }
      />
      <CategoryNav items={STORE_NAV} label="Categories" />
      <main className="flex flex-col gap-section py-stack-lg">
        <HeroCarousel />
        <FlashDeals
          deals={deals}
          endsAt={endsAt}
          href="#"
          currency={STORE.currency}
          locale={STORE.locale}
          className="mx-auto w-full max-w-page px-gutter"
        />
        <CategoryCarousel />
        <DealsSection {...actions} />
        <RecentlyViewed {...actions} />
      </main>
      <StoreFooter />
      <Toaster />
    </div>
  );
}

export { Storefront };
