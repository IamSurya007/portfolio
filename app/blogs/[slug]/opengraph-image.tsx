import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BRAND_GOLD, BRAND_INK } from "@/lib/brand-icon";
import { getPost, getPosts } from "@/lib/posts";
import { formatDate } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Blog post by Surya Pillutla";
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

/** Card shown when a post is shared on LinkedIn, X, WhatsApp and so on. */
export default async function PostImage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) return new Response("Not found", { status: 404 });
  const font = await readFile(join(process.cwd(), "assets/fonts/SourceSerif4-SemiBold.woff"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: BRAND_INK,
          borderBottom: `12px solid ${BRAND_GOLD}`,
          color: "#f2efe8",
          fontFamily: "Source Serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: BRAND_GOLD }}>Surya Pillutla</div>
        <div style={{ display: "flex", fontSize: post.title.length > 60 ? 62 : 78, lineHeight: 1.12 }}>{post.title}</div>
        <div style={{ display: "flex", fontSize: 28, color: "#928f87" }}>
          {`${formatDate(post.date)}  ·  ${post.readingMinutes} min read`}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Source Serif", data: font, weight: 600, style: "normal" }] }
  );
}
