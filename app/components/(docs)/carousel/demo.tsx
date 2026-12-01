"use client";

import { useEffect, useState } from "react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

const SLIDES = [
  { name: "Phones", src: "phones", alt: "Hand holding up a smartphone against a sunset sky" },
  { name: "Fashion", src: "fashion", alt: "Man in a denim overshirt and striped tee" },
  { name: "Beauty", src: "beauty", alt: "Woman applying a drop of face serum" },
  { name: "Home", src: "home", alt: "Bright living room with a sofa, rug and coffee table" },
  { name: "Vehicles", src: "vehicles", alt: "Classic black motorcycle parked on a road" },
  { name: "Fitness", src: "fitness", alt: "Woman stretching her arms overhead in a park" },
];

export default function CarouselDemo() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(1);

  useEffect(() => {
    if (!api) return;
    const update = () => setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", update);
    return () => {
      api.off("select", update);
    };
  }, [api]);

  return (
    <div className="flex h-full items-center justify-center overflow-y-auto p-card">
      <Carousel
        setApi={setApi}
        opts={{ align: "start" }}
        aria-label="Categories"
        className="flex w-full max-w-2xl flex-col gap-stack-md"
      >
        <CarouselContent>
          {SLIDES.map((slide, index) => (
            <CarouselItem
              key={slide.name}
              aria-label={`${index + 1} of ${SLIDES.length}`}
              className="basis-4/5 sm:basis-1/2"
            >
              <figure className="flex flex-col gap-stack-sm">
                <AspectRatio ratio={4 / 5} className="rounded-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/templates/ecommerce-01/category-${slide.src}.webp`} alt={slide.alt} />
                </AspectRatio>
                <figcaption className="type-label text-fg">{slide.name}</figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="flex items-center justify-between gap-stack-md">
          <span className="type-label-sm text-fg-muted tabular-nums">
            {current} / {SLIDES.length}
          </span>
          <div className="flex items-center gap-2">
            <CarouselPrevious />
            <CarouselNext />
          </div>
        </div>
      </Carousel>
    </div>
  );
}
