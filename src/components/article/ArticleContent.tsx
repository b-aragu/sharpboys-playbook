import type { PortableTextBlock } from "@portabletext/react";
import { slugifyHeading } from "@/lib/site";
import PortableTextContent from "./PortableTextContent";

interface ArticleContentProps {
  content: string;
  body?: PortableTextBlock[];
}

function enhanceArticleHtml(html: string): string {
  return html
    .replace(/<h2>([\s\S]*?)<\/h2>/gi, (_m, inner: string) => {
      const text = inner.replace(/<[^>]+>/g, "").trim();
      const id = slugifyHeading(text);
      return id ? `<h2 id="${id}">${inner}</h2>` : `<h2>${inner}</h2>`;
    })
    .replace(/<table/gi, '<div class="table-wrapper"><table')
    .replace(/<\/table>/gi, "</table></div>")
    .replace(/<a\s+href="http/gi, '<a rel="noopener" href="http');
}

export default function ArticleContent({ content, body }: ArticleContentProps) {
  if (body && body.length > 0) {
    return <PortableTextContent value={body} />;
  }

  const safeHtml = enhanceArticleHtml(content);

  return (
    <div
      className="article-content"
      dangerouslySetInnerHTML={{ __html: safeHtml }}
    />
  );
}
