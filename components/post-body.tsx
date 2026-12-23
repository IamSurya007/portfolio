import * as runtime from "react/jsx-runtime";
import { evaluate } from "@mdx-js/mdx";
import remarkGfm from "remark-gfm";
import rehypePrettyCode, { type Options } from "rehype-pretty-code";

const codeOptions: Options = {
  theme: { light: "github-light", dark: "vesper" },
  // Colours come from CSS variables so code follows the site's theme (see .post-body in globals.css).
  keepBackground: false,
};

function PostLink({ href = "", ...props }: React.ComponentProps<"a">) {
  const external = /^https?:/.test(href);
  return <a href={href} {...props} {...(external && { target: "_blank", rel: "noopener noreferrer" })} />;
}

/** Renders a post's MDX on the server; readers download no MDX or highlighter code. */
export async function PostBody({ source }: { source: string }) {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [[rehypePrettyCode, codeOptions]],
  });
  return (
    <div className="post-body">
      <Content components={{ a: PostLink }} />
    </div>
  );
}
