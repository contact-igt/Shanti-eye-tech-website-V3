import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";
import { BlogGrid } from "../components/blogs/BlogGrid/BlogGrid";
import { BlogPagination } from "../components/blogs/BlogPagination/BlogPagination";
import { SectionHeading } from "../components/services/common/SectionHeading/SectionHeading";
import { AppointmentSection, Footer, Header } from "../site-components";
import { listPublishedBlogs, type BlogListResult } from "@/lib/blogApi";
import { BlogSearchForm } from "./BlogSearchForm";
import styles from "./styles.module.css";

const PAGE_SIZE = 9;

const loadBlogs = cache(async (page: number, search?: string): Promise<{ result: BlogListResult | null; error: string | null }> => {
  try {
    const result = await listPublishedBlogs({ page, limit: PAGE_SIZE, search });
    return { result, error: null };
  } catch {
    return { result: null, error: "We could not load blog posts right now. Please check back shortly." };
  }
});

type BlogSearchParams = { page?: string | string[]; search?: string | string[] };

async function resolveListing(params: BlogSearchParams) {
  const search = typeof params.search === "string" ? params.search.trim() : "";
  const validPage = params.page === undefined || (typeof params.page === "string" && /^[1-9]\d*$/.test(params.page) && Number.isSafeInteger(Number(params.page)));
  if (!validPage && !search) notFound();
  const page = validPage && params.page !== undefined ? Number(params.page) : 1;
  const first = await loadBlogs(1, search || undefined);
  if (!search && first.result && page > Math.max(1, first.result.pagination.total_pages)) notFound();
  const current = page === 1 ? first : await loadBlogs(page, search || undefined);
  return { page, search, current, overall: search ? await loadBlogs(1) : first };
}

export async function generateMetadata({ searchParams }: { searchParams: Promise<BlogSearchParams> }): Promise<Metadata> {
  const { page, overall: { result, error } } = await resolveListing(await searchParams);
  const articlesAvailable = !error && !!result && result.pagination.total_items > 0;

  return {
    title: {
      absolute: "Eye Care Blog | Shanti Eye Tech, Indore",
    },
    description: "Eye-care guidance, treatment explainers and vision-health updates from Shanti Eye Tech in Indore.",
    alternates: {
      canonical: "https://www.shantieyetech.com/blogs" + (page > 1 ? "?page=" + page : ""),
    },
    // The feed has no live articles yet (or the article service is unreachable) —
    // keep this page out of search results until it has something to show.
    robots: articlesAvailable ? undefined : { index: false, follow: true },
  };
}

export default async function BlogsPage({
  searchParams,
}: {
  searchParams: Promise<BlogSearchParams>;
}) {
  const { search, current: { result, error }, overall } = await resolveListing(await searchParams);
  const articlesAvailable = !overall.error && !!overall.result && overall.result.pagination.total_items > 0;

  return (
    <>
      <Header active="blogs" />
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={`shell ${styles.heroShell}`}>
            <div className={styles.heroCopy}>
              <SectionHeading
                as="h1"
                eyebrow="OUR BLOG"
                title="Insights for Healthier"
                accent="Vision"
                body={
                  articlesAvailable
                    ? "Practical eye-care guidance, treatment explainers and clinic updates from the Shanti Eye Tech specialist team."
                    : "Eye-care articles from Shanti Eye Tech are coming soon."
                }
                align="left"
              />
            </div>
          </div>
        </section>

        <section className={`section ${styles.listSection}`}>
          <div className="shell">
            {articlesAvailable ? <BlogSearchForm initialSearch={search} /> : null}
            {error ? (
              <p className={styles.state}>{error}</p>
            ) : !result || result.items.length === 0 ? (
              <p className={styles.state}>{search ? "No blog posts matched your search." : "No blog posts have been published yet. Please check back soon."}</p>
            ) : (
              <>
                <BlogGrid blogs={result.items} />
                <BlogPagination pagination={result.pagination} search={search} />
              </>
            )}
          </div>
        </section>

        <div className="home-page">
          <AppointmentSection withForm={false} kind="overview" />
        </div>
      </main>
      <Footer />
    </>
  );
}
