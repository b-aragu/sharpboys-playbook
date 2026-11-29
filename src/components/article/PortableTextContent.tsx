import type { ReactNode } from "react";
import Link from "next/link";
import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from "@portabletext/react";
import { urlFor } from "@/sanity/lib/image";
import { slugifyHeading } from "@/lib/site";

function extractNodeText(children: ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }
  if (Array.isArray(children)) {
    return children.map(extractNodeText).join("");
  }
  if (children && typeof children === "object" && "props" in children) {
    const props = (children as { props?: { children?: ReactNode } }).props;
    return extractNodeText(props?.children);
  }
  return "";
}

interface ImageValue {
  _type: "image";
  alt?: string;
  caption?: string;
  asset?: { _ref?: string; _type?: string };
}

interface CalloutValue {
  _type: "callout";
  label?: string;
  content?: PortableTextBlock[];
  text?: string;
}

interface CodeBlockValue {
  _type: "codeBlock";
  language?: string;
  code: string;
}

interface TableValue {
  _type: "dataTable";
  caption?: string;
  headers?: string[];
  rows?: { _key?: string; cells?: string[] }[];
}

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => {
      const id = slugifyHeading(extractNodeText(children));
      return <h2 id={id || undefined}>{children}</h2>;
    },
    h3: ({ children }) => {
      const id = slugifyHeading(extractNodeText(children));
      return <h3 id={id || undefined}>{children}</h3>;
    },
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
    normal: ({ children }) => <p>{children}</p>,
  },
  list: {
    bullet: ({ children }) => <ul>{children}</ul>,
    number: ({ children }) => <ol>{children}</ol>,
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong>{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    code: ({ children }) => <code>{children}</code>,
    link: ({ value, children }) => {
      const href = typeof value?.href === "string" ? value.href : "#";
      const isExternal = href.startsWith("http");
      if (isExternal) {
        return (
          <a href={href} target="_blank" rel="noopener">
            {children}
          </a>
        );
      }
      return <Link href={href}>{children}</Link>;
    },
  },
  types: {
    image: ({ value }: { value: ImageValue }) => {
      if (!value?.asset?._ref) return null;
      const src = urlFor(value).width(1200).auto("format").url();
      return (
        <figure className="my-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={value.alt || "Article illustration"}
            loading="lazy"
            className="w-full border border-line bg-paper-deep"
          />
          {value.caption && (
            <figcaption className="mt-2 font-sans text-[13px] text-muted">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
    callout: ({ value }: { value: CalloutValue }) => (
      <div className="callout-note">
        {value.label && (
          <p className="mb-2 font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-seal">
            {value.label}
          </p>
        )}
        {value.content && value.content.length > 0 ? (
          <PortableText value={value.content} components={components} />
        ) : (
          value.text && <p>{value.text}</p>
        )}
      </div>
    ),
    codeBlock: ({ value }: { value: CodeBlockValue }) => (
      <pre>
        <code>{value.code}</code>
      </pre>
    ),
    dataTable: ({ value }: { value: TableValue }) => {
      const headers = value.headers ?? [];
      const rows = value.rows ?? [];
      return (
        <div className="table-wrapper">
          <table>
            {value.caption && <caption>{value.caption}</caption>}
            {headers.length > 0 && (
              <thead>
                <tr>
                  {headers.map((header, idx) => (
                    <th key={idx} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {rows.map((row, rowIdx) => (
                <tr key={row._key || rowIdx}>
                  {(row.cells ?? []).map((cell, cellIdx) => (
                    <td key={cellIdx}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    },
  },
};

export default function PortableTextContent({
  value,
}: {
  value: PortableTextBlock[];
}) {
  return (
    <div className="article-content">
      <PortableText value={value} components={components} />
    </div>
  );
}
