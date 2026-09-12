import Markdown, { defaultUrlTransform } from "react-markdown";
import "./markdown-content.css";

export function MarkdownContent({ children }: { children: string }) {
  return (
    <div className="markdown-content">
      <Markdown skipHtml urlTransform={(url) => {
        const safe = defaultUrlTransform(url);
        // Public images and site links need the GitHub Pages base path.
        return safe.startsWith("/") && !safe.startsWith("//") && safe !== "/my-portfolio" && !safe.startsWith("/my-portfolio/")
          ? `/my-portfolio${safe}` : safe;
      }}>{children}</Markdown>
    </div>
  );
}
