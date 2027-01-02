import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { SIZES } from "@/lib/image-sizes";
import { getProductBySlug } from "@/lib/products-data";
import type { ProjectDetailItem } from "@/types";

interface ProjectProductsProps {
  items: ProjectDetailItem["productsSupplied"];
}

export function ProjectProducts({ items }: ProjectProductsProps) {
  if (items.length === 0) return null;

  const gridClass =
    items.length === 1
      ? "services-grid services-grid--1"
      : items.length === 2
        ? "services-grid services-grid--2"
        : items.length === 3
          ? "services-grid services-grid--3"
          : "services-grid";

  return (
    <section className="inner-section inner-section--alt">
      <div className="container">
        <Reveal className="section-header-center">
          <Eyebrow centered>Supplied Material Scope</Eyebrow>
          <h2 className="section-heading">Products Used in This Project</h2>
          <p className="section-subtitle">
            Hot-dip galvanized PARCO steel products supplied to meet structural,
            walkway safety, cable management, and grounding requirements.
          </p>
        </Reveal>

        <div className={gridClass}>
          {items.map((item, idx) => {
            const product = getProductBySlug(item.productSlug);
            if (!product) return null;

            return (
              <Reveal
                as="article"
                key={item.productSlug}
                delay={(idx % 4) * 70}
                className="service-card chamfer-both-lg"
              >
                <div className="service-card-media service-card-media--studio">
                  <span className="service-card-tag">{product.categoryName}</span>
                  <Img
                    className="service-card-bg service-card-bg--contain"
                    src={product.image}
                    alt={product.imageAlt}
                    sizes={SIZES.quarter}
                  />
                </div>
                <div className="service-card-body">
                  <h3 className="service-card-title">{item.displayName}</h3>
                  <p className="service-card-desc">{item.note}</p>
                  <Link href={product.href} className="service-card-link">
                    View Product
                    <ArrowRightIcon width={14} height={14} aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
