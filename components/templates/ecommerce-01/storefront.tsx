"use client";

import * as React from "react";
import {
  ChevronDown as ChevronDownIcon,
  Location as LocationIcon,
  Menu as MenuIcon,
} from "reicon-react";
import { Button } from "@/components/ui/button";
import { Toaster, toast } from "@/components/ui/toast";
import { CategoryDrawer } from "@/components/patterns/category-nav-01/category-drawer";
import {
  CATEGORY_ACCOUNT_LINKS,
  CATEGORY_LINKS,
  CATEGORY_MENUS,
} from "@/components/patterns/category-nav-01/category-nav-01-data";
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
} from "@/components/templates/ecommerce-01/ecommerce-01-data";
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
        rating: product.rating,
        reviewCount: product.reviewCount,
        distance: product.distance,
        options: product.options,
      },
    ];
  });
  const [saved, setSaved] = React.useState<Set<string>>(() => new Set(["lipstick"]));

  const [failNext, setFailNext] = React.useState(false);
  const adding = React.useRef(new Set<string>());

  // stands in for your api: slow enough to see, and it fails when offline or when asked to
  const request = () =>
    new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        if (!navigator.onLine) return reject(new Error("You're offline."));
        if (failNext) {
          setFailNext(false);
          return reject(new Error("The server didn't answer."));
        }
        resolve();
      }, 900);
    });
  const reasonOf = (error: unknown) => (error instanceof Error ? error.message : "Something went wrong.");

  const mark = (id: string, on: boolean) =>
    setSaved((current) => {
      const updated = new Set(current);
      if (on) updated.add(id);
      else updated.delete(id);
      return updated;
    });

  const actions: ProductActions = {
    saved,
    // shows at once, and goes back if it can't be saved
    onToggleSave: async (product, next) => {
      mark(product.id, next);
      try {
        await request();
        toast(next ? "Saved for later" : "Removed from saved", { description: product.title });
      } catch (error) {
        mark(product.id, !next);
        toast.error(next ? "Not saved" : "Not removed", { description: reasonOf(error) });
      }
    },
    // the cart only changes once the item is really in it
    onAddToCart: async (product, selection) => {
      const variant = Object.values(selection).join(", ");
      // each choice, and each price, is its own line, so a sale price never merges with the listed one
      const id = `${product.id}:${variant}:${product.price}`;
      const detail = `${product.title}, ${variant}`;
      if (adding.current.has(id)) return;
      adding.current.add(id);
      const pending = toast.loading("Adding to cart", { description: detail });
      try {
        await request();
      } catch (error) {
        toast.error("Not added to cart", { id: pending, description: `${reasonOf(error)} Try again.` });
        return;
      } finally {
        adding.current.delete(id);
      }
      setCart((items) =>
        items.some((item) => item.id === id)
          ? items.map((item) =>
              item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
            )
          : [
              ...items,
              {
                id,
                title: product.title,
                image: { src: product.image, alt: product.alt },
                price: product.price,
                quantity: 1,
                variant,
              },
            ],
      );
      toast.success("Added to cart", { id: pending, description: detail });
    },
  };

  return (
    <div data-slot="storefront" data-experience="website" className="flex min-h-svh flex-col bg-canvas text-fg">
      <StoreHeader
        cartCount={cartCount}
        savedCount={saved.size}
        categories={STORE_NAV}
        menu={
          <CategoryDrawer
            items={STORE_NAV}
            menus={CATEGORY_MENUS}
            accountLinks={CATEGORY_ACCOUNT_LINKS}
            trigger={
              <Button variant="ghost" size="icon" aria-label="Menu" className="rounded-pill">
                <MenuIcon />
              </Button>
            }
          />
        }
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
            onCheckout={async () => {
              await request();
              toast.info("Checkout", { description: "This is where payment would start." });
            }}
          />
        }
      />
      {/* a lined strip instead of a band is a deliberate exception, recorded in DESIGN.md */}
      <CategoryNav
        items={STORE_NAV}
        menus={CATEGORY_MENUS}
        links={CATEGORY_LINKS}
        allHref="#"
        className="hidden border-b border-line-subtle bg-canvas md:block"
        end={
          <Button variant="ghost" size="sm">
            <LocationIcon />
            {STORE.location}
            <ChevronDownIcon className="size-glyph-sm" />
          </Button>
        }
      />
      <main className="flex flex-col gap-section py-stack-lg">
        <HeroCarousel />
        <FlashDeals
          deals={deals}
          endsAt={endsAt}
          href="#"
          currency={STORE.currency}
          locale={STORE.locale}
          saved={saved}
          onWishlistChange={(deal, next) => {
            const product = PRODUCTS.find((p) => p.id === deal.id);
            if (product) actions.onToggleSave(product, next);
          }}
          onAddToCart={(deal, selection) => {
            const product = PRODUCTS.find((p) => p.id === deal.id);
            if (product) actions.onAddToCart({ ...product, price: deal.price }, selection);
          }}
          className="mx-auto w-full max-w-page px-gutter"
        />
        <CategoryCarousel />
        <DealsSection {...actions} />
        <RecentlyViewed {...actions} />
      </main>
      <StoreFooter failNext={failNext} onFailNextChange={setFailNext} />
      <Toaster />
    </div>
  );
}

export { Storefront };
