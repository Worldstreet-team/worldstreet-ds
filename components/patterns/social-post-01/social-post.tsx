"use client";

import * as React from "react";
import {
  Bookmark as BookmarkIcon,
  Comment as CommentIcon,
  Heart as HeartIcon,
  Repeat as RepeatIcon,
  Share as ShareIcon,
  Verify as VerifyIcon,
  type IconComponent,
} from "reicon-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

type Post = {
  id: string;
  author: { name: string; handle: string; avatar?: string; verified?: boolean };
  time: string;
  text: string;
  media?: { src: string; alt: string };
  replies: number;
  reposts: number;
  likes: number;
};

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

function Action({
  icon: Icon,
  label,
  count,
  pressed,
  tone,
  onClick,
}: {
  icon: IconComponent;
  label: string;
  count?: number;
  pressed?: boolean;
  tone?: string;
  onClick?: () => void;
}) {
  const [initial] = React.useState(pressed);
  const changed = pressed !== initial;

  return (
    <button
      type="button"
      aria-label={count === undefined ? label : `${label}, ${count}`}
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "press -mx-2 flex h-control-sm min-w-8 cursor-pointer items-center gap-1 rounded-pill px-2 type-body-sm text-fg-muted tabular-nums transition-[color,background-color,scale] hover:bg-surface-hover hover:text-fg",
        pressed && tone,
      )}
    >
      <Icon aria-hidden weight={pressed ? "Filled" : "Outline"} className={cn("size-icon-sm", pressed && changed && "animate-pop")} />
      {count !== undefined && (
        // keyed on the number, so a changed count rolls into place
        <span aria-hidden key={count} className={cn(changed && "transition-[opacity,translate] starting:translate-y-2 starting:opacity-0")}>
          {compact.format(count)}
        </span>
      )}
    </button>
  );
}

type SocialPostProps = Omit<React.ComponentProps<"article">, "onSelect"> & {
  post: Post;
  onReply?: (post: Post) => void;
  onShare?: (post: Post) => void;
  // like, repost and bookmark show at once; reject to put them back
  onReact?: (post: Post, action: "like" | "repost" | "bookmark", on: boolean) => Promise<void> | void;
};

// no card and no divider: the avatar column and the space around a post separate it
function SocialPost({ post, onReply, onShare, onReact, className, ...props }: SocialPostProps) {
  const [liked, setLiked] = React.useState(false);
  const [reposted, setReposted] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const { author } = post;

  const toggle = async (action: "like" | "repost" | "bookmark", on: boolean, set: (value: boolean) => void) => {
    set(on);
    try {
      await onReact?.(post, action, on);
    } catch {
      set(!on);
    }
  };

  return (
    <article data-slot="social-post" className={cn("flex gap-stack-sm px-gutter py-stack-md md:px-0", className)} {...props}>
      <Avatar>
        {author.avatar && <AvatarImage src={author.avatar} alt="" />}
        <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
      </Avatar>
      <div className="flex min-w-0 flex-1 flex-col gap-stack-xs">
        <p className="flex min-w-0 items-center gap-1 type-body-sm">
          <span className="truncate font-semibold text-fg">{author.name}</span>
          {author.verified && <VerifyIcon weight="Filled" role="img" aria-label="Verified" className="size-glyph-sm shrink-0 text-brand-text" />}
          <span className="truncate text-fg-muted">@{author.handle}</span>
          <span className="shrink-0 text-fg-muted">· {post.time}</span>
        </p>
        <p className="type-body text-pretty text-fg">{post.text}</p>
        {post.media && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.media.src} alt={post.media.alt} loading="lazy" className="mt-stack-xs aspect-4/3 w-full rounded-card object-cover" />
        )}
        <div className="mt-stack-xs flex items-center justify-between">
          <Action icon={CommentIcon} label="Reply" count={post.replies} onClick={() => onReply?.(post)} />
          <Action icon={RepeatIcon} label="Repost" count={post.reposts + (reposted ? 1 : 0)} pressed={reposted} tone="text-success-text hover:text-success-text" onClick={() => toggle("repost", !reposted, setReposted)} />
          <Action icon={HeartIcon} label="Like" count={post.likes + (liked ? 1 : 0)} pressed={liked} tone="text-error-text hover:text-error-text" onClick={() => toggle("like", !liked, setLiked)} />
          <Action icon={BookmarkIcon} label="Bookmark" pressed={saved} tone="text-brand-text" onClick={() => toggle("bookmark", !saved, setSaved)} />
          <Action icon={ShareIcon} label="Share" onClick={() => onShare?.(post)} />
        </div>
      </div>
    </article>
  );
}

export { SocialPost, type Post, type SocialPostProps };
