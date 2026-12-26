import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Img } from "@/components/ui/Img";
import { SIZES } from "@/lib/image-sizes";
import { ROUTES } from "@/lib/navigation";

const POSTS = [
  {
    image: "/assets/parco/galvanization-process.jpg",
    imageAlt: "Hot-dip galvanizing bath line at PARCO Engineers",
    category: "Galvanizing",
    title: "Hot-Dip Galvanizing: Metallurgy & Long-Term Corrosion Protection",
    date: "2026-01-17",
    dateLabel: "Technical Guide",
    href: ROUTES.capabilities,
  },
  {
    image: "/assets/parco/solar-energy.jpg",
    imageAlt: "SolSun solar mounting structure installation",
    category: "Solar Energy",
    title: "Multi-Angle SolSun Mounting Structures for Indian Solar Sites",
    date: "2026-01-17",
    dateLabel: "Product Spotlight",
    href: `${ROUTES.home}#solsun`,
  },
  {
    image: "/assets/parco/metro-infra.png",
    imageAlt: "Elevated metro rail and freight infrastructure",
    category: "Infrastructure",
    title: "Galvanized Steel Systems in Metro Rail & Airport Construction",
    date: "2026-01-17",
    dateLabel: "Industry Insights",
    href: ROUTES.projects,
  },
];

export function LatestBlog() {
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
          {POSTS.map((post, index) => (
            <Reveal
              as="article"
              className="blog-card chamfer-tl-md"
              delay={index * 100}
              key={post.title}
            >
              <Link href={post.href} className="blog-thumb">
                <Img src={post.image} alt={post.imageAlt} sizes={SIZES.third} />
              </Link>
              <div className="blog-body">
                <Link href={post.href} className="blog-category">
                  {post.category}
                </Link>
                <h3 className="blog-title">
                  <Link href={post.href}>{post.title}</Link>
                </h3>
                <time className="blog-date" dateTime={post.date}>
                  {post.dateLabel}
                </time>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
