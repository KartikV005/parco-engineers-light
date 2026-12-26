import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import { ChevronRightIcon } from "@/components/ui/icons";
import { PAGE_HERO_IMAGE } from "@/lib/content";
import { ROUTES } from "@/lib/navigation";

interface PageHeroProps {
  /** Heading text; also used as the trailing breadcrumb entry. */
  title: string;
}

/** Dark banner with breadcrumb shared by every interior page. */
export function PageHero({ title }: PageHeroProps) {
  return (
    <section className="page-hero" aria-label="Page Header">
      <div
        className="page-hero-bg"
        style={{ backgroundImage: `url('${PAGE_HERO_IMAGE}')` }}
      />
      <div className="page-hero-overlay" />
      <div className="container page-hero-inner">
        <Reveal as="h1" className="page-hero-title">
          {title}
        </Reveal>
        <Reveal
          as="nav"
          delay={80}
          className="breadcrumb"
          aria-label="Breadcrumb"
        >
          <Link href={ROUTES.home}>Home</Link>
          <span className="breadcrumb-sep" aria-hidden="true">
            <ChevronRightIcon width={14} height={14} />
          </span>
          <span aria-current="page">{title}</span>
        </Reveal>
      </div>
    </section>
  );
}
