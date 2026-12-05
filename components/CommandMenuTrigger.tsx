"use client";

export const OPEN_EVENT = "worldstreet:command-menu";

export const openCommandMenu = () =>
  window.dispatchEvent(new Event(OPEN_EVENT));

export const preloadCommandMenu = () => void import("./CommandMenu");

export const SearchIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    aria-hidden
    className={className}
  >
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);
