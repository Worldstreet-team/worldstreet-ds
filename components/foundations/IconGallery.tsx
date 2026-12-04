"use client";

import { useState } from "react";
import {
  AlertCircle, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Backspace, Bag, Bank, Bell, Bitcoin, Book, Bookmark, Box, BranchUp,
  Camera, ChatDots, Card, ChartLine, Check, ChevronDown, ChevronRight, Clock, Code, Comment, Copy, Download, Eye, EyeOff, File, Fingerprint,
  Flag, Gamepad, GasPump, Globe, GraduationCap, Grid, Headphones, Heart, InfoCircle, Information, Layers, Link, Lock, Medal, Menu,
  Messages, Microphone, MoneyRecive, MoreH, Pause, Play, Plus, Puzzle, QuoteUp, Radio, RefreshCircle, Repeat, Search, Send,
  Setting2, Share, ShieldNetwork, TerminalSquare, Trash2, Users, Verify, Video, Wallet, Wifi, X,
  type IconComponent,
} from "reicon-react";
import { SegmentedControl } from "@/components/foundations/SegmentedControl";
import type { Weight } from "@/lib/icon-tokens";

// the essential set: the name designers use, then the reicon export
const ESSENTIALS: [string, IconComponent, string][] = [
  ["search", Search, "Search"], ["menu", Menu, "Menu"], ["close", X, "X"], ["eye", Eye, "Eye"], ["eye-off", EyeOff, "EyeOff"], ["wifi", Wifi, "Wifi"], ["right", ArrowRight, "ArrowRight"],
  ["left", ArrowLeft, "ArrowLeft"], ["up", ArrowUp, "ArrowUp"], ["external", ArrowUpRight, "ArrowUpRight"], ["chevron", ChevronRight, "ChevronRight"], ["down", ChevronDown, "ChevronDown"], ["layers", Layers, "Layers"], ["box", Box, "Box"],
  ["grid", Grid, "Grid"], ["book", Book, "Book"], ["branch", BranchUp, "BranchUp"], ["globe", Globe, "Globe"], ["puzzle", Puzzle, "Puzzle"], ["code", Code, "Code"], ["terminal", TerminalSquare, "TerminalSquare"],
  ["copy", Copy, "Copy"], ["check", Check, "Check"], ["file", File, "File"], ["assistant", ChatDots, "ChatDots"], ["plus", Plus, "Plus"], ["send", Send, "Send"], ["receive", MoneyRecive, "MoneyRecive"],
  ["convert", Repeat, "Repeat"], ["download", Download, "Download"], ["trash", Trash2, "Trash2"], ["alert", AlertCircle, "AlertCircle"], ["bell", Bell, "Bell"], ["info", Information, "Information"], ["info-circle", InfoCircle, "InfoCircle"],
  ["card", Card, "Card"], ["wallet", Wallet, "Wallet"], ["lock", Lock, "Lock"], ["clock", Clock, "Clock"], ["flag", Flag, "Flag"], ["refresh", RefreshCircle, "RefreshCircle"], ["network", ShieldNetwork, "ShieldNetwork"],
  ["fingerprint", Fingerprint, "Fingerprint"], ["backspace", Backspace, "Backspace"], ["bank", Bank, "Bank"], ["crypto", Bitcoin, "Bitcoin"], ["more", MoreH, "MoreH"], ["share", Share, "Share"], ["fee", GasPump, "GasPump"],
  ["verified", Verify, "Verify"], ["heart", Heart, "Heart"], ["reply", Comment, "Comment"], ["play", Play, "Play"], ["pause", Pause, "Pause"], ["video", Video, "Video"], ["game", Gamepad, "Gamepad"],
  ["course", GraduationCap, "GraduationCap"], ["bag", Bag, "Bag"], ["users", Users, "Users"], ["headphones", Headphones, "Headphones"], ["link", Link, "Link"], ["chart", ChartLine, "ChartLine"], ["quote", QuoteUp, "QuoteUp"],
  ["mic", Microphone, "Microphone"], ["broadcast", Radio, "Radio"], ["messages", Messages, "Messages"], ["bookmark", Bookmark, "Bookmark"], ["medal", Medal, "Medal"], ["settings", Setting2, "Setting2"], ["camera", Camera, "Camera"],
];

export const ESSENTIAL_COUNT = ESSENTIALS.length;

export function IconGallery() {
  const [weight, setWeight] = useState<Weight>("Outline");
  return (
    <div className="flex flex-col items-center gap-stack-lg">
      <SegmentedControl
        label="Icon style"
        value={weight}
        onValueChange={setWeight}
        options={[
          { value: "Outline", label: "Outline" },
          { value: "Filled", label: "Filled" },
        ]}
      />
      <ul className="grid w-full grid-cols-3 gap-x-stack-sm gap-y-stack-lg sm:grid-cols-5 md:grid-cols-7">
        {ESSENTIALS.map(([name, Icon, exportName]) => (
          <li key={name} title={exportName} className="flex flex-col items-center gap-stack-sm">
            <Icon weight={weight} aria-hidden className="size-icon-md text-fg" />
            <span className="font-mono text-12 text-fg-muted">{name}</span>
          </li>
        ))}
      </ul>
      <p className="type-caption text-fg-muted">Hover a name to see its export in reicon-react.</p>
    </div>
  );
}
