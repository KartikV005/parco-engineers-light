import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";

import { Reveal } from "@/components/common/Reveal";
import { ChevronRightIcon } from "@/components/ui/icons";
import { BREADCRUMB_BANNERS } from "@/data/breadcrumb-config";
import { ROUTES } from "@/lib/navigation";
import type { BreadcrumbItem, BreadcrumbSectionKey } from "@/types";

export interface BreadcrumbBannerProps {
  /** Main display heading rendered in the banner. */
  title: string;
  /** Optional supporting tagline below the heading. */
  subtitle?: string;
  /** Explicit banner image path (/breadcrumb/...). Defaults by section or config. */
  backgroundImage?: string;
  /** Optional accessible alt description for the banner photograph. */
  backgroundAlt?: string;
  /** Section key used to pull default banner art and focal framing. */
  section?: BreadcrumbSectionKey;
  /** Trail items rendered after Home. Omit to show only the current title. */
  breadcrumbs?: BreadcrumbItem[];
  /** Content alignment inside the container. */
  align?: "left" | "center";
  /** Gradient scrim density for balancing image visibility and text contrast. */
  overlay?: "subtle" | "standard" | "deep";
  /** CSS object-position focal override across viewports. */
  imagePosition?: string;
}

export function BreadcrumbBanner({
  title,
  subtitle,
  backgroundImage,
  backgroundAlt,
  section = "about",
  breadcrumbs,
  align = "left",
  overlay = "standard",
  imagePosition,
}: BreadcrumbBannerProps) {
  const sectionConfig = BREADCRUMB_BANNERS[section];
  const resolvedImage = backgroundImage ?? sectionConfig.backgroundImage;
  const resolvedAlt = backgroundAlt ?? sectionConfig.alt ?? `${title} banner`;
  const resolvedPosition = imagePosition ?? sectionConfig.imagePosition ?? "center center";
  const trail: BreadcrumbItem[] = breadcrumbs ?? [{ label: title }];

  const heroClassName = [
    "page-hero",
    "breadcrumb-banner",
    align === "center" ? "breadcrumb-banner--center" : "",
    `breadcrumb-banner--${overlay}`,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={heroClassName} aria-label="Page Header">
      <div className="page-hero-media" aria-hidden="true">
        <Image
          src={resolvedImage}
          alt={resolvedAlt}
          fill
          priority
          sizes="100vw"
          className="page-hero-img"
          style={{ objectPosition: resolvedPosition }}
        />
      </div>

      <div className="page-hero-overlay" aria-hidden="true" />

      <div className="container page-hero-inner">
        <Reveal as="nav" className="breadcrumb" aria-label="Breadcrumb">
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
