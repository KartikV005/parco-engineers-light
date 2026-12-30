import Link from "next/link";

import { ArrowRightIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { getRelatedBlogs } from "@/lib/blogs-data";
import { SIZES } from "@/lib/image-sizes";
import { ROUTES } from "@/lib/navigation";
import type { BlogPost } from "@/types";

interface BlogDetailViewProps {
  post: BlogPost;
}

export function BlogDetailView({ post }: BlogDetailViewProps) {
  const related = getRelatedBlogs(post.slug, post.category, 4);

  return (
    <section className="inner-section inner-section--alt">
      <div className="container article-layout">
        <article>
          <div className="article-featured-img chamfer-both-lg">
            <Img src={post.image} alt={post.imageAlt} sizes={SIZES.half} />
          </div>

          <div className="article-prose">
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                fontSize: "13px",
                fontWeight: 600,
                color: "var(--color-accent)",
                textTransform: "uppercase",
                letterSpacing: "0.8px",
              }}
            >
              <span>{post.category}</span>
              <span aria-hidden="true">&bull;</span>
              <time dateTime={post.date} style={{ color: "var(--color-body-gray)" }}>
                {post.dateLabel}
              </time>
              <span aria-hidden="true">&bull;</span>
              <span style={{ color: "var(--color-body-gray)" }}>{post.readTime}</span>
            </div>

            {post.blocks.map((block, index) => {
              if (block.type === "heading" && block.text) {
                return <h2 key={index}>{block.text}</h2>;
              }
              if (block.type === "list" && block.items) {
                return (
                  <ul key={index}>
                    {block.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                );
              }
              if (block.type === "paragraph" && block.text) {
                return <p key={index}>{block.text}</p>;
              }
              return null;
            })}

            <div
              style={{
                marginTop: "16px",
                paddingTop: "20px",
                borderTop: "1px solid var(--color-border)",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "14px",
              }}
            >
              <Link href={ROUTES.blogs} className="btn btn-secondary-navy btn-body">
                <span>All Articles</span>
              </Link>
              <Link href={ROUTES.contact} className="btn btn-primary btn-body">
                <span>Discuss Requirement</span>
                <ArrowRightIcon width={15} height={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>

        <aside className="article-sidebar">
          <div className="article-sidebar-box">
            <h3>Explore Related Articles</h3>
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`${ROUTES.blogs}/${rel.slug}`}
                className="sidebar-post-link"
              >
                <strong>{rel.title}</strong>
                <span>
                  {rel.category} &bull; {rel.dateLabel}
                </span>
              </Link>
            ))}
          </div>

          <div
            className="article-sidebar-box navy-grid-bg"
            style={{ backgroundColor: "var(--color-navy-dark)", color: "#FFFFFF" }}
          >
            <h3 style={{ color: "#FFFFFF" }}>Need Galvanized Steel?</h3>
            <p style={{ fontSize: "14.5px", lineHeight: 1.55, color: "rgba(242, 246, 252, 0.88)" }}>
              Request technical sheets and pricing for ASTM A123 &amp; ISO 1461
              galvanized structures, cable trays, gratings, and earthing products.
            </p>
            <Link href={ROUTES.contact} className="btn btn-primary">
              <span>Request a Quote</span>
              <ArrowRightIcon width={14} height={14} aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
