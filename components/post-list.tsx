import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatedInView } from "@/components/animated-in-view";
import type { PostMeta } from "@/lib/posts";
import { formatDate } from "@/lib/site";

/** Ruled list of posts, shared by the blog page and the home page. */
export function PostList({ posts, heading: Heading = "h2" }: { posts: PostMeta[]; heading?: "h2" | "h3" }) {
  return (
    <ul className="border-t border-border">
      {posts.map((post, i) => (
        <li key={post.slug}>
          <AnimatedInView delay={i * 0.05}>
            <Link
              href={`/blogs/${post.slug}`}
              className="group relative isolate grid gap-x-8 gap-y-3 border-b border-border py-8 transition-[padding] duration-500 ease-out hover:px-4 md:grid-cols-[9rem_1fr_1.5rem]"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 origin-left scale-x-0 bg-gradient-to-r from-primary-soft to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
              <span className="eyebrow !tracking-[0.08em] md:pt-2.5">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span className="md:mt-1.5 md:block">
                  <span className="md:hidden"> · </span>
                  {post.readingMinutes} min read
                </span>
              </span>
              <span className="min-w-0">
                <Heading className="font-serif text-2xl leading-tight transition-colors group-hover:text-primary md:text-3xl">
                  {post.title}
                  {post.draft && <span className="eyebrow ml-3 align-middle !text-primary">Draft</span>}
                </Heading>
                <span className="mt-2 block max-w-2xl leading-relaxed text-muted">{post.description}</span>
              </span>
              <ArrowUpRight className="hidden h-4 w-4 self-center text-muted opacity-0 transition-all duration-300 group-hover:text-primary group-hover:opacity-100 md:block" />
            </Link>
          </AnimatedInView>
        </li>
      ))}
    </ul>
  );
}
