"use client";

import { useState } from "react";
import { BellIcon, CheckIcon, HomeIcon, MessagesIcon, RefreshIcon, SearchIcon, SettingsIcon, UserIcon } from "@worldstreet/icons";
import { AppShell, type AppNavItem } from "@/components/patterns/app-shell-01/app-shell";
import { SocialPost, type Post } from "@/components/patterns/social-post-01/social-post";
import { POSTS, STORIES, SUGGESTIONS } from "@/components/templates/social-01/social-01-data";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { PlatformRail, type PlatformId } from "@/components/ui/platform-rail";
import { PlatformSwitcher } from "@/components/ui/platform-switcher";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SearchInput } from "@/components/ui/search-input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Toaster, toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

function Stories() {
  const [seen, setSeen] = useState<Set<string>>(new Set());
  return (
    <ScrollArea orientation="horizontal">
      <ul className="flex w-max gap-stack-md px-gutter py-stack-sm md:px-1">
        {STORIES.map((name) => (
          <li key={name}>
            <button
              type="button"
              aria-label={`${name}${seen.has(name) ? ", seen" : ", new story"}`}
              onClick={() => setSeen((s) => new Set(s).add(name))}
              className="press flex w-16 cursor-pointer flex-col items-center gap-stack-xs rounded-sm transition-[scale]"
            >
              {/* the ring marks an unseen story: state, not layout */}
              <span className={cn("rounded-pill p-1 ring-2", seen.has(name) ? "ring-transparent" : "ring-brand-solid")}>
                <Avatar size="lg">
                  <AvatarFallback>{name.charAt(0)}</AvatarFallback>
                </Avatar>
              </span>
              <span aria-hidden className="w-full truncate text-center type-caption text-fg-muted">{name}</span>
            </button>
          </li>
        ))}
      </ul>
    </ScrollArea>
  );
}

function Composer({ onPost }: { onPost: (text: string) => Promise<void> }) {
  const [text, setText] = useState("");
  const [status, setStatus] = useState<{ name: "idle" | "pending" | "sent" } | { name: "failed"; reason: string }>({ name: "idle" });
  const pending = status.name === "pending";
  const sent = status.name === "sent";

  return (
    <form
      className="flex flex-col gap-stack-sm px-gutter py-stack-sm md:px-0"
      onSubmit={async (event) => {
        event.preventDefault();
        if (!text.trim() || pending) return;
        setStatus({ name: "pending" });
        try {
          await onPost(text.trim());
          // the draft is only cleared once the post is really up
          setText("");
          setStatus({ name: "sent" });
          setTimeout(() => setStatus({ name: "idle" }), 2000);
        } catch (reason) {
          setStatus({ name: "failed", reason: reason instanceof Error ? reason.message : "Something went wrong." });
        }
      }}
    >
      <Textarea
        aria-label="New post"
        placeholder="What's happening?"
        value={text}
        readOnly={pending}
        aria-invalid={status.name === "failed" || undefined}
        onChange={(e) => {
          setText(e.target.value);
          if (status.name === "failed") setStatus({ name: "idle" });
        }}
        className="min-h-16"
      />
      {status.name === "failed" && (
        <p role="alert" className="type-caption text-error-text">
          Not posted. {status.reason} Your text is kept.
        </p>
      )}
      {/* the button answers in place: post, posting, posted, or try again */}
      <Button type="submit" size="sm" disabled={pending || (!text.trim() && !sent)} className="self-end" aria-live="polite">
        {pending && <RefreshIcon aria-hidden className="size-icon-sm animate-spin" />}
        {sent && <CheckIcon aria-hidden className="size-icon-sm animate-pop" />}
        {pending ? "Posting" : sent ? "Posted" : status.name === "failed" ? "Try again" : "Post"}
      </Button>
    </form>
  );
}

