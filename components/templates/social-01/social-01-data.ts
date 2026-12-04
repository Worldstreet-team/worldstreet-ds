import type { Post } from "@/components/patterns/social-post-01/social-post";

const PHOTOS = "/templates/ecommerce-01";

export const STORIES = ["Your story", "Amaka", "Tunde", "Zainab", "Chidi", "Efe", "Halima", "Seyi"];

export const POSTS: Post[] = [
  {
    id: "1",
    author: { name: "Amaka Obi", handle: "amaka", verified: true },
    time: "2m",
    text: "New drop from my shop this morning. First ten orders ship free.",
    media: { src: `${PHOTOS}/sneakers.webp`, alt: "White knit running sneakers on a dark stone" },
    replies: 24,
    reposts: 8,
    likes: 312,
  },
  {
    id: "2",
    author: { name: "Tunde Bello", handle: "tundefx" },
    time: "18m",
    text: "Naira held steady this week. I'm not adding risk before Friday's print.",
    replies: 41,
    reposts: 19,
    likes: 540,
  },
  {
    id: "3",
    author: { name: "Zainab Musa", handle: "zainab" },
    time: "1h",
    text: "Testing these on the commute. Battery claim is looking honest so far.",
    media: { src: `${PHOTOS}/headphones.webp`, alt: "Black over-ear headphones on a white background" },
    replies: 12,
    reposts: 3,
    likes: 1204,
  },
  {
    id: "4",
    author: { name: "Chidi Eze", handle: "chidi", verified: true },
    time: "3h",
    text: "What are you building this weekend? Reply with a link and I'll try three of them.",
    replies: 206,
    reposts: 37,
    likes: 890,
  },
];

export const SUGGESTIONS = [
  { name: "Halima Sani", handle: "halima" },
  { name: "Seyi Ade", handle: "seyiade" },
  { name: "Efe Okoro", handle: "efe" },
];
