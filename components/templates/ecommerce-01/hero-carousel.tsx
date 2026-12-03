"use client";

import * as React from "react";
import { ArrowLeftIcon, ArrowRightIcon, PauseIcon, PlayIcon } from "@phosphor-icons/react/ssr";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import { SLIDES } from "@/components/templates/ecommerce-01/data";

const INTERVAL = 6000;
const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function HeroCarousel() {
  const [index, setIndex] = React.useState(0);
  const [choice, setChoice] = React.useState<boolean | null>(null);
  const reduced = React.useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED).matches,
    () => true,
  );
  // autoplay starts only for people who have not asked for reduced motion
  const playing = choice ?? !reduced;
  const slide = SLIDES[index];

  React.useEffect(() => {
    if (!playing) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % SLIDES.length),
      INTERVAL,
    );
    return () => clearInterval(timer);
  }, [playing]);

  const go = (step: number) =>
    setIndex((i) => (i + step + SLIDES.length) % SLIDES.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured"
      className="mx-auto w-full max-w-page px-gutter"
    >
      <div className="grid overflow-hidden rounded-card border border-line-subtle lg:grid-cols-2">
        <div
          key={index}
          role="group"
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${SLIDES.length}`}
          aria-live={playing ? "off" : "polite"}
          className="flex flex-col justify-center gap-stack-md p-card transition-opacity duration-considered starting:opacity-0 motion-reduce:transition-none lg:py-section"
        >
          <span className="type-label text-brand-text">{slide.eyebrow}</span>
          <h1 className="max-w-md text-balance type-heading-1 text-fg">
            {slide.title}
          </h1>
          <p className="max-w-md type-body text-fg-muted">{slide.body}</p>
          <div>
            <Button variant="inverse" size="lg" className="rounded-pill">
              {slide.cta}
              <ArrowRightIcon weight="regular" />
            </Button>
          </div>
        </div>

        <div className="relative">
          <AspectRatio ratio={4 / 3} className="lg:aspect-auto lg:h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={slide.image}
              src={slide.image}
              alt={slide.alt}
              className="transition-opacity duration-considered starting:opacity-0 motion-reduce:transition-none"
            />
          </AspectRatio>

          <div className="absolute right-4 bottom-4 flex items-center gap-1 rounded-pill bg-canvas/85 p-1 backdrop-blur-sm">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={playing ? "Pause slides" : "Play slides"}
              onClick={() => setChoice(!playing)}
              className="rounded-pill"
            >
              {playing ? <PauseIcon weight="duotone" /> : <PlayIcon weight="duotone" />}
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Previous slide"
              onClick={() => go(-1)}
              className="rounded-pill"
            >
              <ArrowLeftIcon weight="regular" />
            </Button>
            <span className="px-1 type-label-sm text-fg tabular-nums">
              {index + 1} / {SLIDES.length}
            </span>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Next slide"
              onClick={() => go(1)}
              className="rounded-pill"
            >
              <ArrowRightIcon weight="regular" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export { HeroCarousel };
