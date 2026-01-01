import Link from "next/link";
import { supabaseServer } from "@/lib/supabase";
import type { Metadata } from "next";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Guides | ParentAnswers",
  description: "In-depth guides and articles for parents. Evidence-informed advice you can trust.",
};

interface SearchParams {
  category?: string;
  page?: string;
}

interface Guide {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  category: string;
  reading_time_minutes: number | null;
  created_at: string;
}

const CATEGORIES = [
  "All",
  "Sleep",
  "Feeding",
  "Development",
  "Behaviour",
  "Wellbeing",
];

export default async function GuidesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const category = params.category ?? "";
  const page = Math.max(1, Number(params.page ?? "1"));

  const limit = 12;
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  let data: Guide[] = [];
  let totalPages = 1;
  let queryError: string | null = null;

  try {
    const supabase = supabaseServer();
    let query = supabase
      .from("blog_posts_ai")
      .select(
        "id,title,slug,excerpt,category,reading_time_minutes,created_at",
        { count: "exact" }
      )
      .eq("status", "published")
      .order("created_at", { ascending: false })
      .range(from, to);

    if (category) query = query.eq("category", category);

    const response = await query;
    
    if (response.error) {
      console.error("Supabase query error:", response.error);
      queryError = response.error.message;
    } else {
      data = (response.data ?? []) as Guide[];
      totalPages = Math.max(1, Math.ceil((response.count ?? 0) / limit));
    }
  } catch (err) {
    console.error("Failed to connect to Supabase:", err);
    queryError = err instanceof Error ? err.message : "Failed to load guides";
  }

  return (
    <div className="pb-16">
      <section className="section py-12">
        <header className="mb-10 text-center">
          <h1
            className="text-3xl md:text-4xl font-semibold"
            style={{ color: "var(--color-text)" }}
          >
            Guides
          </h1>
          <p
            className="mt-3 max-w-xl mx-auto"
            style={{ color: "var(--color-text-muted)" }}
          >
            In-depth articles and guides for parents. Evidence-informed advice to support you through every stage.
          </p>
        </header>

        {/* Category filters */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = cat === "All" ? !category : cat === category;
            const href = cat === "All" 
              ? "/guides" 
              : `/guides?category=${encodeURIComponent(cat)}`;
            
            return (
              <Link
                key={cat}
                href={href}
                className="tag"
                style={{
                  backgroundColor: isActive ? "var(--color-accent)" : "var(--color-accent-light)",
                  color: isActive ? "white" : "var(--color-accent-dark)",
                }}
              >
                {cat}
              </Link>
            );
          })}
        </div>

        {/* Error state */}
        {queryError && (
          <div
            className="text-center py-8 px-4 rounded-lg mb-8"
            style={{ backgroundColor: "var(--color-background-soft)" }}
          >
            <p style={{ color: "var(--color-terra)" }}>
              Unable to load guides: {queryError}
            </p>
            <p className="mt-2 text-sm" style={{ color: "var(--color-text-muted)" }}>
              Please try again later.
            </p>
          </div>
        )}

        {/* Guides grid */}
        {!queryError && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {data.map((guide) => (
              <Link
                key={guide.id}
                href={`/guides/${guide.slug}`}
                className="card-interactive group"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="tag">{guide.category}</span>
                  {guide.reading_time_minutes && (
                    <span
                      className="text-xs"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {guide.reading_time_minutes} min read
                    </span>
                  )}
                </div>
                <h2
                  className="text-base font-medium transition-colors"
                  style={{ color: "var(--color-text)" }}
                >
                  {guide.title}
                </h2>
                {guide.excerpt && (
                  <p
                    className="mt-2 text-sm line-clamp-2"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {guide.excerpt}
                  </p>
                )}
              </Link>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!queryError && data.length === 0 && (
          <div
            className="text-center py-12"
            style={{ color: "var(--color-text-muted)" }}
          >
            No guides published yet. Check back soon for new content.
          </div>
        )}

        {/* Pagination */}
        {!queryError && totalPages > 1 && (
          <div className="mt-10 flex justify-center gap-2 text-sm">
            {Array.from({ length: totalPages }).map((_, index) => {
              const pageNumber = index + 1;
              const queryParams = new URLSearchParams();
              if (category) queryParams.set("category", category);
              queryParams.set("page", String(pageNumber));
              
              return (
                <Link
                  key={pageNumber}
                  href={`/guides?${queryParams.toString()}`}
                  className="rounded-lg px-3 py-1.5 transition"
                  style={{
                    backgroundColor: pageNumber === page 
                      ? "var(--color-accent-dark)" 
                      : "var(--color-background-soft)",
                    color: pageNumber === page 
                      ? "white" 
                      : "var(--color-text-muted)",
                  }}
                >
                  {pageNumber}
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
