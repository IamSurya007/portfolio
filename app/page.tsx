import { HomePage } from "@/components/home-page";
import { getPostList } from "@/lib/posts";

export default function Page() {
  return <HomePage latestPosts={getPostList().slice(0, 3)} />;
}
