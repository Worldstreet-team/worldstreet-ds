"use client";

import * as React from "react";
import { ChevronLeft as ChevronLeftIcon, ChevronRight as ChevronRightIcon } from "reicon-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

type GalleryImage = { src: string; alt: string };

function ProductGallery({
  images,
  ratio = 4 / 3,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  images: GalleryImage[];
  ratio?: number;
}) {
  const [index, setIndex] = React.useState(0);
  const image = images[index];
  const count = images.length;

  const go = (step: number) => setIndex((i) => (i + step + count) % count);

  return (
    <div
      data-slot="product-gallery"
      className={cn("@container flex flex-col gap-stack-sm", className)}
      {...props}
    >
      <div className="flex flex-col gap-stack-sm @xl:flex-row-reverse">
        <div className="relative min-w-0 flex-1">
          <AspectRatio ratio={ratio} className="rounded-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              className="transition-opacity duration-slow starting:opacity-0 motion-reduce:transition-none"
            />
          </AspectRatio>

          {count > 1 && (
            <>
              <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  aria-label="Previous photo"
                  onClick={() => go(-1)}
                  className="rounded-pill bg-canvas/85 backdrop-blur-sm hover:bg-canvas"
                >
                  <ChevronLeftIcon />
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  aria-label="Next photo"
                  onClick={() => go(1)}
                  className="rounded-pill bg-canvas/85 backdrop-blur-sm hover:bg-canvas"
                >
                  <ChevronRightIcon />
                </Button>
              </div>
              <span
                aria-live="polite"
                className="absolute right-3 bottom-3 rounded-pill bg-canvas/85 px-3 py-1 type-label-sm text-fg tabular-nums backdrop-blur-sm"
              >
                <span className="sr-only">Photo </span>
                {index + 1}
                <span aria-hidden> / </span>
                <span className="sr-only"> of </span>
                {count}
              </span>
            </>
          )}
        </div>

        {count > 1 && (
          <ScrollArea orientation="horizontal" className="@xl:shrink-0">
            <ToggleGroup
              type="single"
              variant="tile"
              size="lg"
              value={String(index)}
              onValueChange={(next) => next && setIndex(Number(next))}
              aria-label="Product photos"
              className="flex-nowrap gap-2 p-1 pb-3 @xl:flex-col @xl:p-0"
            >
              {images.map((thumb, i) => (
                <ToggleGroupItem key={thumb.src} value={String(i)} aria-label={`Photo ${i + 1}: ${thumb.alt}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={thumb.src} alt="" loading="lazy" />
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </ScrollArea>
        )}
      </div>
    </div>
  );
}

export { ProductGallery, type GalleryImage };
