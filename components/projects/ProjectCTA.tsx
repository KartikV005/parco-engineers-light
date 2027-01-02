import Link from "next/link";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowRightIcon } from "@/components/ui/icons";
import { ROUTES } from "@/lib/navigation";

export function ProjectCTA() {
  return (
    <section className="inner-cta-band navy-grid-bg">
      <div className="container inner-cta-row">
        <div className="inner-cta-copy">
          <Eyebrow light>Infrastructure &amp; Industrial Supply</Eyebrow>
          <h2 className="section-heading section-heading-on-dark">
            Planning Your Next Infrastructure Project?
          </h2>
          <p className="body-copy">
            Connect with PARCO Engineers for reliable galvanized steel solutions and
            project supply requirements.
          </p>
        </div>
        <Link href={ROUTES.contact} className="btn btn-primary btn-body">
          <span>CONTACT OUR TEAM</span>
          <ArrowRightIcon width={15} height={15} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
