import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PostBody } from "@/components/post-body";
import { getPost, getPosts } from "@/lib/posts";
import { formatDate } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

// Every post is built ahead of time; any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const { title, description, date, tags, slug } = post;
  const url = `/blogs/${slug}`;

  return {
    title: `${title} — Surya Pillutla`,
    description,
    keywords: tags,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", publishedTime: date, authors: ["Surya Pillutla"], tags },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <div className="container mx-auto px-4 py-10 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-[44rem]">
        <Link
          href="/blogs"
          className="group mt-4 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          All posts
        </Link>

        <header className="mb-12 mt-10 border-b border-border pb-10">
          <p className="eyebrow">
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
            {post.draft && <span className="text-primary"> · Draft</span>}
          </p>
          <h1 className="mt-5 text-balance font-serif text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl md:text-6xl">
            {post.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{post.description}</p>
          {post.tags.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-foreground/70">
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </header>

        <PostBody source={post.body} />
      </article>
    </div>
  );
}
