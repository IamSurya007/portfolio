import type { Metadata } from "next";
import { Rss } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { PostList } from "@/components/post-list";
import { getPostList } from "@/lib/posts";

const title = "Blog — Surya Pillutla";
const description = "Notes from building and running mobile, web and cloud systems: what broke, what I tried, and what held up.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blogs", types: { "application/rss+xml": "/blogs/rss.xml" } },
  openGraph: { title, description, url: "/blogs", type: "website" },
  twitter: { card: "summary", title, description },
};

export default function BlogsPage() {
  const posts = getPostList();

  return (
    <div className="container mx-auto px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader eyebrow="Blog" title="Notes from the work" subtitle={description} />

      <div className="mx-auto max-w-4xl">
        {posts.length > 0 ? (
          <PostList posts={posts} />
        ) : (
          <p className="text-center text-muted">The first post is on its way.</p>
        )}
        <a
          href="/blogs/rss.xml"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
        >
          <Rss className="h-4 w-4" />
          Follow by RSS
        </a>
      </div>
    </div>
  );
}
