import Markdown, { defaultUrlTransform } from "react-markdown";
import { Children, isValidElement, type ReactNode } from "react";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import "./markdown-content.css";

function textContent(children: ReactNode): string {
  return Children.toArray(children).map((child) => {
    if (typeof child === "string" || typeof child === "number") return String(child);
    return isValidElement<{ children?: ReactNode }>(child) ? textContent(child.props.children) : "";
  }).join("");
}

export function MarkdownContent({ children }: { children: string }) {
  return (
    <div className="markdown-content">
      <Markdown skipHtml remarkPlugins={[remarkGfm]} rehypePlugins={[[rehypeSlug, { prefix: "note-" }]]} components={{
        table: ({ children }) => (
          <div className="markdown-table" role="region" aria-label="Comparison table" tabIndex={0}>
            <table>{children}</table>
          </div>
        ),
        blockquote: ({ children }) => {
          const blocks = Children.toArray(children).filter(isValidElement);
          const first = blocks[0];
          const text = textContent(first);
          if (text.startsWith("[!RECALL] ")) {
            return <details className="recall-card"><summary>{text.slice(10)}</summary>{blocks.slice(1)}</details>;
          }
          return <blockquote>{children}</blockquote>;
        },
      }} urlTransform={(url) => {
        const safe = defaultUrlTransform(url);
        // Public images and site links need the GitHub Pages base path.
        return safe.startsWith("/") && !safe.startsWith("//") && safe !== "/my-portfolio" && !safe.startsWith("/my-portfolio/")
          ? `/my-portfolio${safe}` : safe;
      }}>{children}</Markdown>
    </div>
  );
}
