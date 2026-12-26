import Link from "next/link";
import { Fragment } from "react";

import { Reveal } from "@/components/common/Reveal";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { SIZES } from "@/lib/image-sizes";
import { ROUTES } from "@/lib/navigation";
import type { ServiceCard as ServiceCardData } from "@/types";

interface ServiceCardProps {
  service: ServiceCardData;
  delay?: number;
  square?: boolean;
  sizes?: string;
}

/** Light-theme product & industry card with crisp chamfered borders. */
export function ServiceCard({
  service,
  delay = 0,
  square = false,
  sizes = SIZES.quarter,
}: ServiceCardProps) {
  const titleLines = service.titleLines ?? [service.title];
  const href = service.href ?? ROUTES.products;
  const isContain = service.imageFit === "contain";

  return (
    <Reveal
      as="article"
      delay={delay}
      className={`service-card${square ? " service-card-sq" : ""} chamfer-both-lg`}
    >
      <div
        className={`service-card-media${isContain ? " service-card-media--studio" : ""}`}
      >
        {service.tag && <span className="service-card-tag">{service.tag}</span>}
        <Img
          className={`service-card-bg${isContain ? " service-card-bg--contain" : ""}`}
          src={service.image}
          alt={service.imageAlt}
          sizes={sizes}
          style={
            service.objectPosition
              ? { objectPosition: service.objectPosition }
              : undefined
          }
        />
      </div>
      <div className="service-card-body">
        <h3 className="service-card-title">
          {titleLines.map((line, index) => (
            <Fragment key={line}>
              {index > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </h3>
        <p className="service-card-desc">{service.description}</p>
        <Link href={href} className="service-card-link">
          View Details
          <ArrowRightIcon width={14} height={14} aria-hidden="true" />
        </Link>
      </div>
    </Reveal>
  );
}
