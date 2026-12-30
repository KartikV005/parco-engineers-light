import Link from "next/link";
import { Fragment } from "react";

import { Reveal } from "@/components/common/Reveal";
import { ChevronRightIcon } from "@/components/ui/icons";
import { PAGE_HERO_IMAGE } from "@/lib/content";
import { ROUTES } from "@/lib/navigation";
import type { BreadcrumbItem } from "@/types";

interface PageHeroProps {
  /** Heading text; also used as the trailing breadcrumb entry when `breadcrumbs` is omitted. */
  title: string;
  /** Optional subtitle displayed below the title on interior pages. */
  subtitle?: string;
  /** Optional background image override. */
  backgroundImage?: string;
  /** Optional full breadcrumb chain after Home. */
  breadcrumbs?: BreadcrumbItem[];
}

/** Light industrial banner with clickable breadcrumbs shared by every interior page. */
export function PageHero({
  title,
  subtitle,
  backgroundImage = PAGE_HERO_IMAGE,
  breadcrumbs,
}: PageHeroProps) {
  const trail: BreadcrumbItem[] = breadcrumbs ?? [{ label: title }];

  return (
    <section className="page-hero" aria-label="Page Header">
      <div
        className="page-hero-bg"
        style={{ backgroundImage: `url('${backgroundImage}')` }}
      />
      <div className="page-hero-overlay" />
      <div className="container page-hero-inner">
        <Reveal
          as="nav"
          className="breadcrumb"
          aria-label="Breadcrumb"
        >
          <Link href={ROUTES.home}>Home</Link>
          {trail.map((crumb, index) => {
            const isLast = index === trail.length - 1;
            return (
              <Fragment key={`${crumb.label}-${index}`}>
                <span className="breadcrumb-sep" aria-hidden="true">
                  <ChevronRightIcon width={14} height={14} />
                </span>
                {crumb.href && !isLast ? (
                  <Link href={crumb.href}>{crumb.label}</Link>
                ) : (
                  <span aria-current={isLast ? "page" : undefined}>
                    {crumb.label}
                  </span>
                )}
              </Fragment>
            );
          })}
        </Reveal>

        <Reveal as="h1" delay={60} className="page-hero-title">
          {title}
        </Reveal>

        {subtitle && (
          <Reveal as="p" delay={110} className="page-hero-subtitle">
            {subtitle}
          </Reveal>
        )}
      </div>
    </section>
  );
}
