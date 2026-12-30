"use client";

import Link from "next/link";
import { useState } from "react";

import { ArrowRightIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/lib/blogs-data";
import { SIZES } from "@/lib/image-sizes";
import { ROUTES } from "@/lib/navigation";

const POSTS_PER_PAGE = 9;

export function BlogListingView() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [page, setPage] = useState<number>(1);

  const filtered =
    selectedCategory === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * POSTS_PER_PAGE;
  const visiblePosts = filtered.slice(start, start + POSTS_PER_PAGE);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setPage(1);
  };

  return (
    <div>
      <div className="filter-pills-row" role="tablist" aria-label="Filter articles by category">
        {BLOG_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={selectedCategory === category}
            className={`filter-pill-btn${selectedCategory === category ? " is-active" : ""}`}
            onClick={() => handleCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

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

      {totalPages > 1 && (
        <nav className="blog-pagination" aria-label="Blog pages">
          <button
            type="button"
            className="page-btn"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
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
                onClick={() => setPage(pNum)}
              >
                {pNum}
              </button>
            );
          })}

          <button
            type="button"
            className="page-btn"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
}
