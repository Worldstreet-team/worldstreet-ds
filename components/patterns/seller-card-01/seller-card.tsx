"use client";

import * as React from "react";
import { ChatCircleIcon, CheckIcon, PlusIcon, SealCheckIcon, StorefrontIcon } from "@phosphor-icons/react/ssr";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

type SellerStat = { label: string; value: string };

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function SellerCard({
  name,
  href,
  avatar,
  verified = false,
  location,
  memberSince,
  stats = [],
  following,
  defaultFollowing = false,
  onFollowChange,
  onMessage,
  className,
  ...props
}: React.ComponentProps<"section"> & {
  name: string;
  href: string;
  avatar?: string;
  verified?: boolean;
  location?: string;
  memberSince?: string;
  stats?: SellerStat[];
  following?: boolean;
  defaultFollowing?: boolean;
  onFollowChange?: (following: boolean) => void;
  onMessage?: () => void;
}) {
  const id = React.useId();
  const [localFollowing, setLocalFollowing] = React.useState(defaultFollowing);
  const isFollowing = following ?? localFollowing;
  const meta = [location, memberSince && `Selling since ${memberSince}`].filter(Boolean);

  const toggleFollow = () => {
    setLocalFollowing(!isFollowing);
    onFollowChange?.(!isFollowing);
  };

  return (
    <section
      data-slot="seller-card"
      aria-labelledby={`${id}-name`}
      className={cn(
        "@container flex flex-col gap-stack-md rounded-card border border-line-subtle p-card-sm @sm:p-card",
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-stack-sm">
        <Avatar size="lg">
          {avatar && <AvatarImage src={avatar} alt="" />}
          <AvatarFallback>{initials(name)}</AvatarFallback>
        </Avatar>
        <div className="flex min-w-0 flex-col gap-1">
          <p className="type-caption text-fg-muted">Sold by</p>
          <h2 id={`${id}-name`} className="flex items-center gap-1 type-heading-4 text-fg">
            <a href={href} className="truncate rounded-xs hover:underline hover:underline-offset-4">
              {name}
            </a>
            {verified && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <span tabIndex={0} className="inline-flex shrink-0 rounded-pill text-brand-text">
                    <SealCheckIcon weight="fill" aria-label="Verified seller" className="size-icon-sm" />
                  </span>
                </TooltipTrigger>
                <TooltipContent>ID and address checked by us</TooltipContent>
              </Tooltip>
            )}
          </h2>
          {meta.length > 0 && <p className="truncate type-body-sm text-fg-muted">{meta.join(" · ")}</p>}
        </div>
      </div>

      {stats.length > 0 && (
        <dl className="grid grid-cols-3 border-y border-line-subtle py-stack-sm">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={cn(
                "flex flex-col gap-1 px-stack-sm first:pl-0",
                index > 0 && "border-l border-line-subtle",
              )}
            >
              <dt className="order-last type-caption text-fg-muted">{stat.label}</dt>
              <dd className="type-label text-fg tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="flex flex-wrap gap-stack-sm">
        <Button variant="outline" onClick={onMessage} className="flex-1">
          <ChatCircleIcon weight="duotone" />
          Message
        </Button>
        <Button
          variant={isFollowing ? "secondary" : "outline"}
          aria-pressed={isFollowing}
          onClick={toggleFollow}
          className="flex-1"
        >
          {isFollowing ? <CheckIcon weight="regular" /> : <PlusIcon weight="regular" />}
          {isFollowing ? "Following" : "Follow"}
        </Button>
      </div>

      <Button asChild variant="link" className="self-start">
        <a href={href}>
          <StorefrontIcon weight="duotone" />
          Visit shop
        </a>
      </Button>
    </section>
  );
}

export { SellerCard, type SellerStat };
