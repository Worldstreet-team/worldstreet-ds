"use client";

import { useState } from "react";
import {
  AlertCircleIcon, ArrowLeftIcon, ArrowRightIcon, ArrowUpIcon, ArrowUpRightIcon, BackspaceIcon, BadgeCheckIcon, BankIcon, BellIcon,
  BitcoinIcon, BookIcon, BookmarkIcon, CameraIcon, CardIcon, ChartLineIcon, CheckIcon, ChevronDownIcon, ChevronRightIcon,
  ClockIcon, CodeIcon, CommentIcon, CopyIcon, DownloadIcon, EyeIcon, EyeOffIcon, FileIcon, FingerprintIcon,
  FlagIcon, GamepadIcon, GasIcon, GlobeIcon, GraduationCapIcon, GridIcon, HeadphonesIcon, HeartIcon, InfoIcon,
  LayersIcon, LinkIcon, LockIcon, MedalIcon, MenuIcon, MergeIcon, MessageDotsIcon, MessagesIcon, MicIcon,
  MoreIcon, PackageIcon, PauseIcon, PlayIcon, PlusIcon, PuzzleIcon, QuoteIcon, RadioIcon, RefreshIcon,
  RepeatIcon, RequestMoneyIcon, SearchIcon, SendIcon, SettingsIcon, ShareIcon, ShieldIcon, ShoppingBagIcon, TerminalIcon,
  Trash2Icon, UsersIcon, VideoIcon, WalletIcon, WifiIcon, XIcon,
  type WorldStreetIcon,
} from "@worldstreet/icons";
import { SegmentedControl } from "@/components/foundations/SegmentedControl";
import type { IconStyle } from "@/lib/icon-tokens";

// the essential set: the name designers use, then the icon
const ESSENTIALS: [string, WorldStreetIcon][] = [
  ["search", SearchIcon], ["menu", MenuIcon], ["close", XIcon], ["eye", EyeIcon], ["eye-off", EyeOffIcon],
  ["wifi", WifiIcon], ["right", ArrowRightIcon], ["left", ArrowLeftIcon], ["up", ArrowUpIcon], ["external", ArrowUpRightIcon],
  ["chevron", ChevronRightIcon], ["down", ChevronDownIcon], ["layers", LayersIcon], ["box", PackageIcon], ["grid", GridIcon],
  ["book", BookIcon], ["branch", MergeIcon], ["globe", GlobeIcon], ["puzzle", PuzzleIcon], ["code", CodeIcon],
  ["terminal", TerminalIcon], ["copy", CopyIcon], ["check", CheckIcon], ["file", FileIcon], ["assistant", MessageDotsIcon],
  ["plus", PlusIcon], ["send", SendIcon], ["receive", RequestMoneyIcon], ["convert", RepeatIcon], ["download", DownloadIcon],
  ["trash", Trash2Icon], ["alert", AlertCircleIcon], ["bell", BellIcon], ["info", InfoIcon], ["card", CardIcon],
  ["wallet", WalletIcon], ["lock", LockIcon], ["clock", ClockIcon], ["flag", FlagIcon], ["refresh", RefreshIcon],
  ["network", ShieldIcon], ["fingerprint", FingerprintIcon], ["backspace", BackspaceIcon], ["bank", BankIcon], ["crypto", BitcoinIcon],
  ["more", MoreIcon], ["share", ShareIcon], ["fee", GasIcon], ["verified", BadgeCheckIcon], ["heart", HeartIcon],
  ["reply", CommentIcon], ["play", PlayIcon], ["pause", PauseIcon], ["video", VideoIcon], ["game", GamepadIcon],
  ["course", GraduationCapIcon], ["bag", ShoppingBagIcon], ["users", UsersIcon], ["headphones", HeadphonesIcon], ["link", LinkIcon],
  ["chart", ChartLineIcon], ["quote", QuoteIcon], ["mic", MicIcon], ["broadcast", RadioIcon], ["messages", MessagesIcon],
  ["bookmark", BookmarkIcon], ["medal", MedalIcon], ["settings", SettingsIcon], ["camera", CameraIcon],
];

export const ESSENTIAL_COUNT = ESSENTIALS.length;

export function IconGallery() {
  const [style, setStyle] = useState<IconStyle>("Duotone");
  return (
    <div className="flex flex-col items-center gap-stack-lg">
      <SegmentedControl
        label="Icon style"
        value={style}
        onValueChange={setStyle}
        options={[
          { value: "Duotone", label: "Duotone" },
          { value: "Filled", label: "Filled" },
        ]}
      />
      <ul className="grid w-full grid-cols-3 gap-x-stack-sm gap-y-stack-lg sm:grid-cols-5 md:grid-cols-7">
        {ESSENTIALS.map(([name, Icon]) => (
          <li key={name} title={Icon.displayName} className="flex flex-col items-center gap-stack-sm">
            <Icon data-filled={style === "Filled"} className="size-icon-md text-fg" />
            <span className="font-mono text-12 text-fg-muted">{name}</span>
          </li>
        ))}
      </ul>
      <p className="type-caption text-fg-muted">Hover a name to see its export in @worldstreet/icons.</p>
    </div>
  );
}
