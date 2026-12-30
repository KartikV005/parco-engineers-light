import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { BLOG_POSTS } from "@/lib/blogs-data";
import { SIZES } from "@/lib/image-sizes";
import { ROUTES } from "@/lib/navigation";

export function LatestBlog() {
  const featured = BLOG_POSTS.slice(0, 3);

  return (
    <section className="blog-section" id="blog">
      <div className="container">
        <Reveal className="section-header-center">
          <Eyebrow centered>Technical Insights</Eyebrow>
          <h2 className="section-heading">Engineering Knowledge &amp; Applications</h2>
          <p className="section-subtitle">
            Explore how <strong>PARCO Engineers</strong> supports corrosion-free
            infrastructure across energy, solar, and heavy industrial installations.
          </p>
        </Reveal>

        <div className="blog-grid">
          {featured.map((post, index) => {
            const href = `${ROUTES.blogs}/${post.slug}`;
            return (
              <Reveal
                as="article"
                className="blog-card chamfer-tl-md"
                delay={index * 100}
                key={post.slug}
              >
                <Link href={href} className="blog-thumb">
                  <Img src={post.image} alt={post.imageAlt} sizes={SIZES.third} />
                </Link>
                <div className="blog-body">
                  <Link href={href} className="blog-category">
                    {post.category}
                  </Link>
                  <h3 className="blog-title">
                    <Link href={href}>{post.title}</Link>
                  </h3>
                  <time className="blog-date" dateTime={post.date}>
                    {post.dateLabel}
                  </time>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="products-view-all">
          <Link
            href={ROUTES.blogs}
            className="btn btn-primary btn-body btn-view-products"
          >
            <span>VIEW ALL BLOGS</span>
            <ArrowRightIcon width={16} height={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
