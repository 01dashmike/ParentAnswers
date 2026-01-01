import PostCard from "@/components/blog/PostCard";
import { hasSupabaseServerEnv, supabaseServer } from "@/lib/supabase";
import Link from "next/link";

export const revalidate = 3600;

export const metadata = {
  title: "Guides | ParentAnswers",
  description: "In-depth guides and articles for parents. Evidence-informed advice you can trust.",
};

interface SearchParams {
  category?: string;
  q?: string;
  page?: string;
}

export default async function GuidesIndex({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;

  const category = params.category ?? "";
  const search = params.q ?? "";
  const page = Math.max(1, Number(params.page ?? "1"));
  const supabaseAvailable = hasSupabaseServerEnv();

  const limit = 12;
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  let data: any[] = [];
  let totalPages = 1;

  if (supabaseAvailable) {
    const supabase = supabaseServer();
    let query = supabase
      .from("blog_posts_ai")
      .select(
        "id,title,slug,excerpt,category,hero_image,reading_time_minutes,created_at",
        { count: "exact" },
      )
      .eq("status", "published")
      .order("created_at", { ascending: false })
      .range(from, to);

    if (category) query = query.eq("category", category);
    if (search) query = query.ilike("title", `%${search}%`);

    const response = await query;
    data = response.data ?? [];
    totalPages = Math.max(1, Math.ceil((response.count ?? 0) / limit));
  }

  return (
    <div className="bg-stone-50 text-stone-800">
      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
        <header className="mb-10 space-y-3 text-center">
          <h1 className="text-3xl md:text-4xl font-semibold text-stone-900">
            Guides
          </h1>
          <p className="text-stone-600 max-w-xl mx-auto">
            In-depth articles and guides for parents. Evidence-informed advice to support you through every stage.
          </p>
          {!supabaseAvailable && (
            <p className="text-sm text-amber-600">
              Database connection not configured. Content will appear once set up.
            </p>
          )}
        </header>

        <div className="mb-8 flex flex-wrap justify-center gap-3">
          <form className="flex flex-wrap gap-3">
            <input
              defaultValue={search}
              name="q"
              placeholder="Search guides..."
              className="input max-w-xs"
              type="search"
            />
            <select name="category" defaultValue={category} className="input max-w-[180px]">
              <option value="">All topics</option>
              <option value="Sleep">Sleep</option>
              <option value="Feeding">Feeding</option>
              <option value="Development">Development</option>
              <option value="Behaviour">Behaviour</option>
              <option value="Wellbeing">Wellbeing</option>
            </select>
            <button className="btn btn-primary" type="submit">
              Search
            </button>
          </form>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {(data ?? []).map((post) => (
            <PostCard key={post.id} {...post} />
          ))}
        </div>

        {data.length === 0 && supabaseAvailable && (
          <div className="text-center py-12 text-stone-500">
            No guides found. Check back soon for new content.
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-10 flex justify-center gap-2 text-sm">
            {Array.from({ length: totalPages }).map((_, index) => {
              const pageNumber = index + 1;
              const queryParams = new URLSearchParams(params as Record<string, string>);
              queryParams.set("page", String(pageNumber));
              return (
                <Link
                  key={pageNumber}
                  href={`/blog?${queryParams.toString()}`}
                  className={`rounded-lg px-3 py-1.5 transition ${
                    pageNumber === page
                      ? "bg-stone-800 text-white"
                      : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                  }`}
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
