import { supabaseServer } from "@/lib/supabase";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export const revalidate = 3600;

interface Guide {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  category: string;
  body_markdown: string | null;
  reading_time_minutes: number | null;
  created_at: string;
  sources?: Array<{ title?: string; url?: string } | string>;
  seo_title?: string;
  seo_description?: string;
}

async function getGuide(slug: string): Promise<{ guide: Guide | null; error: string | null }> {
  try {
    const supabase = supabaseServer();
    const { data, error } = await supabase
      .from("blog_posts_ai")
      .select("id,title,slug,excerpt,category,body_markdown,reading_time_minutes,created_at,sources,seo_title,seo_description")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();
    
    if (error) {
      console.error("Supabase query error:", error);
      return { guide: null, error: error.message };
    }
    
    return { guide: data, error: null };
  } catch (err) {
    console.error("Failed to connect to Supabase:", err);
    return { guide: null, error: err instanceof Error ? err.message : "Connection failed" };
  }
}

async function getRelatedGuides(category: string, excludeId: string): Promise<Guide[]> {
  try {
    const supabase = supabaseServer();
    const { data, error } = await supabase
      .from("blog_posts_ai")
      .select("id,title,slug,excerpt,category,reading_time_minutes,created_at")
      .eq("status", "published")
      .eq("category", category)
      .neq("id", excludeId)
      .order("created_at", { ascending: false })
      .limit(2);
    
    if (error) {
      console.error("Failed to fetch related guides:", error);
      return [];
    }
    
    return (data ?? []) as Guide[];
  } catch (err) {
    console.error("Failed to fetch related guides:", err);
    return [];
  }
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const supabase = supabaseServer();
    const { data, error } = await supabase
      .from("blog_posts_ai")
      .select("slug")
      .eq("status", "published")
      .order("created_at", { ascending: false })
      .limit(50);
    
    if (error) {
      console.error("generateStaticParams error:", error);
      return [];
    }
    
    return (data ?? []).map((row) => ({ slug: row.slug }));
  } catch (err) {
    console.error("generateStaticParams failed:", err);
    return [];
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { guide } = await getGuide(slug);
  
  if (!guide) {
    return {
      title: "Guide not found | ParentAnswers",
    };
  }

  return {
    title: `${guide.seo_title ?? guide.title} | ParentAnswers`,
    description: guide.seo_description ?? guide.excerpt ?? undefined,
  };
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const { guide, error } = await getGuide(slug);

  // If there's a connection/query error, show error page
  if (error) {
    return (
      <div className="pb-16">
        <section className="section py-12">
          <Link
            href="/guides"
            className="inline-flex items-center gap-1 text-sm mb-8 link-brand"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
            Back to guides
          </Link>
          
          <div
            className="text-center py-12 px-4 rounded-lg"
            style={{ backgroundColor: "var(--color-background-soft)" }}
          >
            <h1
              className="text-2xl font-semibold mb-4"
              style={{ color: "var(--color-text)" }}
            >
              Unable to load guide
            </h1>
            <p style={{ color: "var(--color-terra)" }}>
              {error}
            </p>
            <p className="mt-2 text-sm" style={{ color: "var(--color-text-muted)" }}>
              Please try again later.
            </p>
          </div>
        </section>
      </div>
    );
  }

  // If no guide found (but no error), it doesn't exist
  if (!guide) {
    notFound();
  }

  const related = await getRelatedGuides(guide.category, guide.id);
  const content = guide.body_markdown ?? "";

  return (
    <div className="pb-16">
      <article className="section py-12">
        {/* Back link */}
        <Link
          href="/guides"
          className="inline-flex items-center gap-1 text-sm mb-8 link-brand"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
          </svg>
          Back to guides
        </Link>

        {/* Meta info */}
        <div className="flex items-center gap-3 mb-4">
          <span className="tag">{guide.category}</span>
          {guide.reading_time_minutes && (
            <span className="text-sm" style={{ color: "var(--color-text-muted)" }}>
              {guide.reading_time_minutes} min read
            </span>
          )}
        </div>

        {/* Title */}
        <h1
          className="text-2xl md:text-3xl font-semibold leading-tight"
          style={{ color: "var(--color-text)" }}
        >
          {guide.title}
        </h1>

        {/* Excerpt */}
        {guide.excerpt && (
          <p
            className="mt-4 text-lg"
            style={{ color: "var(--color-text-muted)" }}
          >
            {guide.excerpt}
          </p>
        )}

        {/* Content */}
        <div className="mt-8 max-w-2xl prose-answer">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ children }) => (
                <h2 className="text-xl font-semibold mt-8 mb-4" style={{ color: "var(--color-text)" }}>
                  {children}
                </h2>
              ),
              h2: ({ children }) => (
                <h2 className="text-xl font-semibold mt-8 mb-4" style={{ color: "var(--color-text)" }}>
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-lg font-medium mt-6 mb-3" style={{ color: "var(--color-text)" }}>
                  {children}
                </h3>
              ),
              p: ({ children }) => (
                <p className="mb-4 leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
                  {children}
                </p>
              ),
              ul: ({ children }) => (
                <ul className="list-disc pl-5 mb-4 space-y-2">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal pl-5 mb-4 space-y-2">
                  {children}
                </ol>
              ),
              li: ({ children }) => (
                <li style={{ color: "var(--color-text-muted)" }}>
                  {children}
                </li>
              ),
              strong: ({ children }) => (
                <strong style={{ color: "var(--color-text)" }}>
                  {children}
                </strong>
              ),
              a: ({ href, children }) => (
                <a
                  href={href}
                  className="underline underline-offset-2"
                  style={{ color: "var(--color-accent-dark)" }}
                  target={href?.startsWith("http") ? "_blank" : undefined}
                  rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  {children}
                </a>
              ),
              blockquote: ({ children }) => (
                <blockquote
                  className="border-l-4 pl-4 my-4 italic"
                  style={{
                    borderColor: "var(--color-accent)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  {children}
                </blockquote>
              ),
            }}
          >
            {content}
          </ReactMarkdown>
        </div>

        {/* Sources */}
        {guide.sources && guide.sources.length > 0 && (
          <div
            className="mt-10 p-6 rounded-xl"
            style={{ backgroundColor: "var(--color-background-soft)" }}
          >
            <h2
              className="text-base font-medium mb-3"
              style={{ color: "var(--color-text)" }}
            >
              Sources
            </h2>
            <ul className="space-y-2 text-sm">
              {guide.sources.map((source, index) => {
                const url = typeof source === "string" ? source : source.url;
                const title = typeof source === "string" ? source : (source.title ?? source.url);
                return (
                  <li key={index}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 link-brand"
                    >
                      {title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* Related guides */}
        {related.length > 0 && (
          <div className="mt-12 pt-8" style={{ borderTop: "1px solid var(--color-border-light)" }}>
            <h2
              className="text-lg font-medium mb-4"
              style={{ color: "var(--color-text)" }}
            >
              Related guides
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/guides/${item.slug}`}
                  className="card-interactive group"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="tag">{item.category}</span>
                    {item.reading_time_minutes && (
                      <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                        {item.reading_time_minutes} min
                      </span>
                    )}
                  </div>
                  <h3
                    className="text-sm font-medium"
                    style={{ color: "var(--color-text)" }}
                  >
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