function Suggestions({ request }: { request: () => Promise<void> }) {
  const [following, setFollowing] = useState<Set<string>>(new Set());
  const flip = (handle: string) =>
    setFollowing((s) => {
      const next = new Set(s);
      if (!next.delete(handle)) next.add(handle);
      return next;
    });
  // shows at once, and goes back if the request fails
  const toggle = async (handle: string) => {
    flip(handle);
    try {
      await request();
    } catch (reason) {
      flip(handle);
      toast.error(`Couldn't update @${handle}`, { description: reason instanceof Error ? reason.message : undefined });
    }
  };
  return (
    <section aria-labelledby="suggestions" className="flex flex-col gap-stack-md rounded-card bg-surface-default p-card-sm">
      <h2 id="suggestions" className="type-heading-4">Who to follow</h2>
      <ul className="flex flex-col gap-stack-sm">
        {SUGGESTIONS.map((person) => {
          const on = following.has(person.handle);
          return (
            <li key={person.handle} className="flex items-center gap-stack-sm">
              <Avatar>
                <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate type-label text-fg">{person.name}</span>
                <span className="truncate type-caption text-fg-muted">@{person.handle}</span>
              </span>
              <Button
                size="sm"
                variant={on ? "secondary" : "inverse"}
                aria-pressed={on}
                onClick={() => toggle(person.handle)}
              >
                {on ? "Following" : "Follow"}
              </Button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// replace with the real address of each platform
const HREFS: Record<PlatformId, string> = {
  forex: "#forex",
  crypto: "#crypto",
  vsion: "#vsion",
  worldhealth: "#worldhealth",
  worldwork: "#worldwork",
  worldmeet: "#worldmeet",
  studio: "#studio",
  arcade: "#arcade",
};

// replace with the signed-in person and the dashboard address
const ACCOUNT = { name: "Ada Obi", href: "#dashboard" };

const TITLES: Record<string, string> = { home: "Home", search: "Search", messages: "Messages", alerts: "Notifications", profile: "Profile" };

const EMPTY: Record<string, string> = {
  messages: "Your conversations will show up here.",
  alerts: "Replies, likes and follows will show up here.",
  profile: "Your posts will show up here.",
};

function SocialApp() {
  const [tab, setTab] = useState("home");
  const [posts, setPosts] = useState<Post[]>(POSTS);
  const [query, setQuery] = useState("");
  const [failNext, setFailNext] = useState(false);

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

  const items: AppNavItem[] = [
    { id: "home", label: "Home", icon: HomeIcon },
    { id: "search", label: "Search", icon: SearchIcon },
    { id: "messages", label: "Messages", icon: MessagesIcon, badge: 2 },
    { id: "alerts", label: "Alerts", icon: BellIcon },
    { id: "profile", label: "Profile", icon: UserIcon },
  ];

  const feed = (list: Post[]) =>
    list.map((post) => (
      <SocialPost
        key={post.id}
        post={post}
        onReact={async (_, action) => {
          try {
            await request();
          } catch (reason) {
            toast.error(`Couldn't ${action} that post`, { description: reason instanceof Error ? reason.message : undefined });
            throw reason;
          }
        }}
        onReply={() => toast.info("Reply", { description: `Replying to @${post.author.handle} would open here.` })}
        onShare={() => toast.success("Link copied")}
      />
    ));

  const matches = posts.filter((p) => `${p.author.name} ${p.text}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <PlatformRail hrefs={HREFS} account={ACCOUNT}>
        <AppShell
          brand="WorldSocial"
          title={TITLES[tab]}
          items={items}
          value={tab}
          onValueChange={setTab}
          onBack={tab === "home" ? undefined : () => setTab("home")}
          actions={
            <>
              <Button variant="ghost" size="icon" aria-label="Settings" className="rounded-pill">
                <SettingsIcon />
              </Button>
              <PlatformSwitcher hrefs={HREFS} account={ACCOUNT} className="md:hidden" />
            </>
          }
          aside={<Suggestions request={request} />}
        >
          {tab === "home" && (
            <>
              <Stories />
              <Composer
                onPost={async (text) => {
                  await request();
                  setPosts((list) => [
                    { id: String(Date.now()), author: { name: "You", handle: "you" }, time: "now", text, replies: 0, reposts: 0, likes: 0 },
                    ...list,
                  ]);
                }}
              />
              {feed(posts)}
            </>
          )}
          {tab === "search" && (
            <>
              <div className="px-gutter py-stack-sm md:px-0">
                <SearchInput aria-label="Search posts" placeholder="Search WorldSocial" value={query} onChange={(e) => setQuery(e.target.value)} />
              </div>
              {matches.length ? feed(matches) : <p className="p-card text-center type-body-sm text-fg-muted">Nothing matches “{query}”.</p>}
            </>
          )}
          {tab === "profile" && (
            <div className="flex items-center justify-between gap-stack-md px-gutter py-stack-md md:px-0">
              <Label htmlFor="fail-next">Demo: make the next request fail</Label>
              <Switch id="fail-next" checked={failNext} onCheckedChange={setFailNext} />
            </div>
          )}
          {EMPTY[tab] && <p className="p-card text-center type-body-sm text-fg-muted">{EMPTY[tab]}</p>}
        </AppShell>
      </PlatformRail>
      <Toaster />
    </>
  );
}

export { SocialApp };
