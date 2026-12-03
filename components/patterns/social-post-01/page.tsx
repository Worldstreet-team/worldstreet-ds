import { SocialPost } from "@/components/patterns/social-post-01/social-post";

export default function Page() {
  return (
    <main className="mx-auto max-w-reading py-stack-lg md:px-gutter">
      <SocialPost
        post={{
          id: "1",
          author: { name: "Amaka Obi", handle: "amaka", verified: true },
          time: "2m",
          text: "New drop from my shop this morning. First ten orders ship free.",
          replies: 24,
          reposts: 8,
          likes: 312,
        }}
      />
    </main>
  );
}
