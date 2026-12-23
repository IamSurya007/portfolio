import { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly") => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  });
  const posts = getPosts();

  return [
    page("", 1),
    page("/about", 0.8),
    page("/experience", 0.8),
    page("/projects", 0.9, "weekly"),
    // The blog is listed once it has something to read.
    ...(posts.length > 0 ? [page("/blogs", 0.8, "weekly")] : []),
    ...posts.map((post) => ({ url: `${SITE_URL}/blogs/${post.slug}`, lastModified: post.date, priority: 0.7 })),
    page("/testimonials", 0.7),
    page("/contact", 0.7),
    page("/resume", 0.7),
  ];
}
