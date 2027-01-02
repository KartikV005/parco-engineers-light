"use client";

import Link from "next/link";
import { useRef, useState } from "react";

import { ArrowRightIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { BLOG_POSTS } from "@/lib/blogs-data";
import { SIZES } from "@/lib/image-sizes";
import { ROUTES } from "@/lib/navigation";

const POSTS_PER_PAGE = 9;

export function BlogListingView() {
  const [query, setQuery] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const rootRef = useRef<HTMLDivElement>(null);

  const normalized = query.trim().toLowerCase();
  const filtered = normalized
    ? BLOG_POSTS.filter((post) =>
        `${post.title} ${post.category} ${post.excerpt}`
          .toLowerCase()
          .includes(normalized),
      )
    : BLOG_POSTS;

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * POSTS_PER_PAGE;
  const visiblePosts = filtered.slice(start, start + POSTS_PER_PAGE);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    setPage(clamped);

    const sectionEl =
      rootRef.current?.closest("section") ?? rootRef.current;
    if (!sectionEl) return;

    const headerEl = document.querySelector(".site-header");
    const headerOffset = headerEl ? headerEl.getBoundingClientRect().height : 0;
    const targetTop = Math.max(
      0,
      window.scrollY + sectionEl.getBoundingClientRect().top - headerOffset,
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: targetTop,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div ref={rootRef}>
      <div className="blog-search-wrap">
        <div className="blog-search-box chamfer-both-sm" role="search">
          <span className="blog-search-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </span>

          <label htmlFor="blog-search-input" className="sr-only">
            Search engineering articles and guides
          </label>
          <input
            id="blog-search-input"
            type="search"
            className="blog-search-input"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Search articles by topic, product, or standard (e.g. galvanizing, cable tray, ASTM)..."
          />

          {query.trim().length > 0 && (
            <button
              type="button"
              className="blog-search-clear"
              onClick={() => handleQueryChange("")}
              aria-label="Clear search query"
            >
              Clear
            </button>
          )}

          <span className="blog-search-count" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "Article" : "Articles"}
          </span>
        </div>
      </div>

      {visiblePosts.length === 0 ? (
        <div className="blog-search-empty chamfer-tl-sm">
          <h3>No matching articles found</h3>
          <p className="body-copy">
            No engineering posts matched &ldquo;{query.trim()}&rdquo;. Try another keyword
            or reset your search to browse all {BLOG_POSTS.length} published articles.
          </p>
          <button
            type="button"
            className="btn btn-primary btn-body"
            onClick={() => handleQueryChange("")}
          >
            <span>Show All Articles</span>
          </button>
        </div>
      ) : (
        <div className="blog-grid">
          {visiblePosts.map((post) => {
            const href = `${ROUTES.blogs}/${post.slug}`;
            return (
              <article className="blog-card chamfer-tl-md" key={post.slug}>
                <Link href={href} className="blog-thumb">
                  <Img src={post.image} alt={post.imageAlt} sizes={SIZES.third} />
                </Link>
                <div className="blog-body">
                  <Link href={href} className="blog-category">
                    {post.category}
                  </Link>
                  <h2 className="blog-title">
                    <Link href={href}>{post.title}</Link>
                  </h2>
                  <p className="blog-excerpt">{post.excerpt}</p>
                  <div className="blog-meta-bar">
                    <time dateTime={post.date}>{post.dateLabel}</time>
                    <Link href={href} className="blog-read-link">
                      Read More
                      <ArrowRightIcon width={13} height={13} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {totalPages > 1 && (
        <nav className="blog-pagination" aria-label="Blog pages">
          <button
            type="button"
            className="page-btn"
            disabled={safePage <= 1}
            onClick={() => handlePageChange(safePage - 1)}
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, index) => {
            const pNum = index + 1;
            return (
              <button
                key={pNum}
                type="button"
                className={`page-btn${safePage === pNum ? " is-active" : ""}`}
                aria-current={safePage === pNum ? "page" : undefined}
                onClick={() => handlePageChange(pNum)}
              >
                {pNum}
              </button>
            );
          })}

          <button
            type="button"
            className="page-btn"
            disabled={safePage >= totalPages}
            onClick={() => handlePageChange(safePage + 1)}
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
}
